import type { MetadataRoute } from "next";
import { portfolio } from "@/data/portfolio";
import { siteUrl } from "@/data/site";

const pages = [
  "",
  "/about",
  "/projects",
  "/achievements",
  "/skills",
  "/education",
  "/activity",
  "/contact",
  "/games",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectPages = portfolio.projects
    .filter((project) => !project.slug.startsWith("your-")) // skip template placeholders
    .map((project) => `/projects/${project.slug}`);
  return [...pages, ...projectPages].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
