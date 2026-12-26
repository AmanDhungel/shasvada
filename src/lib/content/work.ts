/**
 * Case studies. Every fact here comes from the client's live site or from work
 * we delivered; nothing is estimated. Where we have no measured outcome, the
 * page says what we built and links to the live site instead.
 */

import { SITE_UPDATED } from "./dates";
import type { ServiceSlug } from "./services";

export type Feature = { title: string; desc: string };
export type Result = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  name: string;
  /** Short label for cards, e.g. "TRAVEL — KATHMANDU". */
  tag: string;
  /** e.g. "Travel · Kathmandu, Nepal" */
  sector: string;
  /** What we delivered, e.g. "Website + AI assistant". */
  kind: string;
  year?: string;
  /** Live site, when there is one. */
  url?: string;
  /** One sentence for cards and the meta description. */
  desc: string;
  /** Shorter line for small cards. */
  short: string;
  brief: string;
  built: string[];
  features?: Feature[];
  results?: { heading: string; body: string; figures: Result[] };
  stack?: string[];
  services: ServiceSlug[];
  logo: string;
  logoW: number;
  logoH: number;
  /** Display height of the logo inside its card. */
  h: number;
  /** Icon-only logos also show the name. */
  showName?: boolean;
  updated: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "trekavdnepal",
    name: "Trekavdnepal",
    tag: "TRAVEL — KATHMANDU",
    sector: "Trekking and expeditions · Kathmandu, Nepal",
    kind: "Website, AI trek assistant and route quiz",
    year: "2026",
    url: "https://www.trekavdnepal.com/",
    desc: "Website for a Kathmandu trekking and expedition company, with an AI trek assistant, a route-matching quiz, an interactive Nepal map and a 3D Everest, in eight languages.",
    short: "Trekking site with an AI trek assistant, route quiz and 3D Everest.",
    brief:
      "A Kathmandu-based company that runs guided treks, peak climbs and expeditions for travellers from abroad needed a site that helps people choose the right route for their fitness and experience, and then start a conversation with its team.",
    built: [
      "A three-question quiz (fitness, age and highest altitude reached) that matches each visitor to suitable routes and fills in the enquiry form for them",
      "Basecamp AI, a trek assistant that answers from the company's own routes and hands the visitor to the team on WhatsApp",
      "An interactive map of nine trekking regions, each with its highest point, best seasons and routes",
      "A 3D model of Everest on the South Col route, with the camera flying between Base Camp, the four camps and the summit",
      "Trek and peak pages, booking, safety and preparation guides, and policy pages",
      "The whole site in eight languages: English, Japanese, French, Spanish, Nepali, Mandarin Chinese, Hindi and Russian",
    ],
    features: [
      {
        title: "Route matching",
        desc: "Three questions, about 90 seconds and no sign-up. The result is carried into the enquiry form, so the team knows which routes fit before replying.",
      },
      {
        title: "An AI assistant with limits",
        desc: "Basecamp AI answers questions such as which trek fits twelve days in October. It says plainly that its answers are a starting point and that the Kathmandu team confirms every itinerary.",
      },
      {
        title: "One honest difficulty scale",
        desc: "Every trek is graded by the highest point it reaches: easy up to about 4,000 m, moderate to 5,000 m, difficult over 5,000 m passes, and mountaineering above 6,000 m.",
      },
      {
        title: "Enquiries that are easy to send",
        desc: "Name, email, WhatsApp, route, season and group size, with an option to draft the message with AI. A planner in Kathmandu replies.",
      },
    ],
    stack: ["Next.js", "three.js", "AI assistant", "8 languages"],
    services: ["web-development", "ai-websites", "ai-automation", "branding-ui-ux"],
    logo: "/logos/trekavdnepal.svg",
    logoW: 64,
    logoH: 64,
    h: 56,
    showName: true,
    updated: SITE_UPDATED,
  },
  {
    slug: "whats-happening-australia",
    name: "What's Happening Australia",
    tag: "PLATFORM — AUSTRALIA",
    sector: "Community platform · Australia",
    kind: "Full-stack platform, mobile app and social media",
    year: "2026",
    url: "https://whaustralia.com/",
    desc: "Community events platform with bookings, Stripe ticketing and QR check-in. We also run its social media.",
    short: "Events platform with bookings, Stripe ticketing and QR check-in.",
    brief:
      "Give the Nepali community in Australia one place to find concerts, festivals and Nepali-owned businesses, book services and buy tickets. Give businesses an easy way to sign up, list what they offer and reach that community.",
    built: [
      "The platform, end to end, as its full-stack team",
      "The mobile app for iPhone and Android, which is in progress",
      "Its Facebook and Instagram, which we run",
    ],
    features: [
      {
        title: "Ticketing with Stripe",
        desc: "Secure checkout for concerts and events. Each ticket is held for 5 minutes while the buyer pays.",
      },
      {
        title: "QR check-in",
        desc: "Every ticket gets a QR code that staff scan at the door from a laptop or a phone.",
      },
      {
        title: "Real-time bookings",
        desc: "Customers book local services online. Each slot is locked for 15 minutes so it can't be double-booked.",
      },
      {
        title: "Staff and rosters",
        desc: "Businesses assign services to staff and manage schedules and rosters in the same place.",
      },
      { title: "Analytics dashboard", desc: "A seven-day analytics view for every business on the platform." },
      {
        title: "Business listings",
        desc: "Any business in Australia can sign up and list its services, events and deals.",
      },
      {
        title: "Security built in",
        desc: "Redis-backed rate limiting and protection against CSRF and XSS attacks.",
      },
      {
        title: "Mobile app, in progress",
        desc: "A React Native and Expo app so the community can browse and book on the go.",
      },
    ],
    results: {
      heading: "One carousel, 200.2K views",
      body: "Our carousel announcing Albatross Nepal's IBTIDAA Australia tour was posted on 2 November 2026. In the days after posting it reached 200.2K views, 199K of them on Instagram, and 877 interactions.",
      figures: [
        { value: "200.2K", label: "views on one carousel" },
        { value: "199K", label: "of those views on Instagram" },
        { value: "877", label: "interactions on that post" },
      ],
    },
    stack: ["Next.js", "Stripe", "Redis", "React Native", "Expo"],
    services: ["web-development", "app-development", "social-media-marketing"],
    logo: "/logos/whats-happening-australia.webp",
    logoW: 118,
    logoH: 60,
    h: 64,
    updated: SITE_UPDATED,
  },
  {
    slug: "maa-kali-hardware",
    name: "Maa Kali Hardware",
    tag: "ECOMMERCE — NEPAL",
    sector: "Hardware retail · Bhaktapur, Nepal",
    kind: "Online store",
    year: "2022",
    url: "https://nationalhomedecor.com.np/",
    desc: "Online store with more than 12,000 products and eSewa payments.",
    short: "Online store with 12,000+ products and eSewa payments.",
    brief:
      "A family hardware and home-solutions store, open since 1998, wanted its 12,000+ products online so customers across the Kathmandu Valley could browse, order and ask for quotes.",
    built: [
      "An online store and catalogue with categories and a cart",
      "eSewa payments",
      "An admin panel for products, blog posts and messages",
    ],
    stack: ["Next.js", "Node.js", "TypeScript"],
    services: ["web-development"],
    logo: "/logos/maa-kali-hardware.png",
    logoW: 64,
    logoH: 64,
    h: 56,
    showName: true,
    updated: SITE_UPDATED,
  },
  {
    slug: "skippy-education",
    name: "Skippy Education",
    tag: "EDUCATION — CANBERRA",
    sector: "Education · Canberra, Australia",
    kind: "Website and Facebook",
    url: "https://skippyeducation.com/",
    desc: "Website and Facebook presence for a study and visa consultancy.",
    short: "Website and Facebook for a study and visa consultancy.",
    brief:
      "A study and visa consultancy needed one clear place for international students to explore Australian study options and start their application.",
    built: [
      "Pages for counselling, admissions, visas and scholarships",
      "Pre-departure briefings and accommodation help",
      "Management of its Facebook page",
    ],
    stack: ["Next.js"],
    services: ["web-development", "social-media-marketing"],
    logo: "/logos/skippy-education.webp",
    logoW: 117,
    logoH: 64,
    h: 64,
    updated: SITE_UPDATED,
  },
  {
    slug: "didveri",
    name: "DIDVERI",
    tag: "COMPLIANCE PLATFORM",
    sector: "Identity technology",
    kind: "Web platform",
    url: "https://www.didveri.com/",
    desc: "Live video ID checks for compliance teams.",
    short: "Live video ID checks for compliance teams.",
    brief:
      "A digital ID verification product needed a simple way for customers to prove who they are, and for compliance teams to check it.",
    built: [
      "A short, live, recorded video check with a photo ID",
      "A review and approval flow for compliance teams",
      "A design that supports KYC and AML checks",
    ],
    stack: ["Next.js"],
    services: ["app-development", "web-development"],
    logo: "/logos/didveri.webp",
    logoW: 82,
    logoH: 72,
    h: 64,
    updated: SITE_UPDATED,
  },
  {
    slug: "365-migration-hub",
    name: "365 Migration Hub",
    tag: "MIGRATION — SYDNEY",
    sector: "Migration · Sydney, Australia",
    kind: "Website",
    url: "https://365migrationhub.com.au/",
    desc: "Website for a registered migration agency.",
    short: "Website for a registered migration agency.",
    brief: "A MARA-registered migration agency needed a trustworthy site that explains every visa pathway it handles.",
    built: [
      "Pages for student, skilled, partner and family visas",
      "Pages on visa refusals, ART appeals, and health and character waivers",
      "Pages on employer sponsorship and regional visas",
    ],
    services: ["web-development"],
    logo: "/logos/365-migration-hub.webp",
    logoW: 84,
    logoH: 64,
    h: 64,
    updated: SITE_UPDATED,
  },
  {
    slug: "ss-store-and-suppliers",
    name: "SS Store and Suppliers",
    tag: "ECOMMERCE — BARDIBAS",
    sector: "Security cameras · Bardibas, Nepal",
    kind: "Online store",
    year: "2023–24",
    url: "https://www.ssstoreandsuppliers.com/",
    desc: "Online store for a CCTV and security camera dealer, built to be found in local search.",
    short: "Online store for a CCTV and security camera dealer.",
    brief:
      "A CCTV and security camera dealer needed an online store that makes buying simple and gets found in local search.",
    built: [
      "An online store for cameras, DVR and NVR systems and full setups",
      "A streamlined checkout",
      "Technical SEO and smooth GSAP animations",
    ],
    stack: ["React", "GSAP"],
    services: ["web-development", "seo-social-media"],
    logo: "/logos/ss-store-and-suppliers.svg",
    logoW: 40,
    logoH: 40,
    h: 44,
    showName: true,
    updated: SITE_UPDATED,
  },
  {
    slug: "flyoura",
    name: "Flyoura",
    tag: "TRAVEL — FLIGHT BOOKING",
    sector: "Travel",
    kind: "Booking website",
    url: "https://www.flyoura.com/",
    desc: "Flight booking site with live fare comparison and the fare rules shown before booking.",
    short: "Flight booking with live fare comparison.",
    brief: "A flight booking service needed fast fare search that travellers can trust, with no surprises at checkout.",
    built: [
      "Live fare comparison across airlines worldwide",
      "Baggage and fare rules shown before booking",
      "Bookings confirmed without creating an account",
    ],
    stack: ["Next.js"],
    services: ["web-development", "branding-ui-ux"],
    logo: "/logos/flyoura.webp",
    logoW: 240,
    logoH: 39,
    h: 30,
    updated: SITE_UPDATED,
  },
  {
    slug: "ramworks",
    name: "RamWorks",
    tag: "SOFTWARE — NEPAL",
    sector: "Property and maintenance software · Nepal",
    kind: "Web app",
    url: "https://www.ramworks.app/",
    desc: "One workspace for a rentals and repair business: rentals, maintenance jobs, customers, vendors and staff.",
    short: "Workspace for rentals, repairs, customers and staff.",
    brief:
      "One place for a rentals and repair business to run rentals, maintenance jobs, customers, vendors and staff.",
    built: [
      "A workspace for rentals, maintenance requests, tasks and documents",
      "A CRM for customers, vendors, leads and service history",
      "Repair jobs tracked in real time, with HR and technician scheduling",
    ],
    stack: ["Next.js"],
    services: ["app-development"],
    logo: "/logos/ramworks.svg",
    logoW: 156,
    logoH: 28,
    h: 26,
    updated: SITE_UPDATED,
  },
  {
    slug: "deswits",
    name: "Deswits",
    tag: "BLOCKCHAIN & IT",
    sector: "Blockchain and IT services",
    kind: "Website",
    url: "https://www.deswits.com/",
    desc: "Website for a blockchain and IT services company with several business lines.",
    short: "Website for a blockchain and IT services company.",
    brief:
      "A blockchain and IT services company needed a site that explains several business lines clearly and builds trust.",
    built: [
      "Pages for blockchain-verified startup investing",
      "Pages for its software, cloud and consulting services",
      "An affiliate programme for creators and partners",
    ],
    services: ["web-development"],
    logo: "/logos/deswits.webp",
    logoW: 59,
    logoH: 64,
    h: 52,
    showName: true,
    updated: SITE_UPDATED,
  },
  {
    slug: "pirka-canberra",
    name: "Pirka Canberra",
    tag: "CAFÉ — CANBERRA",
    sector: "Café · Canberra, Australia",
    kind: "Website",
    url: "https://www.pirkacanberra.com/",
    desc: "Website for a city-centre café in Canberra.",
    short: "Website for a city-centre café in Canberra.",
    brief: "A city-centre café in Canberra needed a simple site that shows its menu and brings people through the door.",
    built: ["A simple, fast website that shows the café and its menu"],
    stack: ["Next.js"],
    services: ["web-development"],
    logo: "/logos/pirka-canberra.webp",
    logoW: 48,
    logoH: 64,
    h: 52,
    showName: true,
    updated: SITE_UPDATED,
  },
  {
    slug: "social-media-management",
    name: "Social media we manage",
    tag: "SOCIAL MEDIA — 5 BRANDS",
    sector: "Facebook and Instagram · Australia",
    kind: "Social media management",
    desc: "The Facebook and Instagram we run for What's Happening Australia, Skippy Education, Bamboo Home Support, Bamboo Nursing and NavigateWell.",
    short: "Facebook and Instagram for five brands.",
    brief:
      "Five businesses asked us to plan, design and post their social media, so their pages stay active and look like the same brand every week.",
    built: [
      "What's Happening Australia: Facebook and Instagram",
      "Skippy Education: Facebook",
      "Bamboo Home Support: Facebook and Instagram",
      "Bamboo Nursing: Facebook and Instagram",
      "NavigateWell: Facebook and Instagram",
    ],
    results: {
      heading: "Our best-performing post",
      body: "The carousel we made for What's Happening Australia announcing Albatross Nepal's IBTIDAA Australia tour, posted on 2 November 2026, reached 200.2K views (199K on Instagram) and 877 interactions in the days after posting.",
      figures: [
        { value: "200.2K", label: "views on one carousel" },
        { value: "5", label: "brands whose social media we run" },
      ],
    },
    services: ["social-media-marketing", "branding-ui-ux"],
    logo: "/logos/bamboo-home-support.webp",
    logoW: 187,
    logoH: 64,
    h: 44,
    updated: SITE_UPDATED,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

/** Headline numbers, kept in one place so every page says the same thing. */
export const stats = {
  brands: 14,
  launched: 11,
  social: 5,
  carouselViews: "200.2K",
  carouselDate: "2026-11-02",
} as const;
