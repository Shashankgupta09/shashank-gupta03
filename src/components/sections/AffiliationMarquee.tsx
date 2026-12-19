"use client";

import React from "react";
import { siteContent } from "@/data/content";
import { OrgLogo } from "@/components/OrgLogo";

export function AffiliationMarquee() {
  const items = siteContent.affiliations.items;
  // Duplicate array for seamless infinite right-to-left loop
  const looped = [...items, ...items];

  return (
    <section
      aria-label="Affiliations and credentials"
      className="relative border-y border-white/10 bg-[#050507]"
    >
      {/* Enhanced editorial header line */}
      <div className="relative border-b border-white/10 bg-[#0a0a0c]">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#ff6a1a]/50 to-transparent"
        />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span
              aria-hidden="true"
              className="mr-1 inline-block h-2 w-2 rounded-full gradient-accent-bg align-middle"
            />
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              {siteContent.affiliations.headingLead}{" "}
              <span className="font-serif font-normal italic gradient-accent-text">
                {siteContent.affiliations.headingAccent}
              </span>
            </h2>
          </div>

          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9896] sm:inline">
            {siteContent.affiliations.eyebrow}
          </span>
        </div>
      </div>

      {/* Enhanced continuous right-to-left marquee with soft edge fades & 7px intersection squares */}
      <div className="marquee-container relative overflow-hidden bg-black">
        {/* Left & Right edge gradient fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-black to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-black to-transparent sm:w-28"
        />

        <div className="marquee-track">
          {looped.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="group relative flex min-w-[265px] items-center gap-4 border-r border-white/10 bg-[#050507] px-6 py-5 transition-colors duration-300 hover:bg-[#0e0f14] sm:min-w-[295px]"
            >
              {/* Subtle top orange highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff6a1a]/0 to-transparent transition-all duration-300 group-hover:via-[#ff6a1a]/75"
              />

              {/* 7px x 7px corner intersection squares at cell joints */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[4px] -top-[4px] z-10 h-[7px] w-[7px] border border-white/25 bg-black transition-colors duration-300 group-hover:border-[#ff6a1a]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[4px] -right-[4px] z-10 h-[7px] w-[7px] border border-white/25 bg-black transition-colors duration-300 group-hover:border-[#ff6a1a]"
              />

              <div className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                <OrgLogo type={item.logoType} className="h-11 w-11" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-white">
                  {item.name}
                </p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-[#9a9896]">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
