/**
 * The page for business owners in Australia (/australia). Client work,
 * process and answers repeat what the case studies and service pages say.
 */

import type { Faq, ServiceSlug } from "./services";

export const australia = {
  path: "/australia",
  /** <title>, without the site name. */
  title: "Web design and AI for Australian small business",
  description:
    "Enquiries slipping through after hours? We build websites, AI assistants and booking systems for Aussie small businesses. Free 30-minute call.",
  h1: "Web design, AI and marketing for Australian small businesses",
  lead: "Need a better website, or an AI assistant to answer enquiries after you've knocked off for the day? We build both, and we already work with clients in Sydney and Canberra. You deal straight with the people doing the work, and you get a fixed written quote before we start.",
  updated: "2026-12-25",
  /** Case studies to show, with the wording this page uses for each. */
  work: [
    {
      slug: "365-migration-hub",
      desc: "A registered migration agency needed to explain every visa pathway it handles. We built clear pages for student, skilled, partner and family visas, and for refusals and appeals.",
    },
    {
      slug: "whats-happening-australia",
      desc: "Australia's Nepali community needed one place to find events and local businesses. We built the platform with service bookings, Stripe ticketing and QR check-in at the door. We also run its Facebook and Instagram, where one carousel posted on 2 November 2026 reached 200.2K views.",
    },
    {
      slug: "skippy-education",
      desc: "International students can explore study options in Australia and start an application in one place.",
    },
    { slug: "pirka-canberra", desc: "A simple, fast site that shows a city-centre café and its menu." },
  ],
  problems: {
    intro:
      "You're on the tools, behind the counter or flat out with a customer, and someone's looking you up on their phone. If your website can't answer them, they may try the next business on the list. We can help if:",
    list: [
      "Your phone or inbox fills with the same questions every week",
      "Your enquiry form leaves out details you need, such as the suburb, the type of job or how urgent it is",
      "Your site is hard to use on a phone, or hasn't changed in years",
      "You take bookings by phone and keep them in a spreadsheet",
      "Your Facebook or Instagram has gone quiet",
    ],
  },
  offers: [
    {
      service: "ai-automation",
      title: "AI assistants",
      desc: "Answer common questions at any hour from your own information, collect the details of a job, and pass the conversation to your team.",
    },
    {
      service: "web-development",
      title: "Websites and online stores",
      desc: "Quick on a phone, easy to follow, and built so Google can read them properly.",
    },
    {
      service: "app-development",
      title: "Booking systems and apps",
      desc: "Bookings, tickets, rosters and dashboards, with Stripe payments.",
    },
    {
      service: "branding-ui-ux",
      title: "Branding and design",
      desc: "A logo, colours and templates that look the same on your website, your signs and your social pages.",
    },
    {
      service: "seo-social-media",
      title: "Google and social media",
      desc: "Search, your Google Business Profile, weekly posts, and ads you can track.",
    },
    {
      service: "hosting-support",
      title: "Hosting and support",
      desc: "Hosting, backups, security and changes after launch.",
    },
  ] satisfies { service: ServiceSlug; title: string; desc: string }[],
  remote:
    "We're based in Bhaktapur, in the Kathmandu Valley, and we work with Australian clients online. We're not around the corner, and we'll always be upfront about that. When it's 9 am here, it's 2.15 pm in Sydney over summer and 11.15 am in Perth, so there's time for a chat before you finish up.",
  steps: [
    { title: "Talk", desc: "A free 30-minute call about your business, your customers and what you need." },
    { title: "Plan", desc: "You see the plan, the screens, the timeline and the price before we build anything." },
    { title: "Build", desc: "We keep you up to date, and you deal directly with the people doing the work." },
    { title: "Launch and support", desc: "We put it live, host it and keep improving it." },
  ],
  faqs: [
    {
      q: "Do you have an office in Australia?",
      a: "No. Our studio is in Bhaktapur, Nepal, and we work with Australian clients online. You can see their case studies on this page.",
    },
    {
      q: "Do I need to be in Sydney or Canberra?",
      a: "No. We work online, so it's the same whether you're in Dubbo or Darwin.",
    },
    {
      q: "What does it cost?",
      a: "It depends on what you need. After a free 30-minute call, you get a fixed written quote with the plan and timeline. Nothing is charged until you agree.",
    },
    {
      q: "Can you add an AI assistant to the website I already have?",
      a: "We look at your current site first, then tell you what it would take. The assistant answers only from your own content, tells visitors that a person confirms anything important, and passes other questions to your team.",
    },
    {
      q: "Can you take over a website someone else built?",
      a: "Usually, yes. We review it first and list what needs fixing before we take it on.",
    },
    {
      q: "Can my customers pay online?",
      a: "Yes. We built Stripe ticketing for What's Happening Australia, and we can add Stripe payments to your site.",
    },
    {
      q: "Who looks after the site once it's live?",
      a: "We can. The team that built it handles hosting, backups, security and changes, so you have one place to ask.",
    },
  ] satisfies Faq[],
};

/** Case studies that link back to the page for Australian businesses. */
export function isAustralianWork(slug: string): boolean {
  return australia.work.some((w) => w.slug === slug);
}
