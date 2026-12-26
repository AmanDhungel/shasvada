import type { MetadataRoute } from "next";
import { australia } from "@/lib/content/australia";
import { SERVICES_UPDATED, SITE_UPDATED } from "@/lib/content/dates";
import { landingPages } from "@/lib/content/landing";
import { posts } from "@/lib/content/posts";
import { privacy } from "@/lib/content/privacy";
import { servicePages } from "@/lib/content/services";
import { caseStudies } from "@/lib/content/work";
import { site } from "@/lib/site";

/** Every public page, each with the date its content last changed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const newestPost = posts.reduce((d, p) => (p.updated > d ? p.updated : d), "");
  return [
    { url: site.url, lastModified: SITE_UPDATED },
    { url: url("/services"), lastModified: SERVICES_UPDATED },
    ...servicePages.map((s) => ({ url: url(`/services/${s.slug}`), lastModified: s.updated })),
    { url: url(australia.path), lastModified: australia.updated },
    ...landingPages.map((p) => ({ url: url(p.path), lastModified: p.updated })),
    { url: url("/work"), lastModified: SITE_UPDATED },
    ...caseStudies.map((c) => ({ url: url(`/work/${c.slug}`), lastModified: c.updated })),
    { url: url("/blog"), lastModified: newestPost || SITE_UPDATED },
    ...posts.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: p.updated })),
    { url: url(privacy.path), lastModified: privacy.updated },
  ];
}
