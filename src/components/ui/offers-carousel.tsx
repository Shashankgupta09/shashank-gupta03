"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Gift, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

// TypeScript interface for each item in the carousel
export interface CarouselItem {
  id: number | string;
  imageUrl?: string;
  visual?: React.ReactNode;
  badge?: string;
  title: string;
  subtitle: string;
  description?: string;
  tags?: string[];
  ctaLabel?: string;
  onItemAction?: () => void;
  rating?: number;
  price?: number;
  originalPrice?: number;
  discountPercentage?: number;
}

// Props for the main OffersCarousel component
export interface OffersCarouselProps {
  offerIcon?: React.ReactNode;
  offerEyebrow?: string;
  offerTitle: string;
  offerSubtitle: string;
  ctaText: string;
  onCtaClick: () => void;
  items: CarouselItem[];
  className?: string;
}

// Sub-component for individual item cards in the carousel
const ItemCard = ({
  item,
  prefersReduced,
}: {
  item: CarouselItem;
  prefersReduced: boolean;
}) => (
  <article
    className={cn(
      "group w-72 flex-shrink-0 sm:w-[300px]",
      !prefersReduced &&
        "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5",
    )}
  >
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] text-white shadow-[0_14px_40px_rgba(0,0,0,0.6)] transition-colors duration-300 group-hover:border-white/20">
      {/* Subtle top hairline gradient shimmer */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#ff6a1a]/65 to-transparent"
      />

      <div className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-[#0a0a0c]">
        {item.visual ? (
          <div className="relative h-full w-full p-4">
            <div className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-35" />
            <div className="relative z-10 h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
              {item.visual}
            </div>
          </div>
        ) : item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            quality={65}
            sizes="(max-width: 640px) 288px, 300px"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}

        {item.badge && (
          <span className="absolute left-3 top-3 z-20 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#ff6a1a] backdrop-blur-sm">
            {item.badge}
          </span>
        )}

        {item.discountPercentage !== undefined && (
          <div className="absolute bottom-2 right-2 rounded-md gradient-accent-bg px-2 py-1 text-xs font-semibold text-white">
            {item.discountPercentage}% OFF
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#9a9896]">
              {item.subtitle}
            </p>
            <h3 className="mt-1 text-base font-semibold leading-snug text-white">
              {item.title}
            </h3>
          </div>

          {typeof item.rating === "number" && (
            <div className="ml-2 flex flex-shrink-0 items-center gap-1 rounded-full border border-white/10 bg-[#121318] px-2 py-0.5 text-xs font-semibold text-[#ff6a1a]">
              <Star className="h-3 w-3" />
              <span>{item.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {item.description && (
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#9a9896]">
            {item.description}
          </p>
        )}

        {item.tags && item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-[#121318] px-2.5 py-0.5 font-mono text-[10px] text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {typeof item.price === "number" && (
          <div className="mt-3 flex items-end gap-2">
            <p className="text-lg font-bold text-white">
              ₹{item.price.toLocaleString("en-IN")}
            </p>
            {typeof item.originalPrice === "number" && (
              <p className="text-sm text-[#9a9896] line-through">
                ₹{item.originalPrice.toLocaleString("en-IN")}
              </p>
            )}
          </div>
        )}

        {item.onItemAction && (
          <button
            type="button"
            onClick={item.onItemAction}
            className="mt-5 inline-flex w-full items-center justify-between rounded-full border border-white/10 bg-[#121318] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#ff6a1a]/60 hover:bg-[#171820]"
          >
            <span>{item.ctaLabel ?? "Collaborate on this"}</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#ff6a1a] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </div>
  </article>
);

// Main OffersCarousel component
export const OffersCarousel = React.forwardRef<HTMLDivElement, OffersCarouselProps>(
  (
    {
      offerIcon,
      offerEyebrow = "Focus & Collaboration",
      offerTitle,
      offerSubtitle,
      ctaText,
      onCtaClick,
      items,
      className,
    },
    ref
  ) => {
    const carouselRef = React.useRef<HTMLDivElement>(null);
    const prefersReduced = usePrefersReducedMotion();
    const [isAtStart, setIsAtStart] = React.useState(true);
    const [isAtEnd, setIsAtEnd] = React.useState(false);

    const scroll = (direction: "left" | "right") => {
      if (!carouselRef.current) return;
      const scrollAmount = carouselRef.current.clientWidth * 0.78;
      const newScrollLeft =
        carouselRef.current.scrollLeft +
        (direction === "right" ? scrollAmount : -scrollAmount);
      carouselRef.current.scrollTo({
        left: newScrollLeft,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    };

    const checkScrollPosition = React.useCallback(() => {
      if (!carouselRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setIsAtStart(scrollLeft < 10);
      setIsAtEnd(scrollWidth - scrollLeft - clientWidth < 10);
    }, []);

    React.useEffect(() => {
      const currentCarousel = carouselRef.current;
      if (!currentCarousel) return;

      currentCarousel.addEventListener("scroll", checkScrollPosition, {
        passive: true,
      });
      window.addEventListener("resize", checkScrollPosition);
      const rafId = requestAnimationFrame(checkScrollPosition);

      return () => {
        cancelAnimationFrame(rafId);
        currentCarousel.removeEventListener("scroll", checkScrollPosition);
        window.removeEventListener("resize", checkScrollPosition);
      };
    }, [checkScrollPosition, items]);

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-6xl rounded-3xl border border-white/10 bg-[#0a0a0c] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.75)] md:p-7",
          className
        )}
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left: Domain Spotlight Panel */}
          <div className="flex flex-col items-start text-left lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121318] text-[#ff6a1a]">
                {offerIcon || <Gift className="h-4 w-4" aria-hidden="true" />}
              </span>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6a1a]">
                {offerEyebrow}
              </p>
            </div>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              {offerTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9a9896]">
              {offerSubtitle}
            </p>
            <Button
              variant="outline"
              className="mt-6 w-full max-w-xs lg:w-auto"
              onClick={onCtaClick}
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#ff6a1a]" aria-hidden="true" />
            </Button>
          </div>

          {/* Right: Horizontal Scrollable Cards */}
          <div className="relative lg:col-span-9">
            <div
              ref={carouselRef}
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              className="scrollbar-hide overflow-x-auto overflow-y-hidden"
            >
              <div className="flex gap-4 px-1 py-2">
                {items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    prefersReduced={prefersReduced}
                  />
                ))}
              </div>
            </div>

            {/* Floating Circular Navigation Buttons */}
            {!isAtStart && (
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 z-10 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-white/20 bg-black/90 shadow-lg backdrop-blur-md md:flex"
                onClick={() => scroll("left")}
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </Button>
            )}
            {!isAtEnd && (
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 translate-x-1/2 rounded-full border-white/20 bg-black/90 shadow-lg backdrop-blur-md md:flex"
                onClick={() => scroll("right")}
                aria-label="Scroll right"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }
);
OffersCarousel.displayName = "OffersCarousel";
