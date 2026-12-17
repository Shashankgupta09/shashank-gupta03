"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { siteContent, WorkItem } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

function LensArtwork({
  theme,
  colorMode,
  variant = "card",
}: {
  theme: WorkItem["previewTheme"];
  colorMode: boolean;
  variant?: "thumbnail" | "lens" | "card";
}) {
  const baseClass = colorMode ? "grayscale-0" : "grayscale opacity-80";
  const isThumb = variant === "thumbnail";
  const isLens = variant === "lens";

  if (theme === "sentiment") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
          isThumb ? "p-2.5" : isLens ? "items-center justify-center gap-2.5 px-7 py-6 text-center" : "p-4"
        } ${baseClass}`}
        style={{
          background: colorMode
            ? "linear-gradient(135deg, #1b1526 0%, #3a1932 55%, #ff5a36 100%)"
            : "linear-gradient(135deg, #1d1d1c 0%, #31312f 100%)",
        }}
      >
        {!isThumb && (
          <div
            className={`flex w-full items-center text-[10px] font-mono uppercase tracking-wider text-white/85 ${
              isLens ? "justify-center gap-2" : "justify-between"
            }`}
          >
            <span>Sentiment140 · 1.6M</span>
            {!isLens && <span>Flask App</span>}
          </div>
        )}

        <div
          className={`grid w-full grid-cols-6 items-end gap-1.5 ${
            isThumb ? "h-full" : isLens ? "h-16 max-w-[136px]" : "h-16"
          }`}
        >
          {[58, 70, 96, 94, 52, 68].map((h, i) => (
            <div
              key={i}
              className="flex h-full w-full items-end rounded-xs bg-white/10 p-0.5"
            >
              <div
                className="w-full rounded-xs"
                style={{
                  height: `${h}%`,
                  background:
                    i === 2 || i === 3
                      ? "linear-gradient(180deg, #ffb27a, #ff2e7e)"
                      : "rgba(255,255,255,0.5)",
                }}
              />
            </div>
          ))}
        </div>

        {!isThumb && (
          <p className="text-[11px] font-semibold leading-tight text-white">
            ~80% Accuracy · 6 Classifiers
          </p>
        )}
      </div>
    );
  }

  if (theme === "robotics") {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
          isThumb ? "p-2" : isLens ? "items-center justify-center gap-2 px-7 py-6 text-center" : "p-4"
        } ${baseClass}`}
        style={{
          background: colorMode
            ? "linear-gradient(135deg, #141724 0%, #242142 55%, #ff4a59 100%)"
            : "linear-gradient(135deg, #1b1b1b 0%, #343434 100%)",
        }}
      >
        {!isThumb && (
          <div
            className={`flex w-full items-center text-[10px] font-mono uppercase tracking-wider text-white/85 ${
              isLens ? "justify-center" : "justify-between"
            }`}
          >
            <span>arXiv · Under Review</span>
            {!isLens && <span>Robotics</span>}
          </div>
        )}

        <svg
          viewBox="0 0 180 70"
          className={isThumb ? "h-full w-full" : "h-14 w-full max-w-[150px]"}
          aria-hidden="true"
        >
          <path
            d="M12 52 Q 48 14, 90 36 T 168 20"
            fill="none"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <circle cx="12" cy="52" r="5" fill="#fff" />
          <circle cx="90" cy="36" r="6" fill={colorMode ? "#ff7a2f" : "#ccc"} />
          <circle cx="168" cy="20" r="6" fill={colorMode ? "#ff2e7e" : "#fff"} />
        </svg>

        {!isThumb && (
          <p className="text-[11px] font-semibold leading-tight text-white">
            Predictive World Modeling
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${
        isThumb ? "p-2.5" : isLens ? "items-center justify-center gap-2.5 px-7 py-6 text-center" : "p-4"
      } ${baseClass}`}
      style={{
        background: colorMode
          ? "linear-gradient(135deg, #1e141c 0%, #3f1833 55%, #ff8243 100%)"
          : "linear-gradient(135deg, #1c1c1c 0%, #333333 100%)",
      }}
    >
      {!isThumb && (
        <div
          className={`flex w-full items-center text-[10px] font-mono uppercase tracking-wider text-white/85 ${
            isLens ? "justify-center" : "justify-between"
          }`}
        >
          <span>Conference Paper</span>
          {!isLens && <span>Speech AI</span>}
        </div>
      )}

      <svg
        viewBox="0 0 120 48"
        className={isThumb ? "h-full w-full" : isLens ? "h-12 w-full max-w-[140px]" : "h-14 w-full"}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="speech-bar-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffb27a" />
            <stop offset="100%" stopColor="#ff2e7e" />
          </linearGradient>
        </defs>
        {[28, 52, 78, 42, 90, 64, 84, 38, 68, 45, 74, 32].map((pct, idx) => {
          const barHeight = (pct / 100) * 40;
          const y = (48 - barHeight) / 2;
          return (
            <rect
              key={idx}
              x={4 + idx * 9.6}
              y={y}
              width="5"
              height={barHeight}
              rx="2.5"
              fill={colorMode ? "url(#speech-bar-grad)" : "rgba(255,255,255,0.6)"}
            />
          );
        })}
      </svg>

      {!isThumb && (
        <p className="text-[11px] font-semibold leading-tight text-white">
          CNN + Sequence Hybrid
        </p>
      )}
    </div>
  );
}

export function WorkSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredItem, setHoveredItem] = useState<WorkItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const lensX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const lensY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
            {siteContent.work.eyebrow}
          </p>
          <h2 id="work-heading" className="text-section-title mt-3 font-semibold text-ink">
            {siteContent.work.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.work.headingAccent}
            </span>
          </h2>
        </Reveal>

        {/* Desktop & Tablet Editorial List with Circular Color-Reveal Lens */}
        <div
          ref={containerRef}
          data-cursor-lens="true"
          onMouseMove={handleContainerMouseMove}
          onMouseLeave={() => setHoveredItem(null)}
          className="relative mt-10 hidden md:block"
        >
          {/* Floating Circular Color Lens */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 overflow-hidden rounded-full border-2 border-white/80 shadow-2xl"
              style={{
                width: 212,
                height: 212,
                x: lensX,
                y: lensY,
                translateX: "-50%",
                translateY: "-50%",
              }}
              animate={{
                opacity: hoveredItem ? 1 : 0,
                scale: hoveredItem ? 1 : 0.72,
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {hoveredItem && (
                <LensArtwork
                  theme={hoveredItem.previewTheme}
                  colorMode={true}
                  variant="lens"
                />
              )}
            </motion.div>
          )}

          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {siteContent.work.items.map((item) => {
              const isDimmed = hoveredItem !== null && hoveredItem.id !== item.id;
              const isProject = item.kind === "Project";
              const isExpanded = expandedId === item.id;

              const rowInner = (
                <div
                  className={`grid grid-cols-12 items-center gap-4 py-7 transition-opacity duration-200 lg:gap-5 ${
                    isDimmed ? "opacity-45" : "opacity-100"
                  }`}
                >
                  {/* Col 1: Index + Grayscale Thumbnail */}
                  <div className="col-span-2 flex items-center gap-3 lg:gap-4">
                    <span className="font-serif text-3xl italic text-ink-muted">
                      {item.index}
                    </span>
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-xl border border-border-subtle lg:h-14 lg:w-20">
                      <LensArtwork
                        theme={item.previewTheme}
                        colorMode={false}
                        variant="thumbnail"
                      />
                    </div>
                  </div>

                  {/* Col 2: Title + Role/Kind Badge */}
                  <div className="col-span-4 pr-2 lg:col-span-3">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                          isProject
                            ? "gradient-accent-bg text-white"
                            : "border border-border-strong bg-surface text-ink"
                        }`}
                      >
                        {item.kind}
                      </span>
                      {item.status && (
                        <span className="rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                          {item.status}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-2 lg:text-xl">
                      {item.title}
                    </h3>
                  </div>

                  {/* Col 3: Description */}
                  <p className="col-span-5 text-sm leading-relaxed text-ink-secondary lg:col-span-3">
                    {item.description}
                  </p>

                  {/* Col 4: Tags (hidden on md to keep spacing crisp, shown on lg) */}
                  <div className="hidden flex-wrap gap-1.5 lg:col-span-3 lg:flex">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="whitespace-nowrap rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Col 5: Year/Status + Arrow */}
                  <div className="col-span-1 flex items-center justify-end gap-2">
                    {item.year && (
                      <span className="font-serif text-lg italic text-ink-secondary">
                        {item.year}
                      </span>
                    )}
                    {isProject ? (
                      <ArrowUpRight
                        className="h-4 w-4 text-ink transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className={`h-4 w-4 text-ink transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              );

              if (isProject) {
                return (
                  <div key={item.id} className="group">
                    <Link
                      href={item.href}
                      onMouseEnter={() => setHoveredItem(item)}
                      className="block cursor-none"
                    >
                      {rowInner}
                    </Link>
                    {item.demoUrl && (
                      <div className="-mt-3 pb-5 pl-[18%]">
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-hover"
                        >
                          <span>Live demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  id={item.id === "world-modeling-robotics" ? "work-robotics" : "work-speech"}
                  onMouseEnter={() => setHoveredItem(item)}
                  className="group"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId((prev) => (prev === item.id ? null : item.id))
                    }
                    className="w-full cursor-none text-left"
                  >
                    {rowInner}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pb-6 pl-14 pr-6"
                      >
                        <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                              Role: {item.role}
                            </p>
                            {item.status && (
                              <span className="text-xs font-medium text-ink">
                                Status: {item.status}
                              </span>
                            )}
                          </div>
                          <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                            {item.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-2">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full gradient-accent-bg"
                                  aria-hidden="true"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Final GitHub Row */}
            <a
              href={siteContent.work.moreRow.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredItem(null)}
              className="group flex items-center justify-between py-7 transition-colors hover:bg-surface/50"
            >
              <div className="flex items-center gap-5">
                <span className="font-serif text-3xl italic text-ink-muted">04</span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    {siteContent.work.moreRow.title}
                  </h3>
                  <p className="text-sm text-ink-secondary">
                    {siteContent.work.moreRow.subtitle}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition-transform group-hover:translate-x-1">
                <span>{siteContent.work.moreRow.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* Mobile Tap-Friendly Cards (< md) */}
        <div className="mt-8 grid gap-4 md:hidden">
          {siteContent.work.items.map((item) => {
            const isProject = item.kind === "Project";
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-border-subtle bg-surface"
              >
                <div className="h-36 w-full overflow-hidden">
                  <LensArtwork
                    theme={item.previewTheme}
                    colorMode={true}
                    variant="card"
                  />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                          isProject
                            ? "gradient-accent-bg text-white"
                            : "border border-border-strong bg-canvas text-ink"
                        }`}
                      >
                        {item.kind}
                      </span>
                      {item.status && (
                        <span className="rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 text-[11px] text-ink-secondary">
                          {item.status}
                        </span>
                      )}
                    </div>
                    {item.year && (
                      <span className="font-serif text-base italic text-ink-secondary">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isProject ? (
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 rounded-full bg-pill-bg px-4 py-2 text-xs font-semibold text-pill-text"
                      >
                        <span>Read case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {item.demoUrl && (
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-4 py-2 text-xs font-semibold text-ink"
                        >
                          <span>Live demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <ul className="mt-4 space-y-1 border-t border-border-subtle pt-3 text-xs text-ink-secondary">
                      {item.details.map((detail) => (
                        <li key={detail}>• {detail}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}

          <a
            href={siteContent.work.moreRow.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-3xl border border-border-subtle bg-surface p-5"
          >
            <div>
              <p className="text-base font-semibold text-ink">
                {siteContent.work.moreRow.title}
              </p>
              <p className="text-xs text-ink-secondary">
                {siteContent.work.moreRow.subtitle}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-3.5 py-2 text-xs font-semibold text-ink">
              <span>{siteContent.work.moreRow.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
