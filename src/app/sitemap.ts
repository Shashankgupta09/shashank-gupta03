import type { MetadataRoute } from "next";
import { siteContent } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.seo.url;
  const lastModified = "2026-12-16";

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/work/twitter-sentiment-analysis`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
