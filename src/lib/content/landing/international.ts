/**
 * /international: the main English page for businesses outside Nepal.
 * Facts repeat what the case studies and service pages say.
 */

import type { LandingPage } from "./types";

export const international: LandingPage = {
  code: "en",
  path: "/international",
  ogLocale: "en_US",
  crumb: "International",
  title: "Outsource web and AI development to Nepal",
  description:
    "Websites, apps and AI assistants built by a team in Bhaktapur, Nepal, for businesses abroad. Free 30-minute call, then a fixed written quote.",
  h1: "Outsource your website, app or AI assistant to a team in Nepal",
  lead: "We design, build and look after websites, apps and AI assistants for businesses outside Nepal. You talk directly with the people doing the work, and you see a fixed written quote before anything starts.",
  whatsappText: "Hi Shasvada, my business is outside Nepal and I'd like to talk about a project.",
  updated: "2026-12-25",
  buttons: { book: "Book a free 30-minute call", whatsapp: "Ask on WhatsApp" },
  services: {
    heading: "What you can hand over to us",
    items: [
      {
        title: "AI assistants",
        desc: "Answer customers' questions from your own content, collect the details your team needs, and pass the conversation to a person.",
      },
      {
        title: "Websites and online stores",
        desc: "Quick on a phone, easy to follow, and built so Google can read them properly.",
      },
      { title: "Web apps and booking systems", desc: "Bookings, tickets, dashboards and Stripe payments." },
      { title: "Mobile apps", desc: "Android and iPhone apps, built with React Native and Expo." },
      { title: "Design", desc: "A logo, a brand guide and screens designed around what your customers need to do." },
      { title: "Hosting and support", desc: "Hosting, backups, security and changes after launch." },
    ],
  },
  work: {
    heading: "Work for customers across borders",
    items: [
      {
        slug: "trekavdnepal",
        desc: "A trekking company in Kathmandu serves travellers from abroad. We built its site in eight languages, with a three-question quiz that matches people to a route and an AI assistant that hands over to the team.",
      },
      {
        slug: "whats-happening-australia",
        desc: "Events platform with bookings, Stripe ticketing and QR check-in at the door.",
      },
      {
        slug: "flyoura",
        desc: "Flight booking with live fare comparison, and the baggage and fare rules shown before booking.",
      },
      {
        slug: "didveri",
        desc: "Live, recorded video checks with a photo ID, and a review step for compliance teams.",
      },
    ],
    readMore: "Read the case study",
    seeAll: "See all case studies",
  },
  process: {
    heading: "How outsourcing to us works",
    steps: [
      { title: "Talk", desc: "A free 30-minute call about your business, your customers and what you need." },
      { title: "Plan", desc: "You see the plan, the screens, the timeline and the price before we build anything." },
      { title: "Build", desc: "We keep you up to date, and you deal directly with the people doing the work." },
      { title: "Launch and support", desc: "We put it live, host it and keep improving it." },
    ],
  },
  faqs: {
    heading: "Common questions",
    items: [
      {
        q: "Where is your team?",
        a: "In Bhaktapur, in the Kathmandu Valley, Nepal. We work online with clients in Nepal, Australia and the US.",
      },
      { q: "What language do you work in?", a: "English, for calls, messages and quotes." },
      {
        q: "What does it cost?",
        a: "It depends on what you need. After a free 30-minute call, you get a fixed written quote with the plan and timeline. Nothing is charged until you agree.",
      },
      {
        q: "Can I see a design before you start building?",
        a: "Yes. For apps and custom software, you try a clickable prototype first, so changes are cheap and nothing is a surprise.",
      },
      {
        q: "Can you take over a website or app someone else built?",
        a: "Often, yes. We review it first and tell you honestly whether to improve it or rebuild it.",
      },
      { q: "Can my website be in more than one language?", a: "Yes. We built Trekavdnepal in eight languages." },
    ],
  },
  closing: {
    heading: "Tell us what you want to hand over",
    text: "Book a free 30-minute call. You'll get a fixed written quote with the plan and timeline, and nothing is charged until you agree.",
  },
};
