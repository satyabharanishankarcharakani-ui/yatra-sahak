import type { MetadataRoute } from "next";
import { INDIAN_TEMPLES } from "@/data/temples";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yatra-sahak.vercel.app";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${siteUrl}/explore`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/temple-lens`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/map`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/assistant`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
  ];

  const templeRoutes: MetadataRoute.Sitemap = INDIAN_TEMPLES.map((temple) => ({
    url: `${siteUrl}/temple/${temple.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...templeRoutes];
}
