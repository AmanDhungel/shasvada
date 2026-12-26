/**
 * The privacy page. Every statement here should match what the code does:
 * the forms and /api/contact, the Cal.com webhook, the assistant and its enquiry
 * step (components/eternal/assistant-enquiry.tsx), the intro flag
 * in sessionStorage and the daily deletion in /api/cron/delete-old-messages.
 * Change this page when any of those change.
 */

import type { Block } from "./posts";
import { site } from "../site";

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
      text: `This website is run by Shasvada Infotech. Our address is ${site.address}, and our WhatsApp number is ${site.whatsapp.display}. For anything about your details, email [${EMAIL}](mailto:${EMAIL}).`,
    },
    { type: "h2", text: "What we collect" },
    {
      type: "p",
      text: "**When you send us a message through a form.** We save your name, your email or WhatsApp number, your message, and your business and the services you choose if you add them. We also save the time and the type of browser you used, and on some pages which page you wrote from. To stop misuse, we save a scrambled version of your internet address, not the address itself.",
    },
    {
      type: "p",
      text: "**When you book a call.** You book on Cal.com, which collects the details you enter there and emails you a confirmation. We get your booking from Cal.com and by email, and we don't save it in our website's database.",
    },
    {
      type: "p",
      text: "**When you write to us on WhatsApp.** We see your number, your profile name and what you send. WhatsApp's own privacy policy applies too.",
    },
    {
      type: "p",
      text: "**When you use the chat assistant on our site.** The chat answers your questions in your browser. We don't receive or save them unless you send them to us yourself. If you tap a WhatsApp button in the chat, your question may be copied into the WhatsApp message.",
    },
    {
      type: "p",
      text: "**When you send us an enquiry from the chat.** The chat shows you a short form with your name, your email or WhatsApp number, and your enquiry. We fill in the enquiry with the questions you asked in that chat, and you can change or remove them. Nothing is sent until you press Send enquiry. Then we save what the form shows, along with the time, the type of browser you used and a scrambled version of your internet address, as we do for our other forms.",
    },
    { type: "h2", text: "Cookies and similar storage" },
    {
      type: "p",
      text: "This website sets no cookies for visitors. It keeps one note in your browser that the opening animation has played, and the note goes when you close the tab. We don't use Google Analytics, advertising tags or other tracking tools.",
    },
    { type: "h2", text: "Why we use your details" },
    {
      type: "ul",
      items: [
        "To answer you, arrange a call and prepare a quote",
        "To keep the forms and the chat working and stop misuse",
      ],
    },
    { type: "p", text: "We don't sell your details, and we don't add you to a marketing list unless you ask us to." },
    { type: "h2", text: "Who handles them for us" },
    {
      type: "ul",
      items: [
        "**Vercel** runs the website",
        "**Supabase** stores the messages sent through our forms and the chat",
        "**Resend** sends the site's emails",
        "**Google** receives enquiries in our Gmail inbox",
        "**Cal.com** takes call bookings",
        "**WhatsApp** carries messages you send us there",
      ],
    },
    {
      type: "p",
      text: "These companies may keep information outside your country and ours.",
    },
    { type: "h2", text: "How long we keep them" },
    {
      type: "p",
      text: "Our website deletes each message sent through a form or the chat once it is 12 months old. The copy in our email inbox isn't deleted automatically, but you can ask us to delete it. If you become a client, we keep what we need for the work and for our records.",
    },
    { type: "h2", text: "What you can ask us" },
    {
      type: "p",
      text: "You can ask for a copy of the details we hold about you, ask us to correct them, or ask us to delete them. Email us, and we usually reply within 12 hours.",
    },
    {
      type: "p",
      text: "If you think we've handled your details badly, please tell us first so we can put it right. You can also contact the privacy regulator in your country.",
    },
    { type: "h2", text: "Changes to this page" },
    { type: "p", text: "If we change how we use your details, we'll update this page and the date at the top." },
  ] satisfies Block[],
};
