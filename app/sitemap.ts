import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl;

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-08-12"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/methodology`,
      lastModified: new Date("2026-08-12"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...industries.map((industry) => ({
      url: `${baseUrl}/industries/${industry.slug}`,
      lastModified: new Date(industry.updatedAt),
      changeFrequency: "monthly" as const,
      priority: industry.featured ? 0.9 : 0.8,
    })),
  ];
}
