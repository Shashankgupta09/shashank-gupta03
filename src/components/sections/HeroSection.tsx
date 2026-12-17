"use client";

import React from "react";
import { ArrowDownRight, ArrowRight, User } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/data/content";
import { MagneticWrap } from "@/components/MotionPrimitives";

const NODES = [
  { id: "in-1", x: 52, y: 74, r: 5 },
  { id: "in-2", x: 52, y: 150, r: 5 },
  { id: "in-3", x: 52, y: 226, r: 5 },
  { id: "h1-1", x: 158, y: 54, r: 6 },
  { id: "h1-2", x: 158, y: 120, r: 6 },
  { id: "h1-3", x: 158, y: 186, r: 6 },
  { id: "h1-4", x: 158, y: 250, r: 6 },
  { id: "h2-1", x: 268, y: 92, r: 6 },
  { id: "h2-2", x: 268, y: 156, r: 7 },
  { id: "h2-3", x: 268, y: 218, r: 6 },
  { id: "out-1", x: 368, y: 150, r: 8 },
];

const EDGES: [number, number][] = [
  [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
  [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9],
  [7, 10], [8, 10], [9, 10],
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-ink-secondary sm:text-[13px]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full gradient-accent-bg"
              aria-hidden="true"
            />
            <span>{siteContent.hero.eyebrow}</span>
          </motion.p>

          <h1 id="hero-heading" className="text-hero font-semibold text-ink">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {siteContent.hero.headlineLine1}
            </motion.span>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 block font-serif italic font-normal gradient-accent-text"
            >
              {siteContent.hero.headlineAccent}
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            {siteContent.hero.subtitle}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrap>
              <a
                href={siteContent.hero.primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-full gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>{siteContent.hero.primaryCta.label}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={siteContent.hero.secondaryCta.href}
                className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-hover"
              >
                <span>{siteContent.hero.secondaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </MagneticWrap>
          </motion.div>
        </div>

        {/* Right Visual Column: Neural Data-Flow Canvas + Photo Slot */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface p-5 sm:p-6">
            <div className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-45" />

            {/* Top status bar inside the frame */}
            <div className="relative z-10 mb-4 flex items-center justify-between text-xs text-ink-secondary">
              <span className="font-mono tracking-tight">ML PIPELINE</span>
              <span className="rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 font-medium text-ink">
                AI / ML
              </span>
            </div>

            {/* Abstract Neural Network / Data-Flow SVG */}
            <div className="relative z-10 rounded-2xl border border-border-subtle bg-canvas/85 p-3 backdrop-blur-xs">
              <svg
                viewBox="0 0 420 295"
                className="h-auto w-full"
                role="img"
                aria-label="Abstract neural network and data-flow visualization"
              >
                <defs>
                  <linearGradient id="hero-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--accent-start)" />
                    <stop offset="50%" stopColor="var(--accent-mid)" />
                    <stop offset="100%" stopColor="var(--accent-end)" />
                  </linearGradient>
                </defs>

                {EDGES.map(([a, b], idx) => {
                  const n1 = NODES[a];
                  const n2 = NODES[b];
                  return (
                    <g key={`${a}-${b}`}>
                      <line
                        x1={n1.x}
                        y1={n1.y}
                        x2={n2.x}
                        y2={n2.y}
                        stroke="var(--border-strong)"
                        strokeWidth="1.25"
                      />
                      {!prefersReduced && (
                        <motion.circle
                          r="2.6"
                          fill="url(#hero-flow-grad)"
                          initial={{ cx: n1.x, cy: n1.y, opacity: 0 }}
                          animate={{
                            cx: [n1.x, n2.x],
                            cy: [n1.y, n2.y],
                            opacity: [0, 1, 1, 0],
                          }}
                          transition={{
                            duration: 2.2,
                            delay: (idx % 5) * 0.42,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </g>
                  );
                })}

                {NODES.map((node, i) => (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r + 4}
                      fill="var(--bg-surface)"
                      stroke="var(--border-subtle)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r}
                      fill={i >= 7 ? "url(#hero-flow-grad)" : "var(--text-primary)"}
                    />
                  </g>
                ))}
              </svg>
            </div>

            {/* Embedded Portrait Photo Slot */}
            <div className="relative z-10 mt-4 flex items-center gap-4 rounded-2xl border border-border-subtle bg-canvas/90 p-3.5">
              <div
                role="img"
                aria-label={siteContent.hero.photoAlt}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface text-ink-secondary"
              >
                <User className="h-6 w-6 opacity-70" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {siteContent.brand.name}
                </p>
                <p className="text-xs text-ink-secondary">
                  {siteContent.hero.photoPlaceholderLabel}
                </p>
                <p className="mt-1 font-serif text-sm italic gradient-accent-text">
                  {siteContent.hero.availabilityNote}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
