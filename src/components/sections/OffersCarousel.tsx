"use client";

import React from "react";
import { Compass } from "lucide-react";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";
import { scrollToTarget } from "@/components/LenisProvider";
import {
  OffersCarousel as OffersCarouselPrimitive,
  type CarouselItem,
} from "@/components/ui/offers-carousel";

export function OffersCarousel() {
  const handleCollaborate = (prefillMessage?: string) => {
    if (prefillMessage) {
      window.dispatchEvent(
        new CustomEvent("portfolio:prefill-contact", {
          detail: { message: prefillMessage },
        })
      );
    }
    scrollToTarget("#contact");
  };

  const carouselItems: CarouselItem[] = siteContent.domains.items.map((domain) => ({
    id: domain.id,
    badge: domain.number,
    title: domain.title,
    subtitle: domain.subtitle,
    description: domain.description,
    tags: domain.tags,
    imageUrl: domain.imageUrl,
    ctaLabel: "Collaborate on this",
    onItemAction: () => handleCollaborate(domain.prefillMessage),
  }));

  return (
    <section
      id="work-areas"
      aria-labelledby="domains-heading"
      className="border-t border-white/10 bg-black py-12 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#ff6a1a]">
            {siteContent.domains.eyebrow}
          </p>
          <h2 id="domains-heading" className="text-section-title mt-3 font-semibold text-white">
            {siteContent.domains.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.domains.headingAccent}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <OffersCarouselPrimitive
            offerIcon={<Compass className="h-4 w-4" aria-hidden="true" />}
            offerEyebrow="Engineering Depth"
            offerTitle="4 Core AI Domains"
            offerSubtitle="From preprocessing 1.6M-row datasets and training hybrid deep networks to shipping Flask inference apps."
            ctaText="Let's collaborate"
            onCtaClick={() => handleCollaborate()}
            items={carouselItems}
          />
        </Reveal>
      </div>
    </section>
  );
}
