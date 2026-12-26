/**
 * One page per service. Headings name the service and the place, so search and
 * answer engines can tell what each page is about; the design's slogans stay on
 * the home page as supporting lines.
 */

import { SERVICES_UPDATED, SITE_UPDATED } from "./dates";

export type ServiceSlug =
  | "ai-automation"
  | "web-development"
  | "app-development"
  | "branding-ui-ux"
  | "seo-social-media"
  | "hosting-support"
  | "ai-training"
  | "ai-websites"
  | "social-media-marketing";

export type Faq = { q: string; a: string };

/** A section only one service needs, such as "Ads you can measure". */
export type ExtraSection = {
  place: "first" | "after-offers" | "after-who";
  kicker: string;
  heading: string;
  intro: string[];
  items?: { title: string; desc: string }[];
  note?: string;
  link?: { href: string; label: string };
};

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
  /** A closer match for some readers, linked under the intro. */
  seeAlso?: { text: string; slug: ServiceSlug };
  /** Replaces "What our ... service includes". */
  offersHeading?: string;
  offers: { title: string; desc: string }[];
  extras?: ExtraSection[];
  /** Who it suits, in plain terms. */
  forWho: string[];
  faqs: Faq[];
  /** Case-study slugs to show as proof. */
  work: string[];
  /** Blog posts worth reading next. */
  posts: string[];
  /** False when the design, build and launch steps do not describe the work. */
  showProcess?: boolean;
  /** Replaces the closing call to action. */
  closing?: { heading: string; text: string };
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
    seeAlso: { text: "Want your team to use AI tools themselves?", slug: "ai-training" },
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
      { title: "AI training for your team", desc: "Hands-on workshops for owners and staff." },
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
    updated: SERVICES_UPDATED,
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
    seeAlso: {
      text: "Want a site that answers questions and matches visitors to the right option?",
      slug: "ai-websites",
    },
    offers: [
      {
        title: "Business websites",
        desc: "Clear, fast sites that explain what you do and turn visitors into enquiries.",
      },
      {
        title: "Online stores",
        desc: "Catalogues, carts and checkout with eSewa or Stripe, and an admin panel your team can use.",
      },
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
      {
        q: "How much does a website cost in Nepal?",
        a: `${quoteAnswer} Our guide on what decides the cost of a website explains what moves the price up or down.`,
      },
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
    updated: SERVICES_UPDATED,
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
      {
        title: "Verification and compliance flows",
        desc: "Secure, recorded checks and review flows, as we built for DIDVERI.",
      },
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
      {
        title: "Logo and identity",
        desc: "A logo, colours and type that work at every size, from a favicon to a sign.",
      },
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
    name: "SEO and Google Maps",
    h1: "SEO and Google Business Profile in Nepal",
    title: "SEO and Google Maps for businesses in Nepal",
    description:
      "Get found when customers search. Website SEO, local keyword research and Google Business Profile setup from Shasvada Infotech in Bhaktapur, Nepal.",
    lead: "Get found when customers search. We fix your website's SEO and set up your Google Business Profile, so people nearby can find you on Google and on the map.",
    intro: [
      "When people nearby need what you sell, many of them look on Google first, and that includes the map. They choose from the businesses whose details are accurate and whose pages answer their question.",
      "We set up and improve your Google Business Profile, find out what your customers type into Google, and fix your website so its pages match.",
    ],
    seeAlso: { text: "Looking for posts and ads instead?", slug: "social-media-marketing" },
    offers: [
      {
        title: "Search engine optimisation",
        desc: "Page titles, headings, structured data, content and technical fixes.",
      },
      {
        title: "Google Maps and Business Profile",
        desc: "A complete, accurate profile, photos, posts and a plan for reviews.",
      },
      {
        title: "Local keyword research",
        desc: "What people in your area type into Google, and which of your pages should answer it.",
      },
    ],
    forWho: [
      "Local businesses that do not appear on Google Maps",
      "Websites that get few visitors from Google",
      "Businesses that want calls and visits from people nearby",
    ],
    faqs: [
      {
        q: "Is a Google Business Profile worth it?",
        a: "For most local businesses, yes. It is free, and it is how you appear on Google Maps. Our guide on what a Google Business Profile is worth explains how to set one up well.",
      },
      { q: "How much does SEO cost?", a: quoteAnswer },
    ],
    work: ["ss-store-and-suppliers"],
    posts: ["what-a-google-business-profile-is-worth", "why-trekking-websites-get-no-inquiries"],
    img: "/eternal/opened.webp",
    updated: SERVICES_UPDATED,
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
      {
        title: "Backups and security",
        desc: "Regular backups, SSL certificates and protection against common attacks.",
      },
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
  {
    slug: "ai-training",
    num: "07",
    name: "AI training",
    h1: "AI training for business teams in Nepal",
    title: "AI training for business teams in Nepal",
    description:
      "Hands-on AI workshops for owners and staff in Nepal. Learn to use ChatGPT, Claude and Gemini safely, on your own work. First call is free.",
    lead: "We teach owners and staff to use ChatGPT, Claude and Gemini on the work they already do, and to use them safely.",
    intro: [
      "A list of AI tools doesn't change anyone's day. In our workshops, your team brings its real tasks and works through them with us.",
    ],
    offersHeading: "What your team will practise",
    offers: [
      { title: "Writing", desc: "Emails, notices, proposals and product descriptions." },
      { title: "Customer replies", desc: "Clear answers to the questions you get every week." },
      { title: "Research", desc: "Finding and comparing information, then checking it." },
      { title: "Marketing", desc: "Post ideas, captions and first drafts." },
      { title: "Daily admin", desc: "Notes, summaries and routine documents." },
    ],
    extras: [
      {
        place: "after-offers",
        kicker: "THE WORKSHOP",
        heading: "What the workshop includes",
        intro: [],
        items: [
          { title: "Built around your industry", desc: "The examples come from your kind of business." },
          { title: "Hands-on practice", desc: "People work on their own tasks, not on a demonstration." },
          { title: "Prompt templates", desc: "Your team keeps a set to use again." },
          {
            title: "Safe use",
            desc: "What never to paste into an AI tool, and how to check an answer before you rely on it.",
          },
          { title: "Follow-up session", desc: "Time for questions once people have used the tools at work." },
        ],
      },
    ],
    forWho: [
      "Owners who want to save time without hiring",
      "Teams where some people use AI already and others haven't started",
      "Businesses that want clear rules on privacy before staff use these tools",
    ],
    faqs: [
      {
        q: "Does my team need technical skills?",
        a: "No. If your team can use email and a web browser, they can take part.",
      },
      {
        q: "Which AI tools do you teach?",
        a: "ChatGPT, Claude and Gemini. On the free call we'll work out which suits your work.",
      },
      {
        q: "Is it safe to put company information into AI tools?",
        a: "Some of it, and some never. We cover what to keep out, and how to check what the tool gives you back.",
      },
      { q: "Can you train us online?", a: "Yes. We work with clients online or in person." },
      {
        q: "What does it cost?",
        a: "It depends on your team and what you want to cover. You get a fixed, written quote after a free 30-minute call, and nothing is charged until you agree.",
      },
    ],
    work: [],
    posts: [],
    showProcess: false,
    closing: {
      heading: "Tell us what your team does all day",
      text: "On a free 30-minute call, we'll work out which tasks AI can help with and what to cover first.",
    },
    img: "/eternal/plan-view.webp",
    updated: SERVICES_UPDATED,
  },
  {
    slug: "ai-websites",
    num: "08",
    name: "AI-powered websites",
    h1: "Websites and web apps with AI built in",
    title: "AI-powered websites and web apps in Nepal",
    description:
      "Websites and web apps with an AI assistant, smart search and matching built in. See the one we built for Trekavdnepal, then book a free call.",
    lead: "Your website can answer questions at midnight, match a visitor to the right service, and send your team an enquiry with the details already filled in.",
    intro: [],
    offersHeading: "What we can build in",
    offers: [
      {
        title: "An assistant that knows your business",
        desc: "It answers from your own services, prices and policies.",
      },
      {
        title: "Smart search",
        desc: "Visitors find the right product or page even when they don't know its name.",
      },
      {
        title: "Recommendations and matching",
        desc: "A few questions lead to the service, product or route that fits.",
      },
      { title: "Enquiries that arrive complete", desc: "Details go to your WhatsApp or email." },
      { title: "Content tools for your team", desc: "Help with drafting pages and product text." },
    ],
    extras: [
      {
        place: "first",
        kicker: "PROOF",
        heading: "See it working: Trekavdnepal",
        intro: [
          "Trekavdnepal runs treks and expeditions from Kathmandu for travellers from abroad. We built its website with three features that do part of the team's work.",
        ],
        items: [
          {
            title: "A trek assistant",
            desc: "It answers from the company's own routes, then hands the visitor to the team on WhatsApp.",
          },
          {
            title: "A three-question quiz",
            desc: "It matches fitness, age and highest altitude reached to suitable routes, and fills in the enquiry form.",
          },
          { title: "Help with the message", desc: "Visitors can draft their enquiry with AI before they send it." },
        ],
        note: "The assistant says plainly that its answers are a starting point and that the Kathmandu team confirms every itinerary.",
        link: { href: "/work/trekavdnepal", label: "Read the Trekavdnepal case study" },
      },
      {
        place: "after-who",
        kicker: "DO YOU NEED IT?",
        heading: "An ordinary website or an AI-powered one?",
        intro: [
          "Start with an ordinary website if you have a few services and a few enquiries a week. AI is worth adding when people keep asking the same things, or can't work out which option suits them.",
          "We'll tell you on the free call if you don't need it.",
        ],
        link: { href: "/services/web-development", label: "More about ordinary websites" },
      },
    ],
    forWho: [
      "Businesses that answer the same questions every day",
      "Companies with many products, routes or services to choose from",
      "Teams that get enquiries at night or from other time zones",
    ],
    faqs: [
      {
        q: "Can you add AI to the website I already have?",
        a: "Often, yes. We review your site first and tell you whether to add to it or rebuild it.",
      },
      {
        q: "What if the assistant doesn't know the answer?",
        a: "It passes the question to your team. We limit it to your own content, and it tells visitors that a person confirms anything important.",
      },
      {
        q: "What do you build with?",
        a: "React, Next.js and Node.js. We can host the site, monitor it and keep improving it after launch.",
      },
      {
        q: "What does it cost?",
        a: "It depends on what you want the site to do. You get a fixed, written quote after a free 30-minute call, and nothing is charged until you agree.",
      },
    ],
    work: [],
    posts: ["why-trekking-websites-get-no-inquiries"],
    closing: {
      heading: "Which question do you answer most?",
      text: "Tell us on a free 30-minute call, and we'll show you how your website could answer it.",
    },
    img: "/eternal/side.webp",
    updated: SERVICES_UPDATED,
  },
  {
    slug: "social-media-marketing",
    num: "09",
    name: "Social media and ads",
    h1: "Social media management and ads in Nepal",
    title: "Social media management and ads in Nepal",
    description:
      "We plan, design and post for Facebook, Instagram and TikTok, and run Meta and Google ads you can track. We manage social media for five brands.",
    lead: "We plan, design and post your content on Facebook, Instagram and TikTok, and we run ads that show you what your money brought in.",
    intro: [],
    offersHeading: "Your pages, every month",
    offers: [
      { title: "A content calendar", desc: "You see what goes out and when." },
      { title: "Post designs", desc: "Every post looks like your brand." },
      { title: "Posting", desc: "We publish on Facebook, Instagram and TikTok." },
      { title: "A monthly report", desc: "What worked, what didn't and what we'll change." },
    ],
    extras: [
      {
        place: "first",
        kicker: "PROOF",
        heading: "Five brands trust us with their pages",
        intro: [
          "We run social media for What's Happening Australia, Skippy Education, Bamboo Home Support, Bamboo Nursing and NavigateWell.",
          "One carousel we made for What's Happening Australia, posted on 2 November 2026, reached 200.2K views and 877 interactions in the days after posting.",
        ],
        link: { href: "/work/social-media-management", label: "See the social media case study" },
      },
      {
        place: "after-offers",
        kicker: "ADS",
        heading: "Ads you can measure",
        intro: [
          "Boosting a post gets it seen. An ad campaign is built around what you want people to do next, such as send a message or place an order.",
        ],
        items: [
          { title: "Meta ads", desc: "Facebook and Instagram campaigns aimed at the customers you want." },
          { title: "Google ads", desc: "Shown to people who are already searching for what you sell." },
          {
            title: "Tracking",
            desc: "We set up the pixel and conversion tracking, so you can see which ads bring enquiries.",
          },
        ],
        note: "What you spend on the ads themselves is separate from our fee.",
      },
    ],
    forWho: [
      "Businesses whose pages have gone quiet",
      "Owners who boost posts and can't tell what came of it",
      "Brands that want one team for posts, design and ads",
    ],
    faqs: [
      {
        q: "Can I have the posts without the ads?",
        a: "Yes. You can take the monthly posting, the ads or both.",
      },
      {
        q: "Should I choose social media or SEO first?",
        a: "If people already search for what you sell, start with SEO and Google Maps. If they need to see it first, start with social media.",
      },
      {
        q: "How many views will my posts get?",
        a: "Nobody can promise a number. The monthly report shows what each post reached, so we can do more of what works.",
      },
      {
        q: "What does it cost?",
        a: "It depends on how much you want us to run. You get a fixed, written quote after a free 30-minute call, and nothing is charged until you agree. Ad spend is extra.",
      },
    ],
    work: [],
    posts: [],
    showProcess: false,
    closing: {
      heading: "When did you last post?",
      text: "Book a free 30-minute call. We'll look at your pages with you and suggest where to start.",
    },
    img: "/eternal/opened.webp",
    updated: SERVICES_UPDATED,
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug);
}
