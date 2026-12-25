/**
 * Site-wide settings. Everything that may change (WhatsApp number, email,
 * Cal.com link, social links) is read from environment variables so it can be
 * updated in Vercel without touching the code. See .env.example.
 */

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "9779740856998").replace(/\D/g, "");

/** For display, with the country code so people abroad can dial it, e.g. 9779740856998 -> +977 9740856998 */
const whatsappDisplay = whatsappNumber.startsWith("977") ? `+977 ${whatsappNumber.slice(3)}` : `+${whatsappNumber}`;

function clean(value: string | undefined): string | null {
  const v = value?.trim();
  return v ? v : null;
}

export const site = {
  name: "Shasvada Infotech",
  shortName: "Shasvada",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Shasvada Infotech puts AI to work in your business, builds your website and apps, and runs the marketing that brings customers in. Based in Bhaktapur, Kathmandu Valley, Nepal. Your first 30 minutes are free.",
  address: "Radhe Radhe, Bhaktapur, Nepal",
  mapQuery: "Radhe Radhe, Bhaktapur, Nepal",
  whatsapp: {
    number: whatsappNumber,
    display: whatsappDisplay,
    link(text?: string) {
      return `https://wa.me/${whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
    },
  },
  /** Public contact email shown on the site (optional). */
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** e.g. "Sunday to Friday, 10 AM to 6 PM" (optional). */
  officeHours: clean(process.env.NEXT_PUBLIC_OFFICE_HOURS),
  /** Cal.com event: a full URL ("https://cal.com/team/30min") or a path ("team/30min"). Optional. */
  calLink: clean(process.env.NEXT_PUBLIC_CALCOM_LINK),
  calOrigin: clean(process.env.NEXT_PUBLIC_CALCOM_ORIGIN) ?? "https://app.cal.com",
  social: {
    facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    tiktok: clean(process.env.NEXT_PUBLIC_TIKTOK_URL) ?? "https://www.tiktok.com/@shasvadainfotech",
    youtube: clean(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
} as const;


