/** Content for the home page (The Eternal Form design). */

import { caseStudies, getCaseStudy, type CaseStudy } from "./content/work";
import type { ServiceSlug } from "./content/services";

export type Service = { num: string; title: string; desc: string; img: string; slug: ServiceSlug };

export const services: Service[] = [
  {
    num: "01",
    slug: "ai-automation",
    title: "AI & intelligent automation",
    desc: "Chatbots, business automation and AI tools, plus hands-on AI training for your team.",
    img: "/eternal/front.webp",
  },
  {
    num: "02",
    slug: "web-development",
    title: "Web & digital experiences",
    desc: "Fast, mobile-first websites and web apps, with AI assistants and smart search built in.",
    img: "/eternal/turn-46.webp",
  },
  {
    num: "03",
    slug: "app-development",
    title: "Software & applications",
    desc: "Android and iOS apps, booking systems, dashboards and custom software.",
    img: "/eternal/side.webp",
  },
  {
    num: "04",
    slug: "branding-ui-ux",
    title: "Creative & brand identity",
    desc: "Logos, brand guides and UI/UX design for interfaces people enjoy using.",
    img: "/eternal/plan-view.webp",
  },
  {
    num: "05",
    slug: "seo-social-media",
    title: "Digital growth",
    desc: "SEO, Google Maps and Business Profile, social media content and tracked ads on Facebook, Instagram, TikTok and Google.",
    img: "/eternal/opened.webp",
  },
  {
    num: "06",
    slug: "hosting-support",
    title: "Infrastructure & support",
    desc: "AWS hosting, backups, security, SSL, monitoring and support after launch.",
    img: "/eternal/crown-detail.webp",
  },
];

export type Step = { num: string; title: string; desc: string; short: string };

export const steps: Step[] = [
  {
    num: "01",
    title: "Discover",
    desc: "A free 30-minute call about your business, your customers and what you need.",
    short: "A free 30-minute call about your business and what you need.",
  },
  {
    num: "02",
    title: "Design",
    desc: "You see the plan, the screens, the timeline and the price before building starts.",
    short: "The plan, screens, timeline and price before building starts.",
  },
  {
    num: "03",
    title: "Build",
    desc: "We build it and keep you in the loop, talking directly with the people doing the work.",
    short: "Built with you in the loop, working with the people doing it.",
  },
  {
    num: "04",
    title: "Launch and grow",
    desc: "We go live, host it, and keep improving it with SEO, content and support.",
    short: "Live, hosted and improving with SEO, content and support.",
  },
];

export type Work = CaseStudy;

/** Case studies shown on the home page, newest first. */
const FEATURED = ["trekavdnepal", "whats-happening-australia", "maa-kali-hardware", "didveri", "skippy-education"];
export const work: Work[] = FEATURED.map((slug) => getCaseStudy(slug)!);

/** Every other case study, listed under the featured ones. */
export const moreClients = caseStudies.filter((c) => !FEATURED.includes(c.slug));

/** Contact form choices; keys match SERVICE_KEYS in lib/validation.ts. */
export const formServices: { key: string; label: string }[] = [
  { key: "ai", label: "AI & automation" },
  { key: "website", label: "Website or web app" },
  { key: "app", label: "Mobile app or software" },
  { key: "branding", label: "Branding & UI/UX" },
  { key: "growth", label: "SEO & social media" },
  { key: "hosting", label: "Hosting & support" },
];

export const sectionIds = {
  top: "top",
  about: "about",
  services: "services",
  work: "work",
  impact: "impact",
  studio: "studio",
  process: "process",
  contact: "contact",
  book: "book",
} as const;
