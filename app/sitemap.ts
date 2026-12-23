import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Every page Google should index, with the day its content last changed. Add new pages here. */
const pages = [
  ["/", "2026-12-23"],
  ["/services", "2026-12-23"],
  ["/results", "2026-12-23"],
  ["/about", "2026-12-23"],
  ["/contact", "2026-12-23"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: `${siteUrl}${path}`, lastModified }));
}
