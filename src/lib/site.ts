import { portfolio } from "~/portfolio.config";

/**
 * Canonical origin, in one place. metadataBase, the sitemap and robots.txt all
 * read from here. Edit `portfolio.config.ts`, not this file.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL: string =
  process.env.NEXT_PUBLIC_SITE_URL ||
  portfolio.url ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");
