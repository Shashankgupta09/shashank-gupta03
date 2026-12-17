"use client";

import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function TimelineSection() {
  return (
    <section
      id="experience"
      aria-labelledby="timeline-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
            {siteContent.timeline.eyebrow}
          </p>
          <h2 id="timeline-heading" className="text-section-title mt-3 font-semibold text-ink">
            {siteContent.timeline.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.timeline.headingAccent}
            </span>
          </h2>
        </Reveal>

        <div className="relative mt-12 pl-7 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-border-strong sm:left-3.5"
          />

          <div className="space-y-8">
            {siteContent.timeline.entries.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.08} className="relative">
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[35px] ${
                    entry.isCurrent
                      ? "border-transparent gradient-accent-bg shadow-sm"
                      : "border-border-strong bg-canvas"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      entry.isCurrent ? "bg-white" : "bg-ink"
                    }`}
                  />
                </span>

                <article className="rounded-3xl border border-border-subtle bg-surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-canvas px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                          {entry.type === "Experience" ? (
                            <Briefcase className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <GraduationCap className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{entry.type}</span>
                        </span>

                        {entry.isCurrent && (
                          <span className="rounded-full gradient-accent-bg px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                            Current
                          </span>
                        )}

                        {entry.meta && (
                          <span className="rounded-full border border-border-strong bg-canvas px-3 py-1 text-[11px] font-semibold text-ink">
                            {entry.meta}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-semibold text-ink sm:text-2xl">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-ink-secondary sm:text-base">
                        {entry.organization}
                        {entry.location ? ` · ${entry.location}` : ""}
                      </p>
                    </div>

                    <span className="font-serif text-lg italic text-ink-secondary sm:text-xl">
                      {entry.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {entry.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full gradient-accent-bg"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
