/**
 * One page per service. Headings name the service and the place, so search and
 * answer engines can tell what each page is about; the design's slogans stay on
 * the home page as supporting lines.
 */

import { SITE_UPDATED } from "./dates";

export type ServiceSlug =
  | "ai-automation"
  | "web-development"
  | "app-development"
  | "branding-ui-ux"
  | "seo-social-media"
  | "hosting-support";

export type Faq = { q: string; a: string };

export type ServicePage = {
  slug: ServiceSlug;
  num: string;
  /** Short name for menus and cards. */
  name: string;
  /** The page's H1: the service and where we offer it. */
  h1: string;
  /** <title>, without the site name. */
  title: string;
  description: string;
  /** One-line answer shown under the H1. */
  lead: string;
  intro: string[];
  offers: { title: string; desc: string }[];
  /** Who it suits, in plain terms. */
  forWho: string[];
  faqs: Faq[];
  /** Case-study slugs to show as proof. */
  work: string[];
  /** Blog posts worth reading next. */
  posts: string[];
  img: string;
  updated: string;
};

const quoteAnswer =
  "Every project gets a fixed, written quote after a free 30-minute call, because the price depends on what you need. You see the plan, the timeline and the price before any work starts, and nothing is charged until you agree.";

export const servicePages: ServicePage[] = [
  {
    slug: "ai-automation",
    num: "01",
    name: "AI automation",
    h1: "AI automation and chatbots for businesses in Nepal",
    title: "AI automation and chatbots in Kathmandu Valley, Nepal",
    description:
      "Shasvada Infotech builds AI chatbots, website assistants and business automation, and trains teams to use AI tools well. Based in Bhaktapur, working across Nepal and abroad.",
    lead: "We put AI to work in your business: chatbots that answer customers, automation that removes repetitive work, and training so your team uses AI tools safely.",
    intro: [
      "Most businesses do not need a research project. They need the questions customers ask every day answered quickly, enquiries sorted before a person reads them, and staff who know which AI tools are worth using.",
      "We start with one useful job, build it into the tools you already use, such as your website or WhatsApp, and hand over to a person whenever the AI is not the right answer.",
    ],
    offers: [
      {
        title: "Website and WhatsApp assistants",
        desc: "An assistant that answers from your own services, prices and policies, and passes the conversation to your team when needed.",
      },
      {
        title: "Business automation",
        desc: "Enquiry forms that fill themselves in, follow-ups that send on time, and reports that build themselves from your data.",
      },
      {
        title: "AI features inside your product",
        desc: "Smart search, recommendations and route or product matching built into your website or app.",
      },
      {
        title: "AI training for your team",
        desc: "Hands-on sessions on using AI tools safely and well in your day-to-day work.",
      },
    ],
    forWho: [
      "Businesses answering the same customer questions many times a day",
      "Teams losing time to copying data between forms, sheets and messages",
      "Companies that want an AI feature in their website or app, done properly",
    ],
    faqs: [
      {
        q: "What can an AI assistant do for a small business?",
        a: "It can answer common questions at any hour from your own information, collect the details your team needs before replying, and hand the conversation to a person on WhatsApp. On Trekavdnepal, the assistant matches travellers to suitable treks and passes them to the Kathmandu team.",
      },
      {
        q: "Will the AI give customers wrong answers?",
        a: "We limit the assistant to your own content, tell visitors that a person confirms anything important, and hand over to your team when a question is outside what it knows.",
      },
      { q: "How much does AI automation cost?", a: quoteAnswer },
      {
        q: "Do you work with businesses outside Nepal?",
        a: "Yes. We are based in Bhaktapur and work with clients in Nepal, Australia and the US, online or in person.",
      },
    ],
    work: ["trekavdnepal", "whats-happening-australia"],
    posts: ["why-trekking-websites-get-no-inquiries"],
    img: "/eternal/front.webp",
    updated: SITE_UPDATED,
  },
  {
    slug: "web-development",
    num: "02",
    name: "Web development",
    h1: "Website design and development in Kathmandu Valley",
    title: "Website design and development in Bhaktapur and Kathmandu",
    description:
      "Fast, mobile-first websites, online stores and web apps from Shasvada Infotech in Bhaktapur. Built for search, with booking, payments and AI assistants when you need them.",
    lead: "Fast, mobile-first websites, online stores and web apps, built so customers can find you, trust you and get in touch.",
    intro: [
      "A website earns its cost when it brings in enquiries. That means it loads quickly on a phone, answers the questions people have before they contact you, and makes the next step obvious.",
      "We design and build the site, connect what it needs, such as eSewa or Stripe payments, bookings or an AI assistant, and set it up properly for Google from the first day.",
    ],
    offers: [
      { title: "Business websites", desc: "Clear, fast sites that explain what you do and turn visitors into enquiries." },
      { title: "Online stores", desc: "Catalogues, carts and checkout with eSewa or Stripe, and an admin panel your team can use." },
      {
        title: "Web apps and platforms",
        desc: "Bookings, ticketing, listings and dashboards, like the platform we built for What's Happening Australia.",
      },
      {
        title: "Search-ready from the start",
        desc: "Clean structure, page titles and headings that name what you do, structured data and a sitemap.",
      },
    ],
    forWho: [
      "Businesses with no website, or one that brings in no enquiries",
      "Shops ready to sell online with local payments",
      "Teams that need bookings, tickets or listings on the web",
    ],
    faqs: [
      { q: "How much does a website cost in Nepal?", a: `${quoteAnswer} Our guide on what decides the cost of a website explains what moves the price up or down.` },
      {
        q: "How long does a website take?",
        a: "It depends on the size of the site. You get the timeline in writing with the quote, before any work starts.",
      },
      {
        q: "Can you add online payments?",
        a: "Yes. We have built eSewa payments for Maa Kali Hardware and Stripe ticketing for What's Happening Australia.",
      },
      {
        q: "Will my website show up on Google?",
        a: "We build every site so Google can read it properly: titles, headings, structured data and a sitemap. Ranking also depends on your content and reviews, which we can help with too.",
      },
    ],
    work: ["trekavdnepal", "whats-happening-australia", "maa-kali-hardware", "skippy-education", "365-migration-hub"],
    posts: ["what-decides-the-cost-of-a-website-in-nepal", "why-trekking-websites-get-no-inquiries"],
    img: "/eternal/turn-46.webp",
    updated: SITE_UPDATED,
  },
  {
    slug: "app-development",
    num: "03",
    name: "App and software development",
    h1: "Mobile app and custom software development in Nepal",
    title: "Mobile app and custom software development in Nepal",
    description:
      "Android and iOS apps, booking systems, dashboards and custom software from Shasvada Infotech, planned around how your business works.",
    lead: "Android and iOS apps, booking systems, dashboards and custom software, planned around how your business actually works.",
    intro: [
      "Good software starts with how your team works today. We map the jobs it needs to do, show you a clickable prototype, and only then start building.",
      "We build web apps and mobile apps for iPhone and Android, connect them to the systems you already use, and keep supporting them after launch.",
    ],
    offers: [
      { title: "Mobile apps", desc: "Android and iOS apps built with React Native and Expo." },
      { title: "Booking and ticketing systems", desc: "Real-time slots, payments, QR tickets and staff rosters." },
      { title: "Dashboards and internal tools", desc: "One place to run rentals, jobs, customers, vendors and staff." },
      { title: "Verification and compliance flows", desc: "Secure, recorded checks and review flows, as we built for DIDVERI." },
    ],
    forWho: [
      "Businesses running on spreadsheets and messages that need one system",
      "Products that need an app for customers or staff",
      "Teams with a process that off-the-shelf software does not fit",
    ],
    faqs: [
      {
        q: "Do you show a design before building?",
        a: "Yes. You see a clickable prototype before development starts, so changes are cheap and nothing is a surprise.",
      },
      { q: "How much does an app cost?", a: quoteAnswer },
      {
        q: "Can you take over an existing app?",
        a: "Often, yes. We review the code first and tell you honestly whether to improve it or rebuild it.",
      },
    ],
    work: ["whats-happening-australia", "ramworks", "didveri"],
    posts: [],
    img: "/eternal/side.webp",
    updated: SITE_UPDATED,
  },
  {
    slug: "branding-ui-ux",
    num: "04",
    name: "Branding and UI/UX",
    h1: "Logo, brand identity and UI/UX design in Nepal",
    title: "Logo, brand identity and UI/UX design in Kathmandu Valley",
    description:
      "Logos, brand guides, social templates and website and app interface design from Shasvada Infotech in Bhaktapur, Nepal.",
    lead: "Logos, brand guides, social media templates and interfaces people enjoy using, so your business looks as good as the work you do.",
    intro: [
      "A clear brand makes a small business look established. The same colours, type and tone on your website, social media and signs build recognition every time someone sees you.",
      "We design the identity and the screens together, so your website and app feel like the same brand as everything else you publish.",
    ],
    offers: [
      { title: "Logo and identity", desc: "A logo, colours and type that work at every size, from a favicon to a sign." },
      { title: "Brand guide", desc: "Simple rules your team and suppliers can follow." },
      { title: "Social media templates", desc: "Post and story designs that keep every week on-brand." },
      { title: "Website and app design", desc: "Interfaces designed around what your customers need to do." },
    ],
    forWho: [
      "New businesses that need a brand from the start",
      "Businesses whose look no longer matches the quality of their work",
      "Teams planning a website or app who want it designed properly",
    ],
    faqs: [
      { q: "How much does a logo or brand identity cost?", a: quoteAnswer },
      {
        q: "Do I get the source files?",
        a: "Yes. You receive the final files for print and screen, and the brand belongs to you.",
      },
    ],
    work: ["trekavdnepal", "flyoura", "social-media-management"],
    posts: [],
    img: "/eternal/plan-view.webp",
    updated: SITE_UPDATED,
  },
  {
    slug: "seo-social-media",
    num: "05",
    name: "SEO and social media",
    h1: "SEO, Google Business Profile and social media management in Nepal",
    title: "SEO, Google Business Profile and social media in Kathmandu Valley",
    description:
      "SEO, Google Maps and Business Profile, social media content and tracked Meta and Google ads from Shasvada Infotech, based in Bhaktapur, Nepal.",
    lead: "SEO, Google Maps and Business Profile, social media content and tracked ads on Facebook, Instagram, TikTok and Google.",
    intro: [
      "People find local businesses in two places: Google, including the map, and social media. Both reward businesses that show up consistently with accurate details and useful posts.",
      "We set up and improve your Google Business Profile and website SEO, and plan, design and post your social media, with ads tracked so you can see what each rupee brought in.",
    ],
    offers: [
      { title: "Search engine optimisation", desc: "Page titles, headings, structured data, content and technical fixes." },
      { title: "Google Maps and Business Profile", desc: "A complete, accurate profile, photos, posts and a plan for reviews." },
      { title: "Social media management", desc: "Planning, design and posting for Facebook, Instagram and TikTok." },
      { title: "Tracked ads", desc: "Meta and Google ads with conversion tracking set up properly." },
    ],
    forWho: [
      "Local businesses that do not appear on Google Maps",
      "Brands whose social pages have gone quiet",
      "Businesses spending on ads without knowing what they return",
    ],
    faqs: [
      {
        q: "Is a Google Business Profile worth it?",
        a: "For most local businesses, yes. It is free, and it is how you appear on Google Maps. Our guide on what a Google Business Profile is worth explains how to set one up well.",
      },
      {
        q: "What results have you had on social media?",
        a: "A carousel we made for What's Happening Australia, posted on 2 November 2026, reached 200.2K views and 877 interactions. We run social media for five brands.",
      },
      { q: "How much does social media management cost?", a: quoteAnswer },
    ],
    work: ["social-media-management", "whats-happening-australia", "ss-store-and-suppliers"],
    posts: ["what-a-google-business-profile-is-worth", "why-trekking-websites-get-no-inquiries"],
    img: "/eternal/opened.webp",
    updated: SITE_UPDATED,
  },
  {
    slug: "hosting-support",
    num: "06",
    name: "Hosting and support",
    h1: "Website hosting, security and support in Nepal",
    title: "Website hosting, security and support in Nepal",
    description:
      "AWS hosting, backups, security, SSL, monitoring and support after launch from Shasvada Infotech in Bhaktapur, Nepal.",
    lead: "AWS hosting, backups, security, SSL, monitoring and support after launch, so your site keeps working long after launch day.",
    intro: [
      "A website is not finished at launch. Software needs updates, certificates expire, and a site that goes down at the wrong moment costs you customers.",
      "We host your site, keep it backed up and secure, watch it for problems, and stay on hand when you need a change.",
    ],
    offers: [
      { title: "Managed hosting", desc: "Fast, reliable hosting on AWS, set up and looked after for you." },
      { title: "Backups and security", desc: "Regular backups, SSL certificates and protection against common attacks." },
      { title: "Monitoring", desc: "We know when something breaks, often before you do." },
      { title: "Support after launch", desc: "Changes, fixes and improvements from the people who built it." },
    ],
    forWho: [
      "Businesses that do not want to manage servers",
      "Sites that have been hacked, gone down or let a certificate expire",
      "Teams that want one contact for changes after launch",
    ],
    faqs: [
      {
        q: "Can you host a site you did not build?",
        a: "Usually, yes. We review it first and tell you what needs fixing before we take it on.",
      },
      { q: "How much does hosting and support cost?", a: quoteAnswer },
    ],
    work: ["whats-happening-australia", "ramworks"],
    posts: [],
    img: "/eternal/crown-detail.webp",
    updated: SITE_UPDATED,
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug);
}
