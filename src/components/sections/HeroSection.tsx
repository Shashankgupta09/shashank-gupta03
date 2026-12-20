"use client";

import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { BackgroundPixelStars } from "@/components/ui/background-pixel-stars";
import { HeroConceptVideo } from "@/components/HeroConceptVideo";
import { scrollToTarget } from "@/components/LenisProvider";

export function HeroSection() {

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-black pb-6 pt-24 sm:pb-8 sm:pt-32"
    >
      {/* 10px pixel grid texture + soft radial vignette aligned to the Hero background */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAIElEQVR42mIUEhJiwAbevXuHVZyJgUQwqmEUDB0AEGAADd8DEPTX6ksAAAAASUVORK5CYII=')] bg-[length:10px_10px] opacity-65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_65%_at_50%_40%,transparent_45%,rgba(0,0,0,0.8)_100%)]"
        aria-hidden="true"
      />

      {/* 16-FPS 16-bit retro canvas pixel-star + shooting-star background strictly at z-0 */}
      <BackgroundPixelStars />

      {/* Smooth bottom transition gradient bridging Hero grid/stars into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-b from-transparent to-black"
        aria-hidden="true"
      />

      {/* Main 2-column hero content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column (z-10) */}
        <div className="min-w-0 lg:col-span-7">
          <p
            style={{ "--hero-y": "12px", "--hero-dur": "0.55s" } as React.CSSProperties}
            className="animate-hero-enter mb-5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a] sm:text-[13px]"
          >
            {siteContent.hero.eyebrow}
          </p>

          <h1 id="hero-heading" className="text-hero font-semibold text-white">
            <span
              style={
                {
                  "--hero-y": "22px",
                  "--hero-dur": "0.65s",
                  "--hero-delay": "0.06s",
                } as React.CSSProperties
              }
              className="animate-hero-enter block"
            >
              {siteContent.hero.headlineLine1}
            </span>
            <span
              style={
                {
                  "--hero-y": "22px",
                  "--hero-dur": "0.72s",
                  "--hero-delay": "0.14s",
                } as React.CSSProperties
              }
              className="animate-hero-enter mt-1 block font-serif italic font-normal gradient-accent-text"
            >
              {siteContent.hero.headlineAccent}
            </span>
          </h1>

          <p
            style={
              {
                "--hero-y": "16px",
                "--hero-dur": "0.65s",
                "--hero-delay": "0.22s",
              } as React.CSSProperties
            }
            className="animate-hero-enter mt-6 max-w-xl text-base leading-relaxed text-[#9a9896] sm:text-lg"
          >
            {siteContent.hero.subtitle}
          </p>

          {/* Two matched-height CTA buttons side by side */}
          <div
            style={
              {
                "--hero-y": "16px",
                "--hero-dur": "0.65s",
                "--hero-delay": "0.3s",
              } as React.CSSProperties
            }
            className="animate-hero-enter mt-9 flex flex-wrap items-center gap-3.5"
          >
            {/* 1. ShinyButton with dark fill and rotating orange gradient gleam border */}
            <a
              href={siteContent.hero.primaryCta.href}
              onClick={(e) => handleScroll(e, siteContent.hero.primaryCta.href)}
              className="shiny-gleam-btn inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>{siteContent.hero.primaryCta.label}</span>
            </a>

            {/* 2. UiverseArrowButton: white pill with vertical sliding text & 45°-rotating circular arrow */}
            <a
              href={siteContent.hero.secondaryCta.href}
              onClick={(e) => handleScroll(e, siteContent.hero.secondaryCta.href)}
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-white pl-5 pr-2 text-sm font-semibold text-black transition-transform duration-200 hover:scale-[1.02]"
            >
              <span className="relative block h-5 overflow-hidden leading-5">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                  {siteContent.hero.secondaryCta.label}
                </span>
                <span
                  aria-hidden="true"
                  className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                >
                  {siteContent.hero.secondaryCta.hoverLabel}
                </span>
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>

        {/* Right Column (z-20) */}
        <div className="animate-hero-enter-scale relative z-20 min-w-0 lg:col-span-5">
          <HeroConceptVideo />
        </div>
      </div>

      {/* Bottom-Left Compact Circular Icon-Only Social Buttons (44px x 44px) */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <a
            href={siteContent.hero.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0c] text-white/80 transition-colors hover:border-[#ff6a1a]/60 hover:text-white"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={siteContent.hero.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0c] text-white/80 transition-colors hover:border-[#ff6a1a]/60 hover:text-white"
          >
            <LinkedInIcon className="h-[18px] w-[18px]" />
          </a>
        </div>

        {/* Smooth scroll transition cue */}
        <a
          href="#projects"
          onClick={(e) => handleScroll(e, "#projects")}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0a0c]/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9896] backdrop-blur-md transition-colors hover:border-[#ff6a1a]/60 hover:text-white"
        >
          <span>Scroll</span>
          <ArrowDown
            className="h-3.5 w-3.5 text-[#ff6a1a] transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
