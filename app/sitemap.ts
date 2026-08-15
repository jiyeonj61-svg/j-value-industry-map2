import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-08-15"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/methodology`,
      lastModified: new Date("2026-08-15"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...industries.map((industry) => ({
      url: `${siteUrl}/industries/${industry.slug}`,
      lastModified: new Date(industry.analysisDate ?? "2026-08-15"),
      changeFrequency: "monthly" as const,
      priority: industry.isCore ? 0.9 : 0.75,
    })),
  ];
}
