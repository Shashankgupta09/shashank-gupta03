"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function RecommendationsSection() {
  const items = siteContent.recommendations;
  const [index, setIndex] = useState(0);

  // Automatically hidden when empty
  if (items.length === 0) {
    return null;
  }

  const active = items[index];

  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="border-t border-white/10 bg-black py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            Recommendations
          </p>
          <h2 id="recommendations-heading" className="text-section-title mt-3 font-semibold text-white">
            Words from{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              mentors &amp; peers.
            </span>
          </h2>
        </Reveal>

        <div className="mt-8 rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-10">
          <Quote className="h-7 w-7 text-[#ff6a1a]" aria-hidden="true" />
          <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-white sm:text-2xl">
            &ldquo;{active.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
            <div>
              <p className="text-sm font-semibold text-white">{active.author}</p>
              <p className="font-mono text-xs text-[#9a9896]">
                {active.role} · {active.organization}
              </p>
            </div>

            {items.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
                  aria-label="Previous recommendation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121318] text-white hover:border-white/25"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                  aria-label="Next recommendation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121318] text-white hover:border-white/25"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
