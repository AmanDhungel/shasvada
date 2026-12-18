/**
 * Blog posts. Body text supports two inline marks: [link text](/href) and **bold**.
 * Every post opens with a short answer, so readers and answer engines get the
 * point before the detail.
 */

import type { ServiceSlug } from "./services";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** e.g. "Websites" */
  topic: string;
  published: string;
  updated: string;
  minutes: number;
  /** The short answer, shown first. */
  answer: string;
  body: Block[];
  services: ServiceSlug[];
  work: string[];
};

export const posts: Post[] = [
  {
    slug: "what-decides-the-cost-of-a-website-in-nepal",
    title: "What decides the cost of a website in Nepal",
    description:
      "Why two website quotes in Nepal can be very different, the six things that set the price, and how to compare quotes fairly before you choose.",
    topic: "Websites",
    published: "2026-12-18",
    updated: "2026-12-18",
    minutes: 6,
    answer:
      "A website's price in Nepal is set mainly by six things: how many pages and how much content, whether it sells or takes bookings, the payments it connects to, the design work, who writes the content, and the care it gets after launch. Two quotes only compare fairly when they cover the same list.",
    body: [
      {
        type: "p",
        text: "Ask three companies in Kathmandu for a website and you can get three quotes that look nothing alike. That is rarely because one of them is dishonest. Usually each one has pictured a different website. This guide explains what actually moves the price, so you can compare quotes on equal terms and pay for what your business needs.",
      },
      { type: "h2", text: "1. Size: pages and content" },
      {
        type: "p",
        text: "A five-page site for a clinic and a site with forty treks, each with its own itinerary, are different jobs. Every page needs a layout, content and checking on phones. Before asking for quotes, list the pages you expect: home, about, each service, contact, and anything else.",
      },
      { type: "h2", text: "2. What the site has to do" },
      {
        type: "p",
        text: "A site that explains your business is the simplest kind. The price rises when the site has to do work for you:",
      },
      {
        type: "ul",
        items: [
          "**Selling online**: a catalogue, cart, stock and an admin panel. [Maa Kali Hardware](/work/maa-kali-hardware) lists more than 12,000 products.",
          "**Bookings or tickets**: time slots that cannot be double-booked, reminders, QR tickets.",
          "**Accounts and dashboards**: logins for customers or staff.",
          "**AI features**: an assistant that answers from your own content, or a quiz that matches customers to products.",
        ],
      },
      { type: "h2", text: "3. Payments and other connections" },
      {
        type: "p",
        text: "Connecting eSewa, Khalti, a card gateway such as Stripe, WhatsApp, Google Maps or your accounting software each adds work, and each needs testing. Ask every company which connections their quote includes.",
      },
      { type: "h2", text: "4. Design: a template or made for you" },
      {
        type: "p",
        text: "A ready-made template is quicker and cheaper. A design made for your brand takes longer and stands out more. Both can be good; the point is to know which one you are being quoted for.",
      },
      { type: "h2", text: "5. Who writes the content" },
      {
        type: "p",
        text: "Text and photos are the most common reason websites launch late. If you will write everything yourself, say so. If you want the company to write, translate or photograph, expect that in the price, and expect a better result.",
      },
      { type: "h2", text: "6. After launch: hosting, updates and support" },
      {
        type: "p",
        text: "Hosting, the domain, security updates, backups and small changes cost something every year. A low build price with nothing after launch often becomes expensive the first time the site breaks. Ask what happens, and what it costs, in year two.",
      },
      { type: "h2", text: "How to compare quotes fairly" },
      {
        type: "ol",
        items: [
          "Write one short brief: your pages, what the site must do, payments, and who supplies the content.",
          "Send the same brief to every company.",
          "Ask each one for a written list of what is included and what is not.",
          "Ask for the yearly cost after launch: hosting, domain and support.",
          "Look at sites they have actually launched, and check that those sites load fast on your phone.",
        ],
      },
      {
        type: "note",
        text: "At Shasvada we give a fixed, written quote after a free 30-minute call, listing what is included, the timeline and the cost after launch. Nothing is charged until you agree. [Book a free call](/#book) or read about our [website design and development](/services/web-development).",
      },
    ],
    services: ["web-development", "hosting-support"],
    work: ["maa-kali-hardware", "trekavdnepal"],
  },
  {
    slug: "why-trekking-websites-get-no-inquiries",
    title: "Why your trekking website gets no inquiries, and how to fix it",
    description:
      "The common reasons trekking and tour company websites in Nepal get visitors but no inquiries, with practical fixes for each.",
    topic: "Travel websites",
    published: "2026-12-18",
    updated: "2026-12-18",
    minutes: 7,
    answer:
      "Most trekking websites lose inquiries for the same few reasons: they are slow on phones, they do not help a traveller choose a route, they hide the next step, and they give no proof that the company is real. Fixing those four usually matters more than a new design.",
    body: [
      {
        type: "p",
        text: "A traveller planning a trek in Nepal compares many companies before writing to one. They are deciding whom to trust with their safety, in a country they may not know. A site that does not answer their questions quickly loses them to the next result in Google.",
      },
      { type: "h2", text: "1. It is slow on a phone" },
      {
        type: "p",
        text: "Many travellers first look on their phone, often on hotel or mobile data. Large photos, sliders and heavy plugins make a page slow to appear, and people leave before it does. Compress images, remove what does not help a traveller decide, and test the site on a mid-range phone.",
      },
      { type: "h2", text: "2. It lists treks but does not help anyone choose" },
      {
        type: "p",
        text: "A list of forty treks is not advice. Visitors want to know which route fits their days, fitness and experience. Give them a way to narrow it down:",
      },
      {
        type: "ul",
        items: [
          "A clear difficulty scale, for example by the highest point each trek reaches.",
          "Filters for number of days, season and difficulty.",
          "A short quiz that suggests routes. On [Trekavdnepal](/work/trekavdnepal), three questions match each visitor to suitable treks and fill in the enquiry form for them.",
        ],
      },
      { type: "h2", text: "3. The next step is hidden or hard" },
      {
        type: "p",
        text: "If the only way to get in touch is a long form at the bottom of a page, many people never send it. Make contact easy everywhere:",
      },
      {
        type: "ul",
        items: [
          "A WhatsApp button on every page. Many travellers prefer it to email.",
          "A short enquiry form: name, email or WhatsApp, route, month and group size.",
          "A clear promise about the reply, such as who replies and how soon.",
        ],
      },
      { type: "h2", text: "4. There is no proof the company is real" },
      {
        type: "p",
        text: "Travellers are rightly careful. Show what makes you trustworthy: your office address, your licence and association memberships, real photos of your guides, and recent reviews with a link to where they were posted, such as Tripadvisor or Google. Stock photos and unnamed testimonials work against you.",
      },
      { type: "h2", text: "5. It answers no questions" },
      {
        type: "p",
        text: "Before booking, people ask about altitude sickness, permits, insurance, the best season and what is included in the price. A page that answers each of those clearly helps the traveller, and gives Google and AI assistants something specific to show when someone asks that question.",
      },
      { type: "h2", text: "6. Google does not know it exists" },
      {
        type: "p",
        text: "Each trek needs its own page with a clear title, such as \"Everest Base Camp Trek, 16 days\". Add your business to Google Maps with a complete [Google Business Profile](/blog/what-a-google-business-profile-is-worth), and make sure your company name is spelt the same way on your site, your profile and every listing.",
      },
      { type: "h2", text: "A quick checklist" },
      {
        type: "ol",
        items: [
          "Open your site on a phone using mobile data. Does the first screen appear within a few seconds?",
          "Can a first-time trekker tell which route suits them in under a minute?",
          "Is WhatsApp one tap away on every page?",
          "Does the site show your address, licence and real reviews?",
          "Does every trek have its own page and title?",
        ],
      },
      {
        type: "note",
        text: "We built [Trekavdnepal](/work/trekavdnepal) around these ideas: a route quiz, an AI trek assistant that hands over to the team on WhatsApp, and a site in eight languages. If your trekking site needs the same, read about our [website development](/services/web-development) or [book a free call](/#book).",
      },
    ],
    services: ["web-development", "ai-automation", "seo-social-media"],
    work: ["trekavdnepal"],
  },
  {
    slug: "what-a-google-business-profile-is-worth",
    title: "What a Google Business Profile is worth to a business in Nepal",
    description:
      "What a Google Business Profile does, why it matters for local businesses in Kathmandu Valley, and how to set one up and keep it working.",
    topic: "Local SEO",
    published: "2026-12-18",
    updated: "2026-12-18",
    minutes: 5,
    answer:
      "A Google Business Profile is free, and it is how your business appears on Google Maps and in local search results. For a local business, a complete profile with accurate details, real photos and recent reviews is often the cheapest way to be found.",
    body: [
      {
        type: "p",
        text: "When someone searches for a service near them, such as \"hardware store Bhaktapur\" or \"trekking company Kathmandu\", Google often shows a map with a few businesses before any website. Those listings come from Google Business Profiles. If you do not have one, or yours is incomplete, you are missing from the part of the page people see first.",
      },
      { type: "h2", text: "What a profile gives you" },
      {
        type: "ul",
        items: [
          "A place on Google Maps, with directions to your door.",
          "Your phone number, opening hours and website in the search results.",
          "Reviews from customers, which other customers read before choosing.",
          "Photos and posts that show what you do.",
        ],
      },
      { type: "h2", text: "How to set it up well" },
      {
        type: "ol",
        items: [
          "Claim or create the profile at business.google.com, then verify it.",
          "Choose the most accurate main category, and add secondary ones only if they are true.",
          "Use your real business name, exactly as it appears on your sign and website.",
          "Add your phone number, opening hours and website. Check them again whenever anything changes.",
          "If customers visit you, show your address. If you travel to customers, set the areas you serve instead.",
          "Upload real photos: the outside, the inside, your team and your work.",
        ],
      },
      { type: "h2", text: "Keep the details the same everywhere" },
      {
        type: "p",
        text: "Google compares the name, address and phone number on your profile with your website and other listings. When they differ, for example an old phone number on the profile, it is less sure the details are right. Pick one version of each and use it everywhere.",
      },
      { type: "h2", text: "Reviews matter most" },
      {
        type: "p",
        text: "A profile with no reviews gives customers, and Google, little to go on. Ask happy customers for a review straight after a good experience, with a direct link. Reply to every review, including the bad ones, politely and briefly. Never buy reviews or write your own: Google removes them and can suspend the profile.",
      },
      { type: "h2", text: "Keep it active" },
      {
        type: "p",
        text: "Add new photos, post updates and offers, and answer the questions people ask on your profile. An active profile shows customers that the business is open and cared for.",
      },
      {
        type: "note",
        text: "We set up and improve Google Business Profiles as part of our [SEO and social media](/services/seo-social-media) work. [Book a free call](/#book) and we will look at yours with you.",
      },
    ],
    services: ["seo-social-media"],
    work: ["ss-store-and-suppliers", "social-media-management"],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
