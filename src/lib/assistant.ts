import { site } from "@/lib/site";

/**
 * The on-page assistant's answers. It is a scripted keyword bot (no AI API,
 * no cost, works offline). Swap `answer` for a call to an AI endpoint later if
 * you want free-form answers.
 *
 * Questions are answered in the browser and never sent to us. Only the
 * "Send an enquiry" step sends anything (components/eternal/assistant-enquiry.tsx).
 */

export type AssistantAction =
  | {
      label: string;
      href: string;
      /** close the chat when followed (in-page links) */
      close?: boolean;
    }
  /** opens the "Send an enquiry" step in the chat */
  | { label: string; enquiry: true };
export type AssistantAnswer = { text: string; actions?: AssistantAction[] };

export const assistantWelcome =
  "Namaste! I'm the Shasvada assistant. What can I help you with today?\nAsk me about AI for your business, our services, prices, our work or booking a free consultation.";

export const assistantSuggestions = [
  "How can AI help my business?",
  "What services do you offer?",
  "How much does a website cost?",
  "Show me your work",
  "Where are you located?",
  "Book a consultation",
];

export function answer(question: string): AssistantAnswer {
  const q = question.trim();
  const c = ` ${q.toLowerCase()} `;
  const wa = site.whatsapp.display;
  const WA = (text?: string): AssistantAction => ({
    label: "Chat on WhatsApp",
    href: site.whatsapp.link(text || `Hi Shasvada, ${q}`),
  });
  // Full paths, so the links work from every page, not just home.
  const go = (label: string, href: string): AssistantAction => ({ label, href, close: true });
  const book = go("Book a free consultation", "/#book");
  const enquire: AssistantAction = { label: "Send an enquiry", enquiry: true };

  // A phone number or email typed into the chat reaches nobody, so say so and offer the step that does.
  if (/\S@\S+\.\S/.test(q) || /(?:\d[\s().-]*){9,}/.test(q))
    return {
      text: "Your details haven't reached our team yet, because what you type here stays in your browser.\nTo have us contact you, press Send an enquiry, check the form and send it.",
      actions: [enquire],
    };

  if (/thank|thanks|dhanyabad/.test(c)) return { text: "You're welcome! Anything else I can help you with?" };
  if (/\b(hi|hello|hey|namaste|namaskar)\b/.test(c) && c.length < 24)
    return {
      text: "Namaste! I'm the Shasvada assistant. Ask me about AI for your business, websites, apps, marketing, prices or booking a free consultation.",
    };
  if (/enquir|inquir|\bquote|quotation|call ?back|leave (a|my|you|our) |get back to me/.test(c))
    return {
      text: "Of course. Press Send an enquiry and leave your name, your WhatsApp number or email, and what you need. A real person will reply.",
      actions: [enquire, book],
    };
  if (/\bai\b|artificial|chatgpt|\bgpt\b|claude|gemini|automat|chatbot|machine learning/.test(c))
    return {
      text: "AI is our top service. We can:\n• Put AI to work in your business: chatbots, automation and smart workflows\n• Train your team to use AI tools safely and well\n• Build AI-powered websites and web apps, like this assistant\nWant to see what AI could do for you? Book a free 30-minute consultation.",
      actions: [book],
    };
  if (/service|offer|what do you do|provide/.test(c))
    return {
      text: "Our top services are AI for your business, AI training for teams, and AI-powered websites and apps.\nWe also build websites, mobile apps and custom software, host on AWS, design brands, and run SEO, social media and ads.",
      actions: [go("See all services", "/services")],
    };
  if (/price|cost|how much|budget|charge|\brate|\bfee|\bnpr\b|\brs\b|cheap|expensive/.test(c))
    return {
      text: "Every project is different, so you get a clear price and timeline before any work starts.\nThe quickest way to a quote is a free 30-minute consultation, or send us an enquiry and we'll reply.",
      actions: [book, enquire],
    };
  if (/book|consult|meeting|appointment|schedule|call me|talk to/.test(c))
    return {
      text: `Easy! Pick a day and time in the booking section on our home page. You'll get a confirmation by email.\nOr message us on WhatsApp: ${wa}.`,
      actions: [go("Pick a time", "/#book"), WA("Hi Shasvada, I'd like to book a free 30-minute consultation.")],
    };
  if (/what'?s happening|whaustralia|\bwha\b|albatross|ticket/.test(c))
    return {
      text: "What's Happening Australia is our biggest case study: a platform for Nepali events, businesses and deals across Australia, with real-time bookings, Stripe ticketing with QR check-in and an analytics dashboard. We also run its Facebook and Instagram, where one carousel reached 200.2K views.",
      actions: [go("See our work", "/work")],
    };
  if (/portfolio|project|client|example|case stud|your work|done before|built/.test(c))
    return {
      text: "We have launched 11 websites and platforms, including Trekavdnepal, What's Happening Australia, Maa Kali Hardware, SS Store and Suppliers, Skippy Education, 365 Migration Hub, DIDVERI and Flyoura.",
      actions: [go("See our work", "/work")],
    };
  if (/where|locat|office|address|bhaktapur|visit/.test(c))
    return {
      text: `Our office is in ${site.address}. We work with clients across Nepal, Australia and America, in person or online.`,
    };
  if (/contact|whatsapp|phone|number|email|reach/.test(c))
    return {
      text: `WhatsApp or call us on ${wa}. It's the fastest way to reach us.${site.email ? `\nYou can also email ${site.email}.` : ""}`,
      actions: [
        WA("Hi Shasvada!"),
        enquire,
        ...(site.email ? [{ label: "Send an email", href: `mailto:${site.email}` }] : []),
      ],
    };
  if (/seo|google|rank|search|maps/.test(c))
    return {
      text: "We get you found on Google: an SEO audit, fixes, local keyword research, content and a strong Google Business Profile so you show up on Maps.",
    };
  if (/social|facebook|instagram|tiktok|\bads?\b|advert|marketing|views|followers|boost/.test(c))
    return {
      text: "We plan, design and run your Facebook, Instagram and TikTok, plus Meta and Google ads with proper tracking.\nOne carousel we made for What's Happening Australia reached 200.2K views.",
    };
  if (/\bapps?\b|mobile|android|\bios\b|software|dashboard|system/.test(c))
    return {
      text: "We build Android and iOS apps, booking systems, dashboards and custom tools around how your business works, with a clickable prototype before development starts.",
    };
  if (/host|server|\baws\b|domain|ssl|maintain|maintenance|backup/.test(c))
    return {
      text: "We host on AWS with backups, security updates and monitoring, so your site stays fast and safe after launch.",
    };
  if (/brand|logo|design|\bui\b|\bux\b/.test(c))
    return {
      text: "We design logos, brand guides, social templates and website and app interfaces, so your business looks as good as the work you do.",
    };
  if (/website|\bsite\b|\bweb\b|landing|e-?commerce|online shop/.test(c))
    return {
      text: "We design and build fast, mobile-first websites and web apps with React, Next.js and Node.js, and we can add AI features like a chat assistant.\nYou approve every page design before we write code.",
    };
  if (/how long|timeline|\bdays?\b|\bweeks?\b|deadline|when can/.test(c))
    return { text: "It depends on the project. We agree a clear timeline before we start and show you demos along the way." };
  if (/name|mean|shasvada|sasvada/.test(c))
    return {
      text: "Shasvada (शास्वद) joins two Sanskrit words: Shasva, eternal, and Daksha, skill. Together: eternal competence, skilled work that lasts.",
    };
  if (/who are you|about|company|team/.test(c))
    return {
      text: "Shasvada Infotech is an AI, software and marketing company from Bhaktapur, Nepal. We help businesses use AI, build their websites and apps, and grow them online.",
    };
  return {
    text: `Good question! I don't have the answer to that one yet.\nSend it to us as an enquiry, or message us on WhatsApp at ${wa}, and a real person will reply.`,
    actions: [enquire, WA(`Hi Shasvada, ${q}`)],
  };
}
