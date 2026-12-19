import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/content";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export const metadata: Metadata = {
  title: "Projects & Research",
  description:
    "Archive of machine learning applications and AI research papers by Shashank Gupta.",
};

export default function ProjectsArchivePage() {
  return (
    <div className="min-h-screen bg-black pb-24 pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0a0c] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#9a9896] transition-colors hover:border-white/20 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back home</span>
        </Link>

        <header className="mt-8 border-b border-white/10 pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff6a1a]">
            Archive // Projects & Research
          </p>
          <h1 className="text-section-title mt-3 font-semibold text-white">
            All selected work{" "}
            <span className="font-serif font-normal italic gradient-accent-text">
              &amp; papers.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#9a9896]">
            End-to-end machine learning builds, benchmark studies, and peer-reviewed or submitted AI research.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.projects.items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0c] transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <div className="h-44 w-full overflow-hidden border-b border-white/10">
                <ProjectArtwork theme={item.previewTheme} colorMode={true} variant="card" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#ff6a1a]">
                    {item.kind} · {item.organization}
                  </span>
                  <span className="font-mono text-xs text-[#9a9896]">{item.year}</span>
                </div>

                <h2 className="mt-3 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#ff6a1a]">
                  {item.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9a9896]">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#121318] px-2.5 py-1 font-mono text-[10px] text-[#9a9896]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-white">
                  <span>Read case study</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
