"use client";

import React, { useEffect, useRef } from "react";
import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function scrollToTarget(target: string | number) {
  if (typeof window === "undefined") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const normalized =
    typeof target === "string" ? target.replace(/^\/#/, "#") : target;

  if (window.__lenis && !reduced) {
    window.__lenis.scrollTo(normalized, {
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof normalized === "number") {
    window.scrollTo({ top: normalized, behavior: reduced ? "auto" : "smooth" });
    return;
  }

  const id = normalized.replace(/^\/?#/, "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let cancelled = false;
    let started = false;
    let lenisInstance: Lenis | null = null;

    const initLenis = async () => {
      if (started || cancelled) return;
      started = true;
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;

      const lenis = new LenisCtor({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenisInstance = lenis;
      window.__lenis = lenis;

      function raf(time: number) {
        lenis.raf(time);
        rafRef.current = requestAnimationFrame(raf);
      }

      rafRef.current = requestAnimationFrame(raf);
    };

    const wakeOnScroll = () => {
      void initLenis();
    };

    window.addEventListener("wheel", wakeOnScroll, { passive: true, once: true });
    window.addEventListener("touchstart", wakeOnScroll, { passive: true, once: true });

    const onHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#") || (href.startsWith("/#") && window.location.pathname === "/")) {
        const id = href.replace(/^\/?#/, "");
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          if (lenisInstance) {
            lenisInstance.scrollTo(el, { offset: -20 });
          } else {
            el.scrollIntoView({ behavior: "smooth" });
            void initLenis();
          }
          window.history.pushState(null, "", `#${id}`);
        }
      }
    };

    document.addEventListener("click", onHashClick);

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", wakeOnScroll);
      window.removeEventListener("touchstart", wakeOnScroll);
      document.removeEventListener("click", onHashClick);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (lenisInstance) lenisInstance.destroy();
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
}
