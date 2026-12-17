"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, FileText, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CertificationItem, siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

function CertificateThumbnail({
  cert,
  failed,
  onError,
}: {
  cert: CertificationItem;
  failed: boolean;
  onError: () => void;
}) {
  if (failed) {
    return (
      <div className="bg-editorial-dots flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border-strong bg-canvas p-4 text-center">
        <FileText className="h-6 w-6 text-ink-secondary" aria-hidden="true" />
        <span className="font-mono text-xs font-semibold text-ink">
          {siteContent.certificationsSection.placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-canvas">
      <Image
        src={cert.thumbImage}
        alt={`Certificate: ${cert.title}, ${cert.issuer}, ${siteContent.certificationsSection.platformTag}`}
        width={cert.thumbWidth}
        height={cert.thumbHeight}
        sizes="(max-width: 768px) 92vw, 520px"
        loading="lazy"
        onError={onError}
        className="h-full w-full object-cover object-center grayscale transition-all duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
      />
    </div>
  );
}

function CertificateFullImage({
  cert,
  failed,
  onError,
}: {
  cert: CertificationItem;
  failed: boolean;
  onError: () => void;
}) {
  if (failed) {
    return (
      <div className="bg-editorial-dots flex aspect-[16/11] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border-strong bg-surface p-6 text-center">
        <FileText className="h-7 w-7 text-ink-secondary" aria-hidden="true" />
        <span className="font-mono text-sm font-semibold text-ink">
          {siteContent.certificationsSection.placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-surface p-2 sm:p-3">
      <Image
        src={cert.image}
        alt={`Certificate: ${cert.title}, ${cert.issuer}, ${siteContent.certificationsSection.platformTag}`}
        width={cert.width}
        height={cert.height}
        sizes="(max-width: 768px) 92vw, 880px"
        priority
        onError={onError}
        className="h-auto max-h-[64vh] w-auto max-w-full rounded-xl object-contain"
      />
    </div>
  );
}

export function CertificationsSection() {
  const prefersReduced = useReducedMotion();
  const certs = siteContent.certifications;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerIndexRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const activeCert = activeIndex !== null ? certs[activeIndex] : null;

  const openLightbox = (idx: number) => {
    lastTriggerIndexRef.current = idx;
    setActiveIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const restoreIdx = lastTriggerIndexRef.current;
    if (restoreIdx !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[restoreIdx]?.focus();
      });
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + certs.length) % certs.length
    );
  }, [certs.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % certs.length));
  }, [certs.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const markFailed = (imagePath: string) => {
    setFailedImages((prev) => ({ ...prev, [imagePath]: true }));
  };

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
            {siteContent.certificationsSection.eyebrow}
          </p>
          <h2
            id="certificates-heading"
            className="text-section-title mt-3 font-semibold text-ink"
          >
            {siteContent.certificationsSection.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.certificationsSection.headingAccent}
            </span>
          </h2>
          <p className="mt-3 text-base text-ink-secondary sm:text-lg">
            {siteContent.certificationsSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {certs.map((cert, idx) => {
            const cardNumber = String(idx + 1).padStart(2, "0");

            return (
              <Reveal key={cert.title} delay={idx * 0.06}>
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`View certificate: ${cert.title}, issued by ${cert.issuer}`}
                  className="group flex h-full w-full flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-serif text-3xl italic text-ink-muted">
                        {cardNumber}
                      </span>
                      <span className="rounded-full border border-border-subtle bg-canvas px-3 py-1 text-[11px] font-medium text-ink-secondary">
                        {siteContent.certificationsSection.platformTag}
                      </span>
                    </div>

                    <CertificateThumbnail
                      cert={cert}
                      failed={Boolean(failedImages[cert.thumbImage])}
                      onError={() => markFailed(cert.thumbImage)}
                    />

                    {/* Issuer as italic serif text only — no external logos */}
                    <p className="mt-5 font-serif text-lg italic gradient-accent-text">
                      {cert.issuer}
                    </p>

                    <h3 className="mt-1 text-lg font-semibold leading-snug text-ink sm:text-xl">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                    <span className="text-xs font-medium text-ink-secondary">
                      Completed {cert.date}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors group-hover:bg-pill-bg group-hover:text-pill-text">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{siteContent.certificationsSection.viewButtonLabel}</span>
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal (Loads full-size image only when opened) */}
      <AnimatePresence>
        {activeCert && activeIndex !== null && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-lightbox-title"
              aria-describedby="cert-lightbox-meta"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border-strong bg-canvas p-4 shadow-2xl sm:p-6"
            >
              {/* Lightbox Header */}
              <div className="flex items-start justify-between gap-4 pb-4">
                <div>
                  <p
                    id="cert-lightbox-meta"
                    className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary"
                  >
                    <span className="font-serif text-base italic gradient-accent-text">
                      {activeCert.issuer}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCert.date}</span>
                    <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                      {siteContent.certificationsSection.platformTag}
                    </span>
                  </p>
                  <h3
                    id="cert-lightbox-title"
                    className="mt-1 text-lg font-semibold text-ink sm:text-xl"
                  >
                    {activeCert.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-colors hover:bg-surface-hover"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Full-size Certificate Image (only mounted while lightbox is open) */}
              <CertificateFullImage
                cert={activeCert}
                failed={Boolean(failedImages[activeCert.image])}
                onError={() => markFailed(activeCert.image)}
              />

              {/* Keyboard & Button Controls Footer */}
              <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-medium text-ink-secondary">
                  Course certificate {activeIndex + 1} of {certs.length} · Use{" "}
                  <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[11px]">
                    ←
                  </kbd>{" "}
                  <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[11px]">
                    →
                  </kbd>{" "}
                  and{" "}
                  <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[11px]">
                    Esc
                  </kbd>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous certificate"
                    className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-hover"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next certificate"
                    className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-hover"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
