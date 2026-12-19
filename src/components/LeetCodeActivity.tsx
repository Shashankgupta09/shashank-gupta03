"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { siteContent } from "@/data/content";
import type { LeetCodeDay } from "@/app/api/leetcode/route";

interface LeetCodeApiResponse {
  username: string;
  live: boolean;
  ranking: number | null;
  streak: number | null;
  totalActiveDays: number | null;
  totalSubmissions: number;
  solved: {
    all: number;
    easy: number;
    medium: number;
    hard: number;
  } | null;
  contributions: LeetCodeDay[];
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#111217] border-white/[0.04]",
  1: "bg-[#3d1908] border-[#61280d]/50",
  2: "bg-[#7a310e] border-[#a84414]/60",
  3: "bg-[#c74d14] border-[#f0621e]/70",
  4: "bg-[#ff6a1a] border-[#ff9357]/80",
};

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function LeetCodeActivity() {
  const prefersReduced = usePrefersReducedMotion();
  const username = siteContent.contributions.leetcodeUsername;
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [data, setData] = useState<LeetCodeApiResponse | null>(null);
  const [hoveredDay, setHoveredDay] = useState<LeetCodeDay | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    let cancelled = false;
    let fetched = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (!fetched) {
            fetched = true;
            fetch(`/api/leetcode?user=${encodeURIComponent(username)}`)
              .then((res) => res.json())
              .then((json: LeetCodeApiResponse) => {
                if (!cancelled && Array.isArray(json.contributions)) {
                  setData(json);
                }
              })
              .catch(() => {});
          }
          io.disconnect();
        }
      },
      { rootMargin: "350px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [username]);

  const { weeks, monthLabels } = useMemo(() => {
    const days = data?.contributions ?? [];
    const cols: LeetCodeDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }

    const labels: { colIndex: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((col, colIndex) => {
      const first = col[0];
      if (!first) return;
      const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ colIndex, label: MONTH_NAMES[m] });
        lastMonth = m;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [data]);

  return (
    <div
      ref={cardRef}
      className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0a0a0c] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.9)] sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff6a1a]/65 to-transparent"
      />
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#121318] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <Image
                src="/logos/leetcode.png"
                alt="LeetCode logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9896]">
                LeetCode · @{username}
              </p>
              <p className="text-sm font-semibold text-white">
                {data?.solved
                  ? `${data.solved.all} problems solved · ${data.totalSubmissions} submissions`
                  : data
                    ? "DSA & Problem Solving Profile"
                    : "Loading LeetCode activity..."}
              </p>
            </div>
          </div>

          <a
            href={siteContent.contributions.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#121318] px-3.5 py-1.5 font-mono text-[11px] font-medium text-white/90 transition-colors hover:border-[#ff6a1a]/60 hover:text-white"
          >
            <span>Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Difficulty / Streak Chips when available */}
        {data?.solved && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 bg-[#121318] px-3 py-1 font-mono text-[10px] text-[#c8c5c0]">
              Easy: {data.solved.easy}
            </span>
            <span className="rounded-full border border-white/10 bg-[#121318] px-3 py-1 font-mono text-[10px] text-[#ff9357]">
              Medium: {data.solved.medium}
            </span>
            <span className="rounded-full border border-white/10 bg-[#121318] px-3 py-1 font-mono text-[10px] text-[#ff6a1a]">
              Hard: {data.solved.hard}
            </span>
            {typeof data.totalActiveDays === "number" && data.totalActiveDays > 0 && (
              <span className="rounded-full border border-white/10 bg-[#121318] px-3 py-1 font-mono text-[10px] text-[#c8c5c0]">
                Active Days: {data.totalActiveDays}
              </span>
            )}
          </div>
        )}

        {/* Heatmap Matrix */}
        <div className="mt-4 overflow-x-auto pb-1">
          <div className="min-w-[660px]">
            <div className="relative mb-2 h-4 font-mono text-[10px] text-[#9a9896]">
              {monthLabels.map((m) => (
                <span
                  key={`${m.label}-${m.colIndex}`}
                  className="absolute top-0"
                  style={{ left: `${(m.colIndex / Math.max(1, weeks.length)) * 100}%` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            <div
              className={`grid gap-[3px] ${prefersReduced || inView ? "heatmap-visible" : ""}`}
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, weeks.length)}, minmax(0, 1fr))`,
              }}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day, dIdx) => (
                    <div
                      key={day.date}
                      style={
                        prefersReduced
                          ? { opacity: 1, transform: "none" }
                          : { animationDelay: `${Math.min(0.45, wIdx * 0.005 + dIdx * 0.008).toFixed(3)}s` }
                      }
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      title={`${day.count} submissions on ${day.date}`}
                      className={`heatmap-cell aspect-square w-full rounded-[3px] border transition-transform hover:scale-125 ${LEVEL_COLORS[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[10px] text-[#9a9896]">
        <span>
          {hoveredDay
            ? `${hoveredDay.count} submissions on ${hoveredDay.date}`
            : data?.live
              ? "Live sync via LeetCode"
              : "LeetCode calendar"}
        </span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`h-2.5 w-2.5 rounded-[2px] border ${LEVEL_COLORS[lvl]}`}
              aria-hidden="true"
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
