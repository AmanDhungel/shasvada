/**
 * Structured data (JSON-LD). It makes who we are and what each page is about
 * machine-readable. It does not by itself improve rankings or guarantee that
 * an AI assistant quotes the page.
 */

import type { CaseStudy } from "./content/work";
import type { Faq, ServicePage } from "./content/services";
import type { Post } from "./content/posts";
import { servicePages } from "./content/services";
import { site } from "./site";

type Json = Record<string, unknown>;

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);
const ORG_ID = `${site.url}/#organization`;

export function organization(): Json {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    alternateName: "Shasvada",
    url: site.url,
    logo: abs("/apple-icon.png"),
    image: abs("/opengraph-image.png"),
    description: site.description,
    telephone: `+${site.whatsapp.number}`,
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Radhe Radhe",
      addressLocality: "Bhaktapur",
      addressRegion: "Bagmati Province",
      addressCountry: "NP",
    },
    geo: { "@type": "GeoCoordinates", latitude: 27.671, longitude: 85.4298 },
    areaServed: [
      { "@type": "Place", name: "Kathmandu Valley" },
      { "@type": "Country", name: "Nepal" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: servicePages.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: servicePages.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: abs(`/services/${s.slug}`) },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function website(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** A page written for one language or country. */
export function webPage(page: { path: string; title: string; description: string; code: string; updated: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${abs(page.path)}#webpage`,
    url: abs(page.path),
    name: page.title,
    description: page.description,
    inLanguage: page.code,
    dateModified: page.updated,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": ORG_ID },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function service(page: ServicePage): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: page.name,
    description: page.description,
    url: abs(`/services/${page.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: ["Kathmandu Valley", "Nepal", "Australia", "United States"],
  };
}

export function faqPage(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function article(post: Post): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: abs(`/blog/${post.slug}`),
    mainEntityOfPage: abs(`/blog/${post.slug}`),
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: "en",
    author: { "@id": ORG_ID, "@type": "Organization", name: site.name },
    publisher: { "@id": ORG_ID },
    image: abs("/opengraph-image.png"),
  };
}

export function caseStudy(cs: CaseStudy): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `Case study: ${cs.name}`,
    description: cs.desc,
    url: abs(`/work/${cs.slug}`),
    dateModified: cs.updated,
    ...(cs.year ? { dateCreated: cs.year.slice(0, 4) } : {}),
    creator: { "@id": ORG_ID },
    ...(cs.url ? { about: { "@type": "WebSite", name: cs.name, url: cs.url } } : {}),
  };
}

/** Renders one or more JSON-LD blocks. `<` is escaped so text can never close the script tag. */
export function ldJson(data: Json | Json[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
