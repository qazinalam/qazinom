import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = PROFILE.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-07T00:00:00Z");

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: project.verificationStatus === "Verified" ? 0.85 : 0.65,
  }));

  return [...staticEntries, ...projectEntries];
}
