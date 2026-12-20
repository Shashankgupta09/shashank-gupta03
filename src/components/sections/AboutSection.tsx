"use client";

import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { GraduationCap, Sparkles } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { DeferredViewport } from "@/components/DeferredViewport";
import { GlowCard } from "@/components/ui/spotlight-card";

const HalftoneWaveBg = dynamic(
  () => import("@/components/HalftoneWaveBg").then((m) => m.HalftoneWaveBg),
  { ssr: false },
);

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-white/10 bg-black py-12 sm:py-24 lg:py-28"
    >
      {/* Full-bleed monochrome animated halftone dot-wave canvas */}
      <DeferredViewport className="pointer-events-none absolute inset-0 z-0">
        <HalftoneWaveBg />
      </DeferredViewport>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            {siteContent.about.eyebrow}
          </p>
          <h2 id="about-heading" className="text-section-title mt-3 font-semibold text-white">
            {siteContent.about.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.about.headingAccent}
            </span>
          </h2>
        </Reveal>

        {/* Two balanced frosted obsidian GlowCards with warm yellow spotlight */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Card: 4:5 Portrait + Bio + Research & Startup Interests */}
          <Reveal className="min-w-0 lg:col-span-6">
            <GlowCard
              customSize
              glowColor="yellow"
              className="flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 backdrop-blur-md sm:p-7"
            >
              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start">
                {/* 4:5 Portrait Frame */}
                <div className="relative aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c10] shadow-[0_18px_50px_rgba(255,106,26,0.14)] sm:w-44">
                  <Image
                    src="/profile.jpg"
                    alt="Portrait of Shashank Gupta"
                    fill
                    sizes="176px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  />
                </div>

                {/* Name + Role + Bio */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {siteContent.brand.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#9a9896]">
                    {siteContent.about.roleLine}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#c8c5c0]">
                    {siteContent.about.bio}
                  </p>
                </div>
              </div>

              {/* Bottom Interest Pills (aligned across balanced rows) */}
              <div className="relative z-10 mt-7 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a9896]">
                  <Sparkles className="h-3.5 w-3.5 text-[#ff6a1a]" aria-hidden="true" />
                  <span>Research &amp; Startup Interests</span>
                </div>
                <div className="mt-3.5 flex max-w-[400px] flex-wrap items-center gap-2">
                  {siteContent.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="whitespace-nowrap rounded-full border border-white/10 bg-[#0f1016] px-3.5 py-1.5 font-mono text-[11px] text-white/90 transition-colors hover:border-[#ff6a1a]/60"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          </Reveal>

          {/* Right Card: Vertical Timeline Education Card */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <GlowCard
              customSize
              glowColor="yellow"
              className="flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 backdrop-blur-md sm:p-7"
            >
              <div className="relative z-10 flex flex-1 flex-col">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121318] text-white/90">
                      <GraduationCap className="h-4 w-4 text-[#ff6a1a]" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      Education
                    </h3>
                  </div>

                  <span className="rounded-full border border-white/10 bg-[#121318] px-3 py-1 font-mono text-[11px] text-[#9a9896]">
                    {siteContent.about.educationBadge}
                  </span>
                </div>

                {/* Vertical Timeline Spine */}
                <div className="relative my-auto ml-2 space-y-8 border-l border-white/15 py-6 pl-6">
                  {siteContent.about.education.map((edu) => (
                    <div key={edu.id} className="relative">
                      {/* Glowing Orange Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#ff6a1a] shadow-[0_0_10px_#ff6a1a]"
                      />

                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-base font-semibold leading-snug text-white">
                            {edu.degree}
                          </h4>
                          <p className="mt-1 font-mono text-xs text-[#ff6a1a]">
                            {edu.institution}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-full border border-white/10 bg-[#121318] px-2.5 py-0.5 font-mono text-[10px] text-[#9a9896]">
                          {edu.status}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#9a9896]">
                        {edu.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-8 border-t border-white/10 pt-4">
                <p className="font-mono text-xs leading-relaxed text-[#9a9896]">
                  {siteContent.about.educationFooter}
                </p>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
