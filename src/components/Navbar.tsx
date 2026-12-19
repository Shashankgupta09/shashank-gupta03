"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { scrollToTarget } from "@/components/LenisProvider";
import { BorderBeam } from "@/components/ui/border-beam-search";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function Navbar() {
  const prefersReduced = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pillRect, setPillRect] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    const rafId = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && window.location.pathname === "/") {
      e.preventDefault();
      scrollToTarget(href);
      setMenuOpen(false);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-2 pt-3 sm:px-4">
      <div className="pointer-events-auto relative mx-auto w-full max-w-[1440px] rounded-[20px] shadow-[0_18px_40px_rgba(0,0,0,0.7)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
        <BorderBeam
          size="line"
          colorVariant="colorful"
          theme="dark"
          duration={3.1}
          borderRadius={20}
          active={!prefersReduced}
          aria-hidden="true"
          className="pointer-events-none !absolute inset-0 z-10"
        >
          {null}
        </BorderBeam>
        <div
          className={`w-full rounded-[20px] border border-white/[0.06] px-2.5 py-2 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-3.5 ${
            scrolled ? "bg-[#050507]/90" : "bg-[#08080b]/85"
          }`}
        >
          <div className="flex w-full items-center justify-between gap-4">
            {/* Left: Circular profile avatar + Name */}
            <Link
              href="/"
              className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap pl-1 text-sm font-semibold tracking-tight text-white"
            >
              <span className="inline-flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#121318] transition-colors group-hover:border-white/35">
                <Image
                  src="/nav-avatar.jpg"
                  alt={siteContent.brand.name}
                  width={32}
                  height={32}
                  priority
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="hidden text-[15px] font-semibold tracking-tight text-white transition-opacity group-hover:opacity-85 sm:inline">
                {siteContent.brand.name}
              </span>
            </Link>

            {/* Center Navigation Links (single straight line) */}
            <nav
              aria-label="Primary navigation"
              className="relative hidden items-center gap-1 md:flex"
              onMouseLeave={() => setHoveredHref(null)}
            >
              {!prefersReduced && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 -z-10 rounded-full border border-white/10 bg-white/10 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    left: pillRect ? pillRect.left : 0,
                    width: pillRect ? pillRect.width : 0,
                    opacity: hoveredHref && pillRect ? 1 : 0,
                  }}
                />
              )}
              {siteContent.nav.links.map((item) => {
                const isHovered = hoveredHref === item.href;
                const isDimmed = hoveredHref !== null && !isHovered;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    onMouseEnter={(e) => {
                      setHoveredHref(item.href);
                      setPillRect({
                        left: e.currentTarget.offsetLeft,
                        width: e.currentTarget.offsetWidth,
                      });
                    }}
                    className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-opacity duration-200 ${
                      isDimmed ? "opacity-55" : "opacity-100"
                    } text-white/90 hover:text-white`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Crisp white pill CTA + Mobile drawer toggle */}
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={siteContent.nav.ctaHref}
                onClick={(e) => handleAnchor(e, siteContent.nav.ctaHref)}
                className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 gradient-accent-bg px-5 py-2 text-xs font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(255,106,26,0.28)] transition-all duration-200 hover:scale-[1.03] hover:brightness-110 sm:inline-flex"
              >
                <span>{siteContent.nav.ctaLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121318] text-white md:hidden"
              >
                {menuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="animate-panel-enter pointer-events-auto mx-4 mt-2 rounded-3xl border border-white/10 bg-[#0a0a0c]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {siteContent.nav.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={siteContent.nav.ctaHref}
              onClick={(e) => handleAnchor(e, siteContent.nav.ctaHref)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full gradient-accent-bg px-4 py-3 text-sm font-semibold text-white"
            >
              <span>{siteContent.nav.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
