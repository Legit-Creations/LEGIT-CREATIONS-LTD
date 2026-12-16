import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/branding";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", SITE_URL).toString(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: new URL("/services", SITE_URL).toString(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: new URL("/terms", SITE_URL).toString(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: new URL("/privacy", SITE_URL).toString(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: new URL("/contact", SITE_URL).toString(),
      changeFrequency: "daily",
      priority: 0.6,
    },
    {
      url: new URL("/about", SITE_URL).toString(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...SERVICES.map(({ slug }) => ({
      url: new URL(`/services/${slug}`, SITE_URL).toString(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
