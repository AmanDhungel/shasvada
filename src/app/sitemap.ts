import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** The site is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
}
