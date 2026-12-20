import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/data/personal";

export default function sitemap(): MetadataRoute.Sitemap {
  const modifiedAt = new Date();
  return [
    { url: siteUrl, lastModified: modifiedAt, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: modifiedAt,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
