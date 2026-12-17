"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { siteContent, StatItem } from "@/data/content";

function AnimatedStat({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();
  const targetFormatted = stat.value.toFixed(stat.decimals ?? 0);
  const [animatedValue, setAnimatedValue] = useState<string>(targetFormatted);

  useEffect(() => {
    if (!inView || prefersReduced) {
      return;
    }

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = stat.value * eased;
      setAnimatedValue(current.toFixed(stat.decimals ?? 0));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setAnimatedValue(targetFormatted);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReduced, stat.value, stat.decimals, targetFormatted]);

  const displayValue = prefersReduced ? targetFormatted : animatedValue;

  return (
    <div
      ref={ref}
      className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-canvas/60 p-4 sm:p-5 lg:rounded-none lg:border-0 lg:border-r lg:bg-transparent lg:px-5 lg:py-2 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
    >
      <div className="flex items-baseline gap-0.5">
        <span className="font-serif text-4xl italic tracking-tight text-ink sm:text-5xl">
          {displayValue}
        </span>
        {stat.suffix && (
          <span className="font-serif text-3xl italic gradient-accent-text sm:text-4xl">
            {stat.suffix}
          </span>
        )}
      </div>
      <div className="mt-2">
        <p className="text-sm font-semibold text-ink">{stat.label}</p>
        <p className="text-xs text-ink-secondary">{stat.detail}</p>
      </div>
    </div>
  );
}

export function StatsStrip() {
  return (
    <section aria-label="By the numbers" className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-border-subtle bg-surface p-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:px-6 lg:py-6">
          {siteContent.stats.map((stat) => (
            <AnimatedStat key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
