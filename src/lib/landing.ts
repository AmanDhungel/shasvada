/** Content for the one-page site (The Eternal Form design). */

export type Service = { num: string; title: string; desc: string; img: string };

export const services: Service[] = [
  {
    num: "01",
    title: "AI & intelligent automation",
    desc: "Chatbots, business automation and AI tools, plus hands-on AI training for your team.",
    img: "/eternal/front.webp",
  },
  {
    num: "02",
    title: "Web & digital experiences",
    desc: "Fast, mobile-first websites and web apps, with AI assistants and smart search built in.",
    img: "/eternal/turn-46.webp",
  },
  {
    num: "03",
    title: "Software & applications",
    desc: "Android and iOS apps, booking systems, dashboards and custom software.",
    img: "/eternal/side.webp",
  },
  {
    num: "04",
    title: "Creative & brand identity",
    desc: "Logos, brand guides and UI/UX design for interfaces people enjoy using.",
    img: "/eternal/plan-view.webp",
  },
  {
    num: "05",
    title: "Digital growth",
    desc: "SEO, Google Maps and Business Profile, social media content and tracked ads on Facebook, Instagram, TikTok and Google.",
    img: "/eternal/opened.webp",
  },
  {
    num: "06",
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

export type Work = {
  name: string;
  tag: string;
  desc: string;
  short: string;
  logo: string;
  logoW: number;
  logoH: number;
  /** display height of the logo inside its card */
  h: number;
  /** icon-only logos also show the name */
  showName?: boolean;
};

export const work: Work[] = [
  {
    name: "What's Happening Australia",
    tag: "PLATFORM — AUSTRALIA",
    desc: "Community events platform with bookings, Stripe ticketing and QR check-in. We also run its social media.",
    short: "Events platform with bookings, Stripe ticketing and QR check-in.",
    logo: "/logos/whats-happening-australia.webp",
    logoW: 118,
    logoH: 60,
    h: 64,
  },
  {
    name: "Maa Kali Hardware",
    tag: "ECOMMERCE — NEPAL",
    desc: "Online store with more than 12,000 products and eSewa payments.",
    short: "Online store with 12,000+ products and eSewa payments.",
    logo: "/logos/maa-kali-hardware.png",
    logoW: 64,
    logoH: 64,
    h: 56,
    showName: true,
  },
  {
    name: "Skippy Education",
    tag: "EDUCATION — CANBERRA",
    desc: "Website and Facebook presence for a study and visa consultancy.",
    short: "Website and Facebook for a study and visa consultancy.",
    logo: "/logos/skippy-education.webp",
    logoW: 117,
    logoH: 64,
    h: 64,
  },
  {
    name: "DIDVERI",
    tag: "COMPLIANCE PLATFORM",
    desc: "Live video ID checks for compliance teams.",
    short: "Live video ID checks for compliance teams.",
    logo: "/logos/didveri.webp",
    logoW: 82,
    logoH: 72,
    h: 64,
  },
  {
    name: "365 Migration Hub",
    tag: "MIGRATION — SYDNEY",
    desc: "Website for a registered migration agency.",
    short: "Website for a registered migration agency.",
    logo: "/logos/365-migration-hub.webp",
    logoW: 84,
    logoH: 64,
    h: 64,
  },
];

/** Other brands we've worked with, listed under the case studies. */
export const moreClients = [
  "SS Store and Suppliers",
  "Flyoura",
  "Pirka Canberra",
  "Deswits",
  "RamWorks",
  "Bamboo Home Support",
  "Bamboo Nursing",
  "NavigateWell",
];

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
