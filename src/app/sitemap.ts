import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl().origin;
  const lastModified = new Date("2026-12-01");

  const homeEntries: MetadataRoute.Sitemap = locales.map((lang) => ({
    url: `${origin}/${lang}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: {
        en: `${origin}/en`,
        id: `${origin}/id`,
      },
    },
  }));

  const projectEntries: MetadataRoute.Sitemap = locales.flatMap((lang) =>
    projects.map((project) => ({
      url: `${origin}/${lang}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${origin}/en/projects/${project.slug}`,
          id: `${origin}/id/projects/${project.slug}`,
        },
      },
    })),
  );

  return [...homeEntries, ...projectEntries];
}
