import { z } from "zod";

export const SERVICE_KEYS = [
  "ai",
  "ai-training",
  "website",
  "app",
  "branding",
  "growth",
  "hosting",
  "seo",
  "social",
  "unsure",
] as const;

const trimmed = (max: number) => z.string().trim().max(max);

/** Where an enquiry was written. Stored in messages.source. */
export const MESSAGE_SOURCES = ["contact_form", "chat"] as const;

/** Body of POST /api/contact. Needs a phone/WhatsApp number or an email address (or both). */
export const contactSchema = z
  .object({
    name: trimmed(120).min(1, "Please add your name."),
    business: trimmed(160).optional().default(""),
    phone: trimmed(40)
      .optional()
      .default("")
      .refine((v) => v === "" || v.replace(/\D/g, "").length >= 7, "Please check your WhatsApp or phone number."),
    email: z
      .string()
      .trim()
      .max(200)
      .optional()
      .default("")
      .refine((v) => v === "" || z.email().safeParse(v).success, "Please check your email address."),
    services: z
      .array(z.enum(SERVICE_KEYS, { error: "Please choose from the list of services." }))
      .max(SERVICE_KEYS.length)
      .optional()
      .default([]),
    message: trimmed(4000).optional().default(""),
    source: z.enum(MESSAGE_SOURCES).optional().default("contact_form"),
    /** Honeypot: real people never fill this in. */
    website: z.string().optional().default(""),
  })
  .refine((d) => d.phone !== "" || d.email !== "", {
    message: "Please add an email address or WhatsApp number we can reply to.",
    path: ["phone"],
  });

export type ContactInput = z.infer<typeof contactSchema>;
