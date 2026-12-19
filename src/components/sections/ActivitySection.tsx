"use client";

import React from "react";
import dynamic from "next/dynamic";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { DeferredViewport } from "@/components/DeferredViewport";
import { GitHubActivity } from "@/components/GitHubActivity";
import { LeetCodeActivity } from "@/components/LeetCodeActivity";

const GlyphSwell = dynamic(
  () => import("@/components/ui/glyph-swell").then((m) => m.GlyphSwell),
  { ssr: false },
);

const SWELL_COLORS: [string, string, string] = [
  "#000000",
  "#c95b1e",
  "#ffd1a8",
];

export function ActivitySection() {
  return (
    <section
      id="contributions"
      aria-labelledby="contributions-heading"
      className="relative overflow-hidden border-t border-white/10 bg-black py-20 sm:py-28"
    >
      {/* Full-bleed interactive GlyphSwell background scoped solely to this section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <DeferredViewport className="pointer-events-none absolute inset-0">
          <GlyphSwell
            colors={SWELL_COLORS}
            cell={15}
            className="h-full w-full opacity-75"
          />
        </DeferredViewport>
        {/* Seamless top & bottom fades into surrounding #000000 sections */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/70 to-transparent" />
        {/* Soft vignette behind heading/edges so typography stays crisp while margins pulse */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_40%_at_50%_18%,rgba(0,0,0,0.62)_0%,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            {siteContent.contributions.eyebrow}
          </p>
          <h2 id="contributions-heading" className="text-section-title mt-3 font-semibold text-white">
            {siteContent.contributions.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.contributions.headingAccent}
            </span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9a9896]">
            {siteContent.contributions.subtitle}
          </p>
        </Reveal>

        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-6">
          <Reveal delay={0.05}>
            <GitHubActivity />
          </Reveal>
          <Reveal delay={0.1}>
            <LeetCodeActivity />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
