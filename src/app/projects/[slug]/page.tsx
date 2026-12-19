import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { siteContent } from "@/data/content";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { GitHubIcon } from "@/components/SocialIcons";
import { ToolLogo, getToolLogoId } from "@/components/ToolLogo";

export function generateStaticParams() {
  return siteContent.projects.items.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = siteContent.projects.items.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = siteContent.projects.items.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const problemSection = project.sections[0];
  const approachSections =
    project.sections.length > 2
      ? project.sections.slice(1, -1)
      : project.sections.slice(1);
  const outcomeSection =
    project.sections.length > 2
      ? project.sections[project.sections.length - 1]
      : undefined;

  return (
    <article className="min-h-screen bg-black bg-editorial-dots pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0a0c] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#9a9896] transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-wider text-[#9a9896] transition-colors hover:text-white"
          >
            All projects →
          </Link>
        </div>

        {/* Hero Split Layout */}
        <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Title, Summary, Tags, CTAs */}
          <div className="lg:col-span-7">
            <h1 className="text-hero font-semibold tracking-tight text-white">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9a9896] sm:text-lg">
              {project.description}
            </p>

            {/* Uppercase Tech Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-[#0a0a0c] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full gradient-accent-bg px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,106,26,0.28)] transition-transform hover:scale-[1.02]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-2 rounded-full gradient-accent-bg px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,106,26,0.28)] transition-transform hover:scale-[1.02]"
                >
                  <span>{project.kind} Overview</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0a0c] px-5 py-3 text-sm font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-[#121318] hover:text-white"
              >
                <MessageSquare className="h-4 w-4 text-[#9a9896]" aria-hidden="true" />
                <span>Discuss project</span>
              </Link>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0a0c] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#121318]"
                >
                  <span>Live demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Centered Project Logo / Artwork Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0c] shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-center bg-[#060608] p-7 sm:p-10">
                <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0c] shadow-[0_18px_50px_rgba(0,0,0,0.75)]">
                  <ProjectArtwork
                    theme={project.previewTheme}
                    colorMode={true}
                    variant="card"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 font-mono text-[11px]">
                <span className="truncate text-[#9a9896]">
                  {project.githubUrl
                    ? `github.com/${siteContent.contributions.githubUsername}`
                    : project.organization}
                </span>
                <span className="shrink-0 text-[#ff9357]">
                  {project.tags.length} Core Modules
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* 4-Column Horizontal Metadata Strip */}
        <section
          aria-label="Project metadata"
          className="mt-10 grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0c] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          <div className="px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9896]">
              Timeline
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {project.year}
            </p>
          </div>

          <div className="px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9896]">
              Scope
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {project.organization}
            </p>
          </div>

          <div className="px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9896]">
              Tech Stack
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {project.tags.length}{" "}
              {project.tags.length === 1 ? "Technology" : "Technologies"}
            </p>
          </div>

          <div className="px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9896]">
              Availability
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#ff9357]">
              {project.githubUrl ? "Public Repository" : (project.status ?? project.kind)}
            </p>
          </div>
        </section>

        {/* 2x2 Case Study Bento Grid */}
        <section aria-label="Case study breakdown" className="mt-6 grid gap-5 md:grid-cols-2">
          {/* 01 · PROBLEM */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#ff6a1a]/20 bg-[radial-gradient(circle_at_center,rgba(255,106,26,0.14)_0%,rgba(255,106,26,0.03)_70%,transparent_100%)] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Image
                  src="/logos/case-problem.png"
                  alt="Problem statement icon"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain opacity-95 drop-shadow-[0_2px_8px_rgba(255,180,50,0.2)]"
                />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff6a1a]">
                  01 · Problem
                </p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  Problem Statement
                </h2>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#c8c5c0]">
              {problemSection?.body ?? project.description}
            </p>
          </div>

          {/* 02 · APPROACH */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#ff3d7f]/20 bg-[radial-gradient(circle_at_center,rgba(255,61,127,0.14)_0%,rgba(255,61,127,0.03)_70%,transparent_100%)] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Image
                  src="/logos/case-engineering.png"
                  alt="Engineering and methodology icon"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain opacity-95 drop-shadow-[0_2px_8px_rgba(255,255,255,0.12)]"
                />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff3d7f]">
                  02 · Approach
                </p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  Engineering &amp; Methodology
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-[#c8c5c0]">
              {approachSections.length > 0 ? (
                approachSections.map((sec) => <p key={sec.step}>{sec.body}</p>)
              ) : (
                <p>{project.details[0]}</p>
              )}
            </div>
          </div>

          {/* 03 · STACK */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-4">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_70%,transparent_100%)] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <Image
                    src="/logos/case-tools.png"
                    alt="Tools and architecture icon"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain opacity-95 drop-shadow-[0_2px_8px_rgba(255,255,255,0.12)]"
                  />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9896]">
                    03 · Stack
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">
                    Tools &amp; Architecture
                  </h2>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#121318] px-3.5 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/20 hover:bg-[#171820]"
                  >
                    <ToolLogo
                      id={getToolLogoId(tag)}
                      className="h-4 w-4 shrink-0"
                    />
                    <span>{tag}</span>
                    <span className="ml-0.5 font-mono text-[10px] text-[#9a9896]">
                      0{idx + 1}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {project.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#9a9896]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white sm:text-sm">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 04 · OUTCOMES */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-4">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/20 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.14)_0%,rgba(16,185,129,0.03)_70%,transparent_100%)] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <Image
                    src="/logos/case-deliverables.png"
                    alt="Deliverables and results icon"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain opacity-95 drop-shadow-[0_2px_8px_rgba(255,255,255,0.12)]"
                  />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                    04 · Outcomes
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">
                    Deliverables &amp; Results
                  </h2>
                </div>
              </div>

              <div className="mt-6 border-l-2 border-[#ff6a1a]/60 pl-4 text-sm leading-relaxed text-[#c8c5c0]">
                {outcomeSection ? (
                  <p>{outcomeSection.body}</p>
                ) : (
                  <ul className="space-y-2">
                    {project.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {project.githubUrl && (
              <div className="mt-6 border-t border-white/10 pt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#9a9896] transition-colors hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-white/80" />
                  <span className="truncate">{project.githubUrl}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#ff6a1a]" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </section>
      </div>
    </article>
  );
}
