import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: "2026-12-15",
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl(SITE_PROFILE.portrait)],
    },
    {
      url: absoluteUrl("/projects"),
      lastModified: "2026-12-15",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/certificates"),
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: project.updatedAt,
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.8,
    images: project.image ? [absoluteUrl(project.image.src)] : undefined,
  }));

  return [...staticRoutes, ...projectRoutes];
}
