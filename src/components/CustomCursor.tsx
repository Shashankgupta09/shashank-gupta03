"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function CustomCursor() {
  const prefersReduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [hiddenByLens, setHiddenByLens] = useState(false);
  const [inAbout, setInAbout] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const desktopWidth = window.matchMedia("(min-width: 1024px)");

    const updateAvailability = () => {
      setEnabled(finePointer.matches && desktopWidth.matches);
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    if (typeof idleWindow.requestIdleCallback === "function") {
      idleId = idleWindow.requestIdleCallback(updateAvailability, { timeout: 600 });
    } else {
      timerId = setTimeout(updateAvailability, 120);
    }

    finePointer.addEventListener("change", updateAvailability);
    desktopWidth.addEventListener("change", updateAvailability);

    return () => {
      if (idleId !== null && typeof idleWindow.cancelIdleCallback === "function") {
        idleWindow.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      finePointer.removeEventListener("change", updateAvailability);
      desktopWidth.removeEventListener("change", updateAvailability);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let dirtyDom = false;
    let lastTarget: HTMLElement | null = null;
    let lastTime = 0;

    const tick = (now: number) => {
      raf = 0;
      const dt = lastTime ? Math.min(32, now - lastTime) : 16;
      lastTime = now;

      if (dirtyDom) {
        dirtyDom = false;
        setVisible((prev) => (prev ? prev : true));

        const target = lastTarget;
        if (target) {
          const inLens = Boolean(target.closest("[data-cursor-lens='true']"));
          setHiddenByLens((prev) => (prev === inLens ? prev : inLens));

          const isInteractive = Boolean(
            target.closest("a, button, input, textarea, [data-cursor-interactive='true']"),
          );
          setInteractive((prev) => (prev === isInteractive ? prev : isInteractive));

          const insideAbout = Boolean(target.closest("#about"));
          setInAbout((prev) => (prev === insideAbout ? prev : insideAbout));
        }
      }

      const alpha = 1 - Math.exp(-0.026 * dt);
      curX += (targetX - curX) * alpha;
      curY += (targetY - curY) * alpha;

      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        raf = requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        if (el) {
          el.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }
        lastTime = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      lastTarget = e.target as HTMLElement | null;
      dirtyDom = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled || prefersReduced) return null;

  const scale = inAbout ? (interactive ? 1.35 : 1) : interactive ? 1.55 : 1;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden will-change-transform lg:block"
      style={{
        transform: "translate3d(-100px, -100px, 0)",
        opacity: visible && !hiddenByLens ? 1 : 0,
        transition: "opacity 180ms ease-out",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          transition: "transform 180ms ease-out",
        }}
      >
        {inAbout ? (
          <div
            className="-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300"
            style={{
              width: interactive ? 130 : 100,
              height: interactive ? 130 : 100,
              background: interactive
                ? "radial-gradient(circle, rgba(255, 228, 142, 0.21) 0%, rgba(255, 200, 96, 0.09) 42%, transparent 72%)"
                : "radial-gradient(circle, rgba(255, 220, 128, 0.16) 0%, rgba(255, 195, 88, 0.065) 40%, transparent 72%)",
              filter: "blur(10px)",
            }}
          />
        ) : (
          <div
            className="-translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-200"
            style={{
              width: interactive ? 34 : 22,
              height: interactive ? 34 : 22,
              borderColor: interactive ? "var(--accent-mid)" : "var(--border-strong)",
              backgroundColor: interactive ? "var(--accent-glow)" : "transparent",
            }}
          />
        )}
      </div>
    </div>
  );
}
