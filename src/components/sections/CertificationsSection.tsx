"use client";

import React, { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight, Award, X } from "lucide-react";
import { siteContent, CertificationItem } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { DeferredViewport } from "@/components/DeferredViewport";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const HalftoneWaveBg = dynamic(
  () => import("@/components/HalftoneWaveBg").then((m) => m.HalftoneWaveBg),
  { ssr: false },
);

export function CertificationsSection() {
  const prefersReduced = usePrefersReducedMotion();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden border-t border-white/10 bg-black py-20 sm:py-24"
    >
      {/* Full-bleed monochrome halftone dot-wave background matching About section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <DeferredViewport className="pointer-events-none absolute inset-0">
          <HalftoneWaveBg />
        </DeferredViewport>
        {/* Seamless top & bottom fades into surrounding sections */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-black/65 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/70 to-transparent" />
        {/* Soft scrim behind heading so text stays crisp over pulsing dots */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_42%_at_30%_16%,rgba(0,0,0,0.58)_0%,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
                {siteContent.certifications.eyebrow}
              </p>
              <h2 id="certifications-heading" className="text-section-title mt-3 font-semibold text-white">
                {siteContent.certifications.heading}{" "}
                <span className="font-serif italic font-normal gradient-accent-text">
                  {siteContent.certifications.headingAccent}
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9a9896]">
                {siteContent.certifications.subtitle}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#0a0a0c]/92 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9a9896] backdrop-blur-md sm:self-auto">
              <Award className="h-3.5 w-3.5 text-[#ff6a1a]" aria-hidden="true" />
              <span>01 — 0{siteContent.certifications.items.length} Verified</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {siteContent.certifications.items.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0c]/92 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25"
            >
              <div className="relative h-32 w-full overflow-hidden border-b border-white/10 bg-[#0b0c10]">
                <Image
                  src={cert.thumbImage}
                  alt={cert.title}
                  width={360}
                  height={240}
                  quality={65}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 220px"
                  className="h-full w-full object-cover object-top opacity-90 transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-[#121318] px-2.5 py-0.5 font-mono text-[10px] text-[#ff6a1a]">
                      {cert.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#9a9896]">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                </div>

                <p className="mt-3 font-mono text-[11px] text-[#9a9896]">
                  {cert.issuer}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md ${prefersReduced ? "" : "animate-panel-enter"}`}
          style={{ "--panel-y": "0px" } as React.CSSProperties}
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0a0a0c] p-4 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#ff6a1a]">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
                <h4 className="mt-1 text-base font-semibold text-white sm:text-lg">
                  {selectedCert.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121318] text-white hover:border-white/30"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                width={1400}
                height={1082}
                className="h-auto max-h-[72vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
