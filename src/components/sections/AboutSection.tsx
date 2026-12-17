"use client";

import React from "react";
import { Sparkles, User } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-border-subtle bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Placeholder */}
          <Reveal className="lg:col-span-5">
            <div className="gradient-accent-border relative overflow-hidden rounded-3xl bg-canvas p-4">
              <div className="bg-editorial-dots flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border-strong bg-surface">
                  <User className="h-7 w-7 text-ink-secondary" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-ink">
                  {siteContent.about.photoPlaceholderLabel}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Replace with Next/Image in public/profile.jpg
                </p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Bio */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
              {siteContent.about.eyebrow}
            </p>
            <h2 id="about-heading" className="text-section-title mt-3 font-semibold text-ink">
              {siteContent.about.heading}{" "}
              <span className="font-serif italic font-normal gradient-accent-text">
                {siteContent.about.headingAccent}
              </span>
            </h2>

            <p className="mt-4 font-serif text-xl italic text-ink-secondary">
              &ldquo;{siteContent.about.accentScriptLabel}&rdquo;
            </p>

            <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {siteContent.about.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-canvas px-4 py-2 text-xs font-semibold text-ink sm:text-sm">
                <Sparkles
                  className="h-3.5 w-3.5 text-accent-solid"
                  aria-hidden="true"
                />
                <span>{siteContent.about.currentlyLearning}</span>
              </span>
              <span className="inline-flex items-center rounded-full border border-border-subtle bg-canvas px-4 py-2 text-xs font-medium text-ink-secondary sm:text-sm">
                {siteContent.about.lookingFor}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
