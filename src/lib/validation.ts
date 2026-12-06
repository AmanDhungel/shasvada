import { z } from "zod";

export const SERVICE_KEYS = ["ai", "ai-training", "website", "app", "branding", "seo", "social", "unsure"] as const;

const trimmed = (max: number) => z.string().trim().max(max);

/** Body of POST /api/contact */
export const contactSchema = z.object({
  name: trimmed(120).min(1, "Please add your name."),
  business: trimmed(160).optional().default(""),
  phone: trimmed(40).refine(
    (v) => v.replace(/\D/g, "").length >= 7,
    "Please add a phone or WhatsApp number we can reach.",
  ),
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
  /** Honeypot: real people never fill this in. */
  website: z.string().optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
