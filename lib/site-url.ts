const FALLBACK_SITE_URL = "https://industry.jvaluedcf.com";

function addProtocol(value: string): string {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

/**
 * Returns a valid absolute site URL for metadata, robots.txt, sitemap.xml,
 * and structured data.
 *
 * Vercel can expose an environment variable as an empty string. Using the
 * nullish coalescing operator (??) would keep that empty value and make
 * `new URL("")` throw ERR_INVALID_URL during `next build`. This helper skips
 * empty/invalid values and always falls back to a valid URL.
 */
export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    FALLBACK_SITE_URL,
  ];

  for (const candidate of candidates) {
    const trimmed = candidate?.trim();
    if (!trimmed) continue;

    try {
      return new URL(addProtocol(trimmed)).origin;
    } catch {
      // Try the next candidate instead of failing the entire production build.
    }
  }

  return FALLBACK_SITE_URL;
}

export const siteUrl = getSiteUrl();
