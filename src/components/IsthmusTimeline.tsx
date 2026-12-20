"use client";

import React, { useState } from "react";
import { Briefcase, ChevronLeft, ChevronRight, HeartHandshake } from "lucide-react";
import { siteContent, TimelineEntry } from "@/data/content";
import { OrgLogo } from "@/components/OrgLogo";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

function AmbientClip({ theme }: { theme: TimelineEntry["visualTheme"] }) {
  const accent =
    theme === "kvon"
      ? "rgba(255,106,26,0.22)"
      : "rgba(52,211,153,0.22)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: accent }}
      />
      <div className="bg-hero-grid absolute inset-0 opacity-45" />
    </div>
  );
}

export function IsthmusTimeline() {
  const entries = siteContent.experience.entries;
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const selectIndex = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const step = (delta: 1 | -1) => {
    const next = (activeIndex + delta + entries.length) % entries.length;
    setDirection(delta);
    setActiveIndex(next);
  };

  const active = entries[activeIndex];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0c]/92 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      {/* Top hairline shimmer */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#ff6a1a]/60 to-transparent"
      />

      {/* Active Milestone Stage */}
      <div className="relative min-h-[300px] p-6 sm:p-9">
        <AmbientClip theme={active.visualTheme} />

        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff6a1a]">
              0{activeIndex + 1} / 0{entries.length}
            </span>
            <span className="text-white/20">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9a9896]">
              {active.type === "Experience" ? (
                <Briefcase className="h-3.5 w-3.5 text-[#ff6a1a]" aria-hidden="true" />
              ) : (
                <HeartHandshake className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              )}
              <span>{active.type}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous milestone"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#121318] text-white/80 transition-colors hover:border-white/25 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next milestone"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#121318] text-white/80 transition-colors hover:border-white/25 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Damped horizontal card switching */}
        <div className="relative z-10 mt-6 overflow-hidden">
          <article
            key={active.id}
            style={
              {
                "--panel-x": `${direction * 28}px`,
                "--panel-y": "0px",
              } as React.CSSProperties
            }
            className={`grid gap-6 md:grid-cols-12 md:items-start ${prefersReduced ? "" : "animate-panel-enter"}`}
          >
              <div className="min-w-0 md:col-span-5">
                <div className="flex items-center gap-3.5">
                  <OrgLogo type={active.logoType} className="h-11 w-11 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {active.organization}
                    </p>
                    <p className="font-mono text-[11px] text-[#9a9896]">
                      {active.location}
                    </p>
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {active.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-serif text-lg italic gradient-accent-text">
                    {active.period}
                  </span>
                  {active.isCurrent && (
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      Active
                    </span>
                  )}
                  {active.meta && (
                    <span className="rounded-full border border-white/10 bg-[#121318] px-2.5 py-0.5 font-mono text-[10px] text-white/90">
                      {active.meta}
                    </span>
                  )}
                </div>
              </div>

              <div className="min-w-0 md:col-span-7">
                <ul className="space-y-2.5 rounded-2xl border border-white/10 bg-black/50 p-5 text-sm leading-relaxed text-[#c8c5c0]">
                  {active.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full gradient-accent-bg"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
          </article>
        </div>
      </div>

      {/* Calibrated Bottom Date Ruler */}
      <div className="border-t border-white/10 bg-[#0b0c10] px-4 py-4 sm:px-8">
        <div
          className="relative grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${entries.length}, minmax(0, 1fr))`,
          }}
        >
          {/* Ruler ticks */}
          <div
            aria-hidden="true"
            className="pointer-events-none col-span-full mb-2 flex justify-between px-2"
          >
            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className={`w-px bg-white/15 ${i % 4 === 0 ? "h-2.5 bg-white/30" : "h-1.5"}`}
              />
            ))}
          </div>

          {entries.map((entry, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => selectIndex(idx)}
                className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-all ${
                  isSelected
                    ? "border-[#ff6a1a]/65 bg-[#121318] shadow-[0_0_20px_rgba(255,106,26,0.12)]"
                    : "border-white/5 bg-transparent opacity-65 hover:border-white/15 hover:opacity-100"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#ff6a1a]">
                  {entry.dateStamp}
                </span>
                <span className="mt-0.5 truncate text-xs font-semibold text-white sm:text-sm">
                  {entry.shortOrg}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
