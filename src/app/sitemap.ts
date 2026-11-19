import type { MetadataRoute } from "next";
import { caseStudySlugs } from "@/content/case-studies";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

type PageEntry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

/** English routes — `/ar/...` is generated for every one of them. */
const pages: PageEntry[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/work", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "yearly", priority: 0.8 },
  { path: "/about", changeFrequency: "yearly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.9 },
  ...caseStudySlugs.map((slug) => ({
    path: `/work/${slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    for (const locale of ["en", "ar"] as const) {
      routes.push({
        url: absoluteUrl(locale, page.path),
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: languageAlternates(page.path),
        },
      });
    }
  }

  return routes;
}