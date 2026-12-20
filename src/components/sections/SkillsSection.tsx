"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { siteContent, CourseworkItem } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { ToolLogo } from "@/components/ToolLogo";

const RADIAL_BLEND_MASK: React.CSSProperties = {
  WebkitMaskImage:
    "radial-gradient(circle at center, #000 38%, rgba(0,0,0,0.58) 68%, transparent 96%)",
  maskImage:
    "radial-gradient(circle at center, #000 38%, rgba(0,0,0,0.58) 68%, transparent 96%)",
};

const COURSEWORK_CROP_CLASS: Record<string, string> = {
  "python-course": "scale-[1.12]",
  "cpp-course": "scale-[1.14]",
  dsa: "scale-[1.38]",
  "math-ml": "scale-[1.38]",
  "ai-course": "scale-[1.22]",
  "genai-course": "object-[50%_74%] scale-[1.6] brightness-90 contrast-110",
  "ml-course": "scale-[1.2]",
  "dl-course": "object-[66%_52%] scale-[1.6] brightness-90 contrast-110",
};

const PILLAR_SCALE_CLASS: Record<string, string> = {
  languages: "scale-[1.1]",
  tooling: "scale-[1.16]",
};

function CourseworkThumb({ item }: { item: CourseworkItem }) {
  const cropClass = COURSEWORK_CROP_CLASS[item.id] ?? "";

  if (item.isTransparentLogo) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl">
        <Image
          src={item.thumbImage}
          alt={item.title}
          width={44}
          height={44}
          className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-125 ${cropClass}`}
        />
      </div>
    );
  }

  return (
    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
      <Image
        src={item.thumbImage}
        alt={item.title}
        width={44}
        height={44}
        className={`h-full w-full object-cover transition-transform duration-300 ${cropClass}`}
        style={RADIAL_BLEND_MASK}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_center,transparent_36%,rgba(6,7,10,0.65)_82%,#06070a_100%)]"
      />
    </div>
  );
}

export function SkillsSection() {
  const [activePillarId, setActivePillarId] = useState<string | null>(null);

  const activePillar = siteContent.skills.pillars.find((p) => p.id === activePillarId) ?? null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-white/10 bg-black py-12 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            {siteContent.skills.eyebrow}
          </p>
          <h2 id="skills-heading" className="text-section-title mt-3 font-semibold text-white">
            {siteContent.skills.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.skills.headingAccent}
            </span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9a9896]">
            {siteContent.skills.subtitle}
          </p>
        </Reveal>

        {/* Top Row: 5-column responsive grid of compact futuristic obsidian cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {siteContent.skills.pillars.map((pillar) => {
            const isActive = activePillarId === pillar.id;
            const isTransparent = pillar.blendMode === "transparent";

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActivePillarId((prev) => (prev === pillar.id ? null : pillar.id))}
                aria-pressed={isActive}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#ff6a1a]/75 bg-gradient-to-b from-[#131d2e] via-[#0c121d] to-[#080a0f] shadow-[0_0_32px_rgba(255,106,26,0.2)]"
                    : "border-white/10 bg-gradient-to-b from-[#0e1624] via-[#0b0f18] to-[#080a0e] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:-translate-y-0.5 hover:border-white/25"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent transition-opacity duration-300 ${
                    isActive
                      ? "via-[#ff6a1a] to-transparent opacity-100"
                      : "via-white/20 to-transparent opacity-70 group-hover:via-[#ff6a1a]/70"
                  }`}
                />

                {/* Large softly blurred watermark in bottom-right corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-5 h-32 w-32 overflow-hidden opacity-[0.17] blur-[1px] transition-all duration-300 group-hover:scale-105 group-hover:opacity-[0.25]"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(circle at 65% 65%, #000 18%, transparent 74%)",
                    maskImage:
                      "radial-gradient(circle at 65% 65%, #000 18%, transparent 74%)",
                  }}
                >
                  <Image
                    src={pillar.image}
                    alt=""
                    width={128}
                    height={128}
                    className={`h-full w-full ${
                      isTransparent ? "object-contain" : "object-cover"
                    }`}
                  />
                </div>

                {/* Top row: seamlessly blended logo at upper-left + glowing orange-dot percentage pill at upper-right */}
                <div className="relative z-10 flex w-full items-center justify-between gap-2">
                  <span
                    className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-all duration-300 group-hover:scale-105 ${
                      isActive ? "drop-shadow-[0_0_12px_rgba(255,106,26,0.5)]" : ""
                    }`}
                  >
                    <Image
                      src={pillar.image}
                      alt={`${pillar.title} logo`}
                      width={48}
                      height={48}
                      className={`h-full w-full ${
                        isTransparent
                          ? `object-contain ${PILLAR_SCALE_CLASS[pillar.id] ?? "scale-110"}`
                          : "object-cover scale-[1.18]"
                      }`}
                      style={isTransparent ? undefined : RADIAL_BLEND_MASK}
                    />
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d121c]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                    <span
                      className="h-2 w-2 rounded-full bg-[#ff6a1a] shadow-[0_0_8px_#ff6a1a]"
                      aria-hidden="true"
                    />
                    <span>{pillar.comfort}</span>
                  </span>
                </div>

                {/* Middle: Title + concise description + pill tags */}
                <div className="relative z-10 mt-6 flex-1">
                  <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9a9896]">
                    {pillar.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.items.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#101520]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#c8c5c0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom accent bar */}
                <div className="relative z-10 mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full gradient-accent-bg"
                    style={{ width: `${pillar.comfortPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Middle Strip: Single-row obsidian "Tools & Languages" Stack Matrix */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#07080c] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:px-6 sm:py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex shrink-0 items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="relative inline-flex h-10 w-12 shrink-0 items-center justify-center">
                  <Image
                    src="/logos/stack-matrix.png"
                    alt="Stack Matrix logo"
                    width={48}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9a9896]">
                    Stack Matrix
                  </p>
                  <h3 className="mt-0.5 text-sm font-semibold tracking-tight text-white">
                    Tools &amp; Languages
                  </h3>
                </div>
              </div>

              {activePillarId && (
                <button
                  type="button"
                  onClick={() => setActivePillarId(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#ff6a1a]/50 bg-[#ff6a1a]/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#ff6a1a] transition-colors hover:bg-[#ff6a1a]/20"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div className="grid flex-1 grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
              {siteContent.skills.tools.map((tool) => {
                const isHighlighted =
                  activePillar === null || activePillar.toolIds.includes(tool.id);

                return (
                  <div
                    key={tool.id}
                    title={`${tool.name} · ${tool.category}`}
                    aria-label={`${tool.name} (${tool.category})`}
                    className={`group relative flex h-12 items-center justify-center rounded-xl transition-all duration-200 sm:h-14 ${
                      activePillar !== null && isHighlighted
                        ? "bg-[#ff6a1a]/12 shadow-[0_0_20px_rgba(255,106,26,0.22)] ring-1 ring-[#ff6a1a]/55"
                        : isHighlighted
                          ? "bg-transparent hover:bg-white/[0.04]"
                          : "bg-transparent opacity-25"
                    }`}
                  >
                    <ToolLogo
                      id={tool.id}
                      className="h-9 w-9 transition-transform duration-200 group-hover:scale-110 sm:h-10 sm:w-10"
                    />
                    <span className="pointer-events-none absolute -bottom-7 z-20 whitespace-nowrap rounded-md border border-white/10 bg-[#121318] px-2 py-0.5 font-mono text-[10px] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Block: Academic Core · Relevant Coursework (8 horizontal modules matching reference) */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-[#08090d] via-[#07080c] to-[#130812] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="relative inline-flex h-11 w-12 shrink-0 items-center justify-center">
                <Image
                  src="/logos/academic-core.png"
                  alt="Academic Core logo"
                  width={48}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9a9896]">
                  Academic Core
                </p>
                <h3 className="mt-0.5 text-base font-semibold tracking-tight text-white">
                  Relevant Coursework
                </h3>
              </div>
            </div>

            <span className="rounded-full border border-white/10 bg-[#0d0e14] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a9896]">
              0{siteContent.skills.coursework.length} Modules
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.skills.coursework.map((course) => (
              <div
                key={course.id}
                className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#06070a]/90 p-2.5 transition-all duration-200 hover:border-white/25 hover:bg-[#0d0f16]"
              >
                <CourseworkThumb item={course} />
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-semibold leading-tight text-white">
                    {course.title}
                  </h4>
                  <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#9a9896]">
                    {course.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
