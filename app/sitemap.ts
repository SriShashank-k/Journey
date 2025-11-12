import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/projects", "/writing", "/travel", "/contact"].map((path) => ({
    url: `${SITE.baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const projectPages = getProjects().map((p) => ({
    url: `${SITE.baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6
  }));

  return [...staticPages, ...projectPages];
}
