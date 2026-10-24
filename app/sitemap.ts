import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/data";
import { NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    ...NAV.map((n) => n.href),
    ...SERVICES.map((s) => `/${s.slug}`),
  ];
  return paths.map((p) => ({
    url: `${SITE.url}${p === "/" ? "" : p}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
