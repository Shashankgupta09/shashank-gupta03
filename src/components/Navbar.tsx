"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/data/content";
import { useTheme } from "@/components/ThemeProvider";
import { MagneticWrap } from "@/components/MotionPrimitives";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle backdrop-blur-md"
          : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: scrolled ? "var(--bg-elevated)" : "transparent",
      }}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-ink"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-surface text-xs font-medium tracking-normal">
            {siteContent.brand.initials}
          </span>
          <span className="transition-opacity group-hover:opacity-80">
            {siteContent.brand.name}
          </span>
        </Link>

        {/* Desktop Nav Links with askane-style sibling dimming */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {siteContent.nav.links.map((item) => {
            const isDimmed = hoveredHref !== null && hoveredHref !== item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={`text-sm font-medium transition-opacity duration-200 ${
                  isDimmed ? "opacity-45" : "opacity-100"
                } text-ink hover:text-accent-solid`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-hover"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <MagneticWrap className="hidden sm:inline-block" strength={0.18}>
            <a
              href={siteContent.nav.resumeHref}
              download="Shashank-Gupta-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full bg-pill-bg px-4 py-2 text-xs font-semibold tracking-tight text-pill-text transition-transform duration-200 hover:scale-[1.02] sm:text-sm"
            >
              <span>{siteContent.nav.resumeLabel}</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </MagneticWrap>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-b border-border-subtle bg-canvas px-4 pb-6 pt-3 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {siteContent.nav.links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={siteContent.nav.resumeHref}
                download="Shashank-Gupta-Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-pill-bg px-4 py-3 text-sm font-semibold text-pill-text"
              >
                <span>{siteContent.nav.resumeLabel}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
