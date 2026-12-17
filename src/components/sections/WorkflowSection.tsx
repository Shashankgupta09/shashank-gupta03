"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent, WorkflowStep } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

function StepIllustration({ type }: { type: WorkflowStep["visualType"] }) {
  const prefersReduced = useReducedMotion();

  if (type === "data") {
    return (
      <div className="flex h-24 items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-canvas px-4">
        <div className="flex flex-col gap-1.5">
          {[42, 68, 54].map((w, i) => (
            <motion.span
              key={i}
              className="h-2 rounded-full bg-border-strong"
              style={{ width: w }}
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.45, 1, 0.45], width: [w, w + 12, w] }
              }
              transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity }}
            />
          ))}
        </div>
        <span className="font-mono text-[11px] text-ink-secondary">→</span>
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className={`h-3 w-3 rounded-xs ${
                i % 2 === 0 ? "gradient-accent-bg" : "bg-border-strong"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === "model") {
    return (
      <div className="flex h-24 items-end justify-center gap-2.5 rounded-2xl border border-border-subtle bg-canvas px-5 pb-4 pt-5">
        {[40, 62, 86, 84, 52, 70].map((height, i) => (
          <motion.div
            key={i}
            className={`w-4 rounded-t-md ${
              i === 2 || i === 3 ? "gradient-accent-bg" : "bg-border-strong"
            }`}
            style={{ height: `${height}%` }}
            animate={
              prefersReduced
                ? undefined
                : { scaleY: [0.85, 1, 0.85] }
            }
            transition={{
              duration: 2.4,
              delay: i * 0.14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-24 items-center justify-between rounded-2xl border border-border-subtle bg-canvas px-4">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-3 w-3">
          {!prefersReduced && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full gradient-accent-bg opacity-65" />
          )}
          <span className="relative inline-flex h-3 w-3 rounded-full gradient-accent-bg" />
        </span>
        <div>
          <p className="font-mono text-xs font-semibold text-ink">Flask dashboard</p>
          <p className="text-[11px] text-ink-secondary">Real-time · CSV · Retrain</p>
        </div>
      </div>
      <span className="rounded-full border border-border-strong bg-surface px-2.5 py-1 font-mono text-[11px] font-semibold text-ink">
        Deployed
      </span>
    </div>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
            {siteContent.workflow.eyebrow}
          </p>
          <h2 id="workflow-heading" className="text-section-title mt-3 font-semibold text-ink">
            {siteContent.workflow.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.workflow.headingAccent}
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {siteContent.workflow.steps.map((step, idx) => (
            <Reveal
              key={step.index}
              delay={idx * 0.08}
              className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl italic text-ink-muted">
                    {step.index}
                  </span>
                  <span className="rounded-full border border-border-subtle bg-canvas px-3 py-1 text-[11px] font-medium text-ink-secondary">
                    Step {step.index}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm font-medium gradient-accent-text">
                  {step.subtitle}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-ink-secondary">
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <StepIllustration type={step.visualType} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
