import React from "react";
import Image from "next/image";

export type OrgLogoType =
  | "kvon"
  | "srm"
  | "glasgow"
  | "google"
  | "ibm"
  | "school"
  | "apna-ghar";

const LOGO_ASSETS: Record<
  Exclude<OrgLogoType, "school" | "apna-ghar">,
  { src: string; alt: string }
> = {
  srm: {
    src: "/logos/srm.png",
    alt: "SRM Institute of Science and Technology logo",
  },
  google: {
    src: "/logos/google-cloud.png",
    alt: "Google Cloud logo",
  },
  ibm: {
    src: "/logos/ibm.png",
    alt: "IBM logo",
  },
  glasgow: {
    src: "/logos/glasgow.png",
    alt: "University of Glasgow crest",
  },
  kvon: {
    src: "/logos/kvon-tech.png",
    alt: "Kvon Tech logo",
  },
};

export function OrgLogo({
  type,
  className = "h-11 w-11",
}: {
  type: OrgLogoType;
  className?: string;
}) {
  if (type === "apna-ghar") {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-emerald-500/30 bg-[#0b1712]/90 p-1.5 backdrop-blur-sm ${className}`}
      >
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-label="Apna Ghar Ashram emblem">
          <circle cx="20" cy="20" r="16" fill="#102b20" stroke="#34d399" strokeWidth="1.5" />
          <path
            d="M12 21l8-7 8 7v9a1 1 0 0 1-1 1H13a1 1 0 0 1-1-1v-9z"
            fill="#10b981"
            fillOpacity="0.25"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="23" r="2.2" fill="#fbbf24" />
        </svg>
      </div>
    );
  }

  if (type === "school") {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-white/10 bg-[#0d0e14]/90 p-1.5 backdrop-blur-sm ${className}`}
      >
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-label="Ashish Memorial School crest">
          <path
            d="M8.5 7h23v12.5c0 6.8-4.8 11.4-11.5 14-6.7-2.6-11.5-7.2-11.5-14V7z"
            fill="#103b2c"
            stroke="#34d399"
            strokeWidth="1.5"
          />
          <path d="M20 11.5l9 4-9 4-9-4 9-4z" fill="#fbbf24" />
          <text
            x="20"
            y="28"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="8.5"
            letterSpacing="0.5"
            fill="#ffffff"
          >
            AM
          </text>
        </svg>
      </div>
    );
  }

  const asset = LOGO_ASSETS[type];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0d0e14]/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm ${className}`}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        width={48}
        height={48}
        sizes="44px"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
