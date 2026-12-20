"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { siteContent } from "@/data/content";
import { scrollToTarget } from "@/components/LenisProvider";
import ContactCards, { type ContributionDay } from "@/components/ui/contact-cards";
import { LinkedInIcon } from "@/components/SocialIcons";
import { fetchGitHubActivity } from "@/lib/github-cache";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [githubDays, setGithubDays] = useState<ContributionDay[] | undefined>(undefined);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    let cancelled = false;
    let started = false;

    const load = () => {
      if (started) return;
      started = true;
      void fetchGitHubActivity(siteContent.contributions.githubUsername).then((json) => {
        if (!cancelled && json && Array.isArray(json.contributions)) {
          setGithubDays(json.contributions);
        }
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      load();
      return () => {
        cancelled = true;
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  const handleBackToTop = () => {
    scrollToTarget(0);
  };

  return (
    <footer ref={footerRef} className="border-t border-white/10 bg-black pb-10 pt-12 sm:pb-12 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9896]">
              {siteContent.hero.availabilityNote}
            </p>
            <h2 className="text-footer-cta mt-3 font-semibold text-white">
              {siteContent.footer.closingLine}{" "}
              <span className="font-serif italic font-normal gradient-accent-text">
                {siteContent.footer.closingAccent}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#0a0a0c] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-[#ff6a1a]/60 md:self-auto"
          >
            <span>{siteContent.footer.backToTopLabel}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          {/* Brand wordmark & concise bio */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1 font-serif text-3xl italic text-white sm:text-4xl"
            >
              <span>{siteContent.brand.name}</span>
              <span className="text-[#ff6a1a]">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9a9896]">
              {siteContent.footer.bio}
            </p>
          </div>

          {/* Sitemap links (original 2-column grid) */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a9896]">
              Sitemap
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {siteContent.footer.onThisPage.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#c8c5c0] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive social icon row (no "Direct" label; Email icon links directly via mailto:) */}
          <div className="flex items-start md:col-span-3 md:items-end md:justify-end">
            <ContactCards
              align="end"
              leadingLinks={[
                {
                  label: "Email",
                  href: `mailto:${siteContent.contact.email}`,
                  icon: <Mail className="size-7" aria-hidden="true" />,
                  card: (
                    <div className="w-72">
                      <div className="h-14 bg-gradient-to-br from-[#ff6a1a] via-[#ff514d]/65 to-[#0a0a0c]" />
                      <div className="flex flex-col gap-1 px-4 pb-4 pt-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6a1a]">
                          Direct Email
                        </span>
                        <span className="truncate text-sm font-semibold text-white">
                          {siteContent.contact.email}
                        </span>
                        <span className="text-xs text-[#9a9896]">
                          Click the mail icon to open your email app.
                        </span>
                      </div>
                    </div>
                  ),
                },
              ]}
              github={{
                username: siteContent.contributions.githubUsername,
                url: siteContent.contact.github,
                days: githubDays,
                avatar: (
                  <Image
                    src="/profile.jpg"
                    alt={siteContent.brand.name}
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-full border border-white/15 object-cover object-top"
                  />
                ),
              }}
              links={[
                {
                  label: "LinkedIn",
                  href: siteContent.contact.linkedin,
                  icon: <LinkedInIcon className="size-7" />,
                  card: (
                    <div className="w-72">
                      <div className="h-16 bg-gradient-to-br from-[#0A66C2] via-[#0A66C2]/65 to-[#0a0a0c]" />
                      <div className="flex flex-col gap-1 px-4 pb-4 pt-2">
                        <div className="-mt-11 mb-1 w-fit">
                          <Image
                            src="/profile.jpg"
                            alt={siteContent.brand.name}
                            width={56}
                            height={56}
                            className="size-14 rounded-full object-cover object-top ring-4 ring-[#0a0a0c]"
                          />
                        </div>
                        <span className="text-sm font-semibold text-white">
                          {siteContent.brand.name}
                        </span>
                        <span className="text-xs text-[#9a9896]">
                          B.Tech AI &amp; ML · SRM Institute of Science and Technology
                        </span>
                        <span className="mt-1 font-mono text-[10px] text-[#ff6a1a]">
                          /in/shashank-gupta03
                        </span>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-[#9a9896] sm:flex-row sm:items-center">
          <p>{siteContent.footer.copyright}</p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
