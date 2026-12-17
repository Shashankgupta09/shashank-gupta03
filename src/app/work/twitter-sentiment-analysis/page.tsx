import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Monitor } from "lucide-react";
import { siteContent } from "@/data/content";

export const metadata: Metadata = {
  title: siteContent.caseStudy.title,
  description: siteContent.caseStudy.subtitle,
};

export default function TwitterSentimentCaseStudyPage() {
  const { caseStudy } = siteContent;

  return (
    <article className="py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-border-strong hover:bg-surface-hover"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Work</span>
        </Link>

        <header className="mt-8 border-b border-border-subtle pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full gradient-accent-bg px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              {caseStudy.kind}
            </span>
            <span className="font-serif text-xl italic text-ink-secondary">
              {caseStudy.year}
            </span>
          </div>

          <h1 className="text-hero mt-5 font-semibold text-ink">
            {caseStudy.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {caseStudy.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {caseStudy.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={caseStudy.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-pill-bg px-5 py-3 text-sm font-semibold text-pill-text transition-transform hover:scale-[1.02]"
            >
              <span>View repository on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {caseStudy.demoUrl && (
              <a
                href={caseStudy.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-hover"
              >
                <span>Live demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Dashboard Screenshot Placeholder */}
        <section aria-label="Dashboard preview" className="my-10">
          <div className="gradient-accent-border overflow-hidden rounded-3xl bg-surface p-4 sm:p-6">
            <div className="bg-editorial-dots flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-canvas/80 p-6 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface">
                <Monitor className="h-5 w-5 text-ink-secondary" aria-hidden="true" />
              </span>
              <p className="mt-4 font-mono text-sm font-semibold text-ink">
                {caseStudy.screenshotPlaceholder}
              </p>
              <p className="mt-1.5 max-w-md text-xs text-ink-secondary">
                Flask dashboard for real-time prediction, batch CSV upload, and
                retraining. Add a Next/Image screenshot inside public/ when ready.
              </p>
            </div>
          </div>
        </section>

        {/* Case Study Sections: Problem -> Data -> Approach -> Results -> Deployment */}
        <div className="space-y-6">
          {caseStudy.sections.map((section) => (
            <section
              key={section.step}
              className="rounded-3xl border border-border-subtle bg-surface p-6 sm:p-8"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-3xl italic gradient-accent-text">
                  {section.step}
                </span>
                <h2 className="text-xl font-semibold text-ink sm:text-2xl">
                  {section.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
