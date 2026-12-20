"use client";

import React from "react";
import dynamic from "next/dynamic";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { DeferredViewport } from "@/components/DeferredViewport";
import { IsthmusTimeline } from "@/components/IsthmusTimeline";

const AsciiAquarium = dynamic(
  () => import("@/components/ui/ascii-aquarium").then((m) => m.AsciiAquarium),
  { ssr: false },
);

const AQUARIUM_COLORS = ["#c08a52", "#d08a38", "#5a8cbe", "#2a30d8"];
const AQUARIUM_STYLE: React.CSSProperties = {
  width: "100%",
  height: "100%",
  minHeight: 0,
};

export function TimelineSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden border-t border-white/10 bg-black py-12 sm:py-24 lg:py-28"
    >
      {/* Full-bleed interactive Louis Studios AsciiAquarium background scoped to this section */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <DeferredViewport className="absolute inset-0">
          <AsciiAquarium
            background="#000000"
            gridColor="#0e0e11"
            colors={AQUARIUM_COLORS}
            style={AQUARIUM_STYLE}
          />
        </DeferredViewport>
        {/* Seamless top & bottom fades into surrounding #000000 sections */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-black/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/65 to-transparent" />
        {/* Soft scrim behind heading so text stays crisp when fish swim behind it */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_32%_at_28%_18%,rgba(0,0,0,0.55)_0%,transparent_75%)]" />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            {siteContent.experience.eyebrow}
          </p>
          <h2 id="experience-heading" className="text-section-title mt-3 font-semibold text-white">
            {siteContent.experience.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.experience.headingAccent}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="pointer-events-auto mt-10">
          <IsthmusTimeline />
        </Reveal>
      </div>
    </section>
  );
}
