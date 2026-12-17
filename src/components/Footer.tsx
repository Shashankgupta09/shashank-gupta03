"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/content";
import { MagneticWrap } from "@/components/MotionPrimitives";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-canvas pt-16 pb-10 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-ink-secondary">
              {siteContent.hero.availabilityNote}
            </p>
            <h2 className="text-footer-cta font-semibold text-ink">
              {siteContent.footer.closingLine}{" "}
              <span className="font-serif italic font-normal gradient-accent-text">
                {siteContent.footer.closingAccent}
              </span>
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
            {/* On this page column */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-secondary">
                On this page
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {siteContent.footer.onThisPage.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-medium text-ink-secondary transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials column */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-secondary">
                Connect
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <MagneticWrap>
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    <span>Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </MagneticWrap>
                <MagneticWrap>
                  <a
                    href={siteContent.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </MagneticWrap>
                <MagneticWrap>
                  <a
                    href={siteContent.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </MagneticWrap>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom metadata bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-secondary">
            <p>{siteContent.footer.copyright}</p>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <p>Last updated: {siteContent.footer.lastUpdated}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-border-strong hover:bg-surface-hover"
          >
            <span>{siteContent.footer.backToTopLabel}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
