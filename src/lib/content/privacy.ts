/**
 * The privacy page. Every statement here should match what the code does:
 * the forms and /api/contact, the Cal.com webhook, the assistant, Poptin and
 * the intro flag in sessionStorage. Change this page when any of those change.
 */

import type { Block } from "./posts";
import { site } from "../site";

/**
 * Facts the code can't show. An empty one appears on the page as "[Confirm n]",
 * and the live site refuses to build until all of them are filled in.
 */
const facts = {
  /** 1. Registered company name and registration number. */
  registeredAs: "",
  /** 2. A sentence saying whether Cal.com bookings are also saved in our database. */
  bookings: "",
  /** 3. A sentence saying what the Poptin pop-up asks for and where sign-ups go. */
  popup: "",
  /** 4. A sentence on selling details and marketing lists. */
  marketing: "",
  /** 5. Database company, and the country it stores messages in. */
  database: "",
  databaseCountry: "",
  /** 6. How long enquiries are kept, e.g. "12 months". Nothing deletes them automatically. */
  keepFor: "",
  /** 7. How soon we answer a request about someone's details, e.g. "30 days". */
  answerWithin: "",
};

const blank = Object.values(facts).some((v) => !v);
if (blank && process.env.VERCEL_ENV === "production") {
  throw new Error("The privacy page has facts to confirm. Fill them in, in src/lib/content/privacy.ts.");
}

const fact = (n: number, what: string, value: string) => value || `**[Confirm ${n}: ${what}]**`;

const EMAIL = "shasvada@shasvada.com";

export const privacy = {
  path: "/privacy",
  title: "Privacy",
  h1: "Privacy at Shasvada Infotech",
  description:
    "What Shasvada Infotech collects when you use shasvada.com, why we collect it, and what you can ask us to do with it.",
  lead: "This page explains what we collect when you use shasvada.com, why we collect it, and what you can ask us to do with it.",
  updated: "2026-12-26",
  body: [
    { type: "h2", text: "Who we are" },
    {
      type: "p",
      text: `Shasvada Infotech is run by ${fact(1, "registered name and number", facts.registeredAs)}. Our address is ${site.address}, and our WhatsApp number is ${site.whatsapp.display}. For anything about your details, email [${EMAIL}](mailto:${EMAIL}).`,
    },
    { type: "h2", text: "What we collect" },
    {
      type: "p",
      text: "**When you send us a message.** We save your name, your email or WhatsApp number, your message, and your business and the services you choose if you add them. We also save the time and the type of browser you used, and on some pages which page you wrote from. To stop misuse, we save a scrambled version of your internet address, not the address itself.",
    },
    {
      type: "p",
      text: `**When you book a call.** You book on Cal.com, which collects the details you enter there and emails you a confirmation. ${fact(2, "whether bookings are also saved in our database", facts.bookings)}`,
    },
    {
      type: "p",
      text: "**When you write to us on WhatsApp.** We see your number, your profile name and what you send. WhatsApp's own privacy policy applies too.",
    },
    {
      type: "p",
      text: "**When you use the chat assistant on our site.** Your questions stay in your browser. We don't receive or save them. If you tap a WhatsApp button in the chat, your question may be copied into the WhatsApp message.",
    },
    {
      type: "p",
      text: `**When you look around our English pages.** We use a pop-up tool called Poptin. Poptin says it collects the pages you visit, links you click, mouse movements, text that isn't sensitive, your internet address, the page you came from, and your device and browser. ${fact(3, "what the pop-up asks for and where sign-ups go", facts.popup)}`,
    },
    { type: "h2", text: "Cookies and similar storage" },
    {
      type: "p",
      text: "Our own pages set no cookies for visitors. They keep one note in your browser that the opening animation has played, and it goes when you close the tab. Poptin sets cookies, for example to remember that you closed a pop-up or signed up. We don't use Google Analytics or advertising tags on this site.",
    },
    { type: "h2", text: "Why we use your details" },
    {
      type: "ul",
      items: [
        "To answer you, arrange a call and prepare a quote",
        "To keep the form working and stop misuse",
        "To show pop-ups on our English pages",
      ],
    },
    { type: "p", text: fact(4, "whether we sell details or add people to a marketing list", facts.marketing) },
    { type: "h2", text: "Who handles them for us" },
    {
      type: "ul",
      items: [
        "**Vercel** runs the website",
        `${facts.database ? `**${facts.database}**` : fact(5, "database company", "")} stores messages`,
        "**Resend** sends the site's emails",
        "**Google** receives enquiries in our Gmail inbox",
        "**Cal.com** takes call bookings",
        "**WhatsApp** carries messages you send us there",
        "**Poptin** shows pop-ups on our English pages",
      ],
    },
    {
      type: "p",
      text: `These companies may keep information outside your own country. Our messages are stored in ${fact(5, "country", facts.databaseCountry)}.`,
    },
    { type: "h2", text: "How long we keep them" },
    {
      type: "p",
      text: `We delete enquiries that don't become a project after ${fact(6, "how long", facts.keepFor)}. If you become a client, we keep what we need for the work and for our records.`,
    },
    { type: "h2", text: "What you can ask us" },
    {
      type: "p",
      text: `You can ask for a copy of the details we hold about you, ask us to correct them, or ask us to delete them. Email us and we'll answer within ${fact(7, "how soon", facts.answerWithin)}.`,
    },
    {
      type: "p",
      text: "If you think we've handled your details badly, please tell us first so we can put it right. You can also contact the privacy regulator in your country.",
    },
    { type: "h2", text: "Changes to this page" },
    { type: "p", text: "If we change how we use your details, we'll update this page and the date at the top." },
  ] satisfies Block[],
};
