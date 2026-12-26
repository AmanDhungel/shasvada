import type { Faq } from "../services";

type Item = { title: string; desc: string };
/** `title` replaces the client's name on the card, e.g. to add the city. */
export type LandingWork = { slug: string; title?: string; desc: string };

/** One language version of the page for businesses abroad. */
export type LandingPage = {
  /** hreflang code, one of `languageVersions`. */
  code: string;
  path: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Name of this page in the breadcrumb. */
  crumb: string;
  /** <title>, without the site name. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Says which language we work in, on pages that are not in English. */
  languageNote?: string;
  /** Kept in English, and names the page, so the team can see where the person came from. */
  whatsappText: string;
  updated: string;
  buttons: { book: string; whatsapp: string };
  /** Who the page is for: a list of problems, or a short text with one example. */
  audience?: { heading: string; text?: string; list?: string[]; example?: LandingWork };
  services: { heading: string; items: Item[] };
  worries?: { heading: string; items: Item[] };
  work: { heading: string; items: LandingWork[]; readMore: string; seeAll: string };
  process: { heading: string; intro?: string; steps: Item[] };
  faqs: { heading: string; items: Faq[] };
  closing: { heading: string; text: string };
};

/** Menu, footer and form text for the pages that are not in English. */
export type LandingUi = {
  home: string;
  services: string;
  work: string;
  contact: string;
  bookShort: string;
  menu: string;
  close: string;
  languages: string;
  mainNav: string;
  updated: string;
  tagline: string;
  form: {
    heading: string;
    name: string;
    contact: string;
    business: string;
    message: string;
    send: string;
    sending: string;
    whatsapp: string;
    needName: string;
    needContact: string;
    needMessage: string;
    /** Shown above the send button: what we use the details for. */
    consent: string;
    /** Link to the privacy page, which is in English. */
    privacy: string;
    sent: string;
    failed: string;
  };
};

export type LocalizedLanding = LandingPage & { languageNote: string; ui: LandingUi };
