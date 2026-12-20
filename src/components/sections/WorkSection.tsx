"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { siteContent, WorkItem } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export function WorkSection() {
  const prefersReduced = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ targetX: -400, targetY: -400, curX: -400, curY: -400, raf: 0, last: 0 });
  const [hoveredItem, setHoveredItem] = useState<WorkItem | null>(null);

  useEffect(() => {
    const state = posRef.current;
    return () => {
      if (state.raf) cancelAnimationFrame(state.raf);
    };
  }, []);

  const stepLens = (now: number) => {
    const s = posRef.current;
    s.raf = 0;
    const dt = s.last ? Math.min(32, now - s.last) : 16;
    s.last = now;
    const alpha = 1 - Math.exp(-0.02 * dt);
    s.curX += (s.targetX - s.curX) * alpha;
    s.curY += (s.targetY - s.curY) * alpha;
    if (lensRef.current) {
      lensRef.current.style.transform = `translate3d(${s.curX.toFixed(2)}px, ${s.curY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    }
    if (Math.abs(s.targetX - s.curX) > 0.3 || Math.abs(s.targetY - s.curY) > 0.3) {
      s.raf = requestAnimationFrame(stepLens);
    } else {
      s.curX = s.targetX;
      s.curY = s.targetY;
      s.last = 0;
      if (lensRef.current) {
        lensRef.current.style.transform = `translate3d(${s.curX}px, ${s.curY}px, 0) translate(-50%, -50%)`;
      }
    }
  };

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const s = posRef.current;
    s.targetX = e.clientX - rect.left;
    s.targetY = e.clientY - rect.top;
    if (!s.raf) s.raf = requestAnimationFrame(stepLens);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-black py-12 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
                {siteContent.projects.eyebrow}
              </p>
              <h2 id="projects-heading" className="text-section-title mt-3 font-semibold text-white">
                {siteContent.projects.heading}{" "}
                <span className="font-serif italic font-normal gradient-accent-text">
                  {siteContent.projects.headingAccent}
                </span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#0a0a0c] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white/85 transition-colors hover:border-white/25 hover:text-white sm:self-auto"
            >
              <span>{siteContent.projects.archiveCta}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Desktop Monochrome Editorial Rows + Cursor-Following Circular Color Preview */}
        <div
          ref={containerRef}
          data-cursor-lens="true"
          onMouseMove={handleContainerMouseMove}
          onMouseLeave={() => setHoveredItem(null)}
          className="relative mt-12 hidden md:block"
        >
          {!prefersReduced && (
            <div
              ref={lensRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-30 h-[216px] w-[216px]"
              style={{
                transform: "translate3d(-400px, -400px, 0) translate(-50%, -50%)",
              }}
            >
              <div
                className="h-full w-full overflow-hidden rounded-full border-2 border-white/75 bg-[#0a0a0c] shadow-[0_24px_70px_rgba(0,0,0,0.88)] transition-[opacity,transform] duration-200 ease-out"
                style={{
                  opacity: hoveredItem ? 1 : 0,
                  transform: hoveredItem ? "scale(1)" : "scale(0.72)",
                }}
              >
                {hoveredItem && (
                  <ProjectArtwork
                    theme={hoveredItem.previewTheme}
                    colorMode={true}
                    variant="hover"
                  />
                )}
              </div>
            </div>
          )}

          <div className="divide-y divide-white/10 border-y border-white/10">
            {siteContent.projects.items.map((item) => {
              const isDimmed = hoveredItem !== null && hoveredItem.id !== item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredItem(item)}
                  className={`group grid grid-cols-12 items-center gap-5 py-7 transition-opacity duration-200 ${
                    isDimmed ? "opacity-35" : "opacity-100"
                  }`}
                >
                  {/* Index + Circular Full-Color Thumbnail */}
                  <div className="col-span-2 flex items-center gap-3.5">
                    <span className="font-mono text-xs text-[#9a9896]">
                      {item.index}
                    </span>
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/15">
                      <ProjectArtwork
                        theme={item.previewTheme}
                        colorMode={true}
                        variant="thumbnail"
                      />
                    </div>
                  </div>

                  {/* Title + Organization/Year */}
                  <div className="col-span-4 pr-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9a9896]">
                      {item.organization} · {item.year}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1.5">
                      {item.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="col-span-3 text-sm leading-relaxed text-[#9a9896]">
                    {item.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="col-span-2 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#0a0a0c] px-2.5 py-0.5 font-mono text-[10px] text-[#9a9896]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Case-Study Link Indicator */}
                  <div className="col-span-1 flex items-center justify-end">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0c] text-white/80 transition-all duration-200 group-hover:border-[#ff6a1a]/60 group-hover:bg-[#121318] group-hover:text-white">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Cards (< md) */}
        <div className="mt-8 grid gap-4 md:hidden">
          {siteContent.projects.items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0c]"
            >
              <div className="h-36 w-full overflow-hidden border-b border-white/10">
                <ProjectArtwork theme={item.previewTheme} colorMode={true} variant="card" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9a9896]">
                  <span>{item.organization}</span>
                  <span>{item.year}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9a9896]">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#121318] px-2.5 py-0.5 font-mono text-[10px] text-[#9a9896]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#ff6a1a]">
                  <span>Read case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
