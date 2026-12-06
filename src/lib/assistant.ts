import { site } from "@/lib/site";

/**
 * The on-page assistant's answers. It is a scripted keyword bot (no AI API,
 * no cost, works offline). Swap `reply` for a call to an AI endpoint later if
 * you want free-form answers.
 */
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

export function reply(question: string): string {
  const q = " " + question.toLowerCase() + " ";
  const has = (re: RegExp) => re.test(q);
  const wa = site.whatsapp.display;

  if (has(/thank|thanks|dhanyabad/)) return "You're welcome! Anything else I can help you with?";
  if (has(/\b(hi|hello|hey|namaste|namaskar)\b/) && q.length < 24)
    return "Namaste! I'm the Shasvada assistant. Ask me about AI for your business, websites, apps, marketing, prices or booking a free consultation.";
  if (has(/\bai\b|artificial|chatgpt|\bgpt\b|claude|gemini|automat|chatbot|machine learning/))
    return "AI is our top service. We can:\n• Put AI to work in your business: chatbots, automation and smart workflows\n• Train your team to use AI tools safely and well\n• Build AI-powered websites and web apps, like this assistant\nWant to see what AI could do for you? Book a free 30-minute consultation in the calendar above.";
  if (has(/service|offer|what do you do|provide/))
    return "Our top services are AI for your business, AI training for teams, and AI-powered websites and apps.\nWe also build websites, mobile apps and custom software, host on AWS, design brands, and run SEO, social media and ads.";
  if (has(/price|cost|how much|budget|charge|\brate|\bfee|\bnpr\b|\brs\b|cheap|expensive/))
    return "Every project is different, so you get a clear price and timeline before any work starts.\nThe quickest way to a quote is a free 30-minute consultation: pick a time in the booking calendar at the top of this page.";
  if (has(/book|consult|meeting|appointment|schedule|call me|talk to/))
    return `Easy! Pick a day and time in the booking calendar at the top of this page, or on our Book page. You'll get a confirmation by email.\nOr message us on WhatsApp: ${wa}.`;
  if (has(/what'?s happening|whaustralia|\bwha\b|albatross|ticket/))
    return "What's Happening Australia is our biggest case study: a platform for Nepali events, businesses and deals across Australia, with real-time bookings, Stripe ticketing with QR check-in and an analytics dashboard. We also run its Facebook and Instagram, where one carousel passed 200,000 views.\nRead the full case study on our Work page.";
  if (has(/portfolio|project|client|example|case stud|your work|done before|built/))
    return "We have launched 10 websites and platforms, including What's Happening Australia, Maa Kali Hardware, SS Store and Suppliers, Skippy Education, 365 Migration Hub, DIDVERI and Flyoura.\nRead the case studies on our Work page.";
  if (has(/where|locat|office|address|bhaktapur|visit/))
    return "Our office is in Radhe Radhe, Bhaktapur, Nepal. We work with clients across Nepal, Australia and America, in person or online.";
  if (has(/contact|whatsapp|phone|number|email|reach/))
    return `WhatsApp or call us on ${wa}. It's the fastest way to reach us.\nYou can also send a message from our Contact page.`;
  if (has(/seo|google|rank|search|maps/))
    return "We get you found on Google: an SEO audit, fixes, local keyword research, content and a strong Google Business Profile so you show up on Maps.";
  if (has(/social|facebook|instagram|tiktok|\bads?\b|advert|marketing|views|followers|boost/))
    return "We plan, design and run your Facebook, Instagram and TikTok, plus Meta and Google ads with proper tracking.\nOne carousel we ran for What's Happening Australia passed 200,000 views.";
  if (has(/\bapps?\b|mobile|android|\bios\b|software|dashboard|system/))
    return "We build Android and iOS apps, booking systems, dashboards and custom tools around how your business works, with a clickable prototype before development starts.";
  if (has(/host|server|\baws\b|domain|ssl|maintain|maintenance|backup/))
    return "We host on AWS with backups, security updates and monitoring, so your site stays fast and safe after launch.";
  if (has(/brand|logo|design|\bui\b|\bux\b/))
    return "We design logos, brand guides, social templates and website and app interfaces, so your business looks as good as the work you do.";
  if (has(/website|\bsite\b|\bweb\b|landing|e-?commerce|online shop/))
    return "We design and build fast, mobile-first websites and web apps with React, Next.js and Node.js, and we can add AI features like a chat assistant.\nYou approve every page design before we write code.";
  if (has(/how long|timeline|\bdays?\b|\bweeks?\b|deadline|when can/))
    return "It depends on the project. We agree a clear timeline before we start and show you demos along the way.";
  if (has(/name|mean|shasvada|sasvada/))
    return "Shasvada (शास्वद) joins two Sanskrit words: Shasva, eternal, and Daksha, skill. Together: eternal competence, skilled work that lasts.";
  if (has(/who are you|about|company|team/))
    return "Shasvada Infotech is an AI, software and marketing company from Bhaktapur, Nepal. We help businesses use AI, build their websites and apps, and grow them online.";
  return `Good question! I don't have the answer to that one yet.\nMessage us on WhatsApp at ${wa} and a real person will reply, or book a free consultation above.`;
}
