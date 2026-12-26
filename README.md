# Shasvada Infotech website

The Shasvada Infotech website: Next.js 16 front end and back end, Supabase (PostgreSQL) database, Resend email, Cal.com bookings. Ready to deploy on Vercel.

| Part | What it does | Where |
| --- | --- | --- |
| Pages | Home, Services, Work, the What's Happening Australia case study, Contact, Book, 404 | `src/app/**/page.tsx` |
| Contact form | Saves each message to the database and emails it to you, plus a thank-you email to the sender | `src/components/contact-form.tsx`, `src/app/api/contact/route.ts` |
| Bookings | Cal.com calendar on the home page and on `/book`. A webhook emails you about every booking, reschedule and cancellation. Bookings are not saved in the database | `src/components/cal-embed.tsx`, `src/app/api/webhooks/calcom/route.ts` |
| Admin inbox | `/admin`: password-protected list of messages, with status buttons | `src/app/admin` |
| Assistant | The chat window (scripted answers, no AI costs). Its "Send an enquiry" step sends the visitor's details like the contact form does. Nothing else typed there leaves the browser | `src/components/eternal/assistant-dock.tsx`, `src/components/eternal/assistant-enquiry.tsx`, `src/lib/assistant.ts` |
| Deleting old messages | Once a day, form messages more than 12 months old are deleted for good | `vercel.json`, `src/app/api/cron/delete-old-messages/route.ts` |
| Privacy page | `/privacy`: what the site collects. Update it when the forms or tools change | `src/lib/content/privacy.ts` |
| Database schema | `messages` table, and `bookings`, which is no longer filled | `src/lib/db/schema.ts`, SQL in `drizzle/` |
| Settings | WhatsApp number, email, Cal.com link, social links (all from environment variables) | `src/lib/site.ts`, `.env.example` |

The WhatsApp number is **9740856998** (`NEXT_PUBLIC_WHATSAPP_NUMBER=9779740856998`). To change it later, update that variable in Vercel and redeploy. You don't need to edit any code.

---

## 1. Run it on your computer

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local      # then fill in the values you have
npm run dev                     # http://localhost:3000
```

Everything is optional at first. Without a database the contact form still emails you, and without Cal.com the booking card shows a "Book on WhatsApp" button.

## 2. Database: Supabase

1. Create a project at [supabase.com](https://supabase.com). Pick the **Mumbai (ap-south-1)** region, which is closest to Nepal.
2. Open **Connect** and copy two connection strings, putting your database password into each:
   - **Transaction pooler** (port **6543**): use it as `DATABASE_URL`. The website uses this one.
   - **Session pooler** (port **5432**): use it as `DIRECT_DATABASE_URL`. Only the migration command uses this one.
3. Create the tables, using one of these two methods:
   - From your computer: `npm run db:migrate`
   - Or in Supabase → **SQL Editor**, paste and run `drizzle/0000_init.sql`.

Row Level Security is switched on for both tables and there are no policies. Supabase's public API keys therefore can't read your messages. The website reaches the data only from the server through `DATABASE_URL`.

To change the schema, edit `src/lib/db/schema.ts`, then run `npm run db:generate` (it writes a new SQL file to `drizzle/`) and `npm run db:migrate`. `npm run db:studio` opens a table browser.

## 3. Email: Resend

1. Sign up at [resend.com](https://resend.com) and go to **Domains**. Add your domain, then add the DNS records it shows at your domain provider.
2. Create an API key and set it as `RESEND_API_KEY`.
3. Set the following:
   - `RESEND_FROM_EMAIL`: a sender on that domain, e.g. `Shasvada Infotech <hello@your-domain.com>`.
   - `CONTACT_TO_EMAIL`: where new enquiries and booking alerts go. Separate several addresses with commas.

Until your domain is verified, you can test with `RESEND_FROM_EMAIL=Shasvada <onboarding@resend.dev>`. Resend then only delivers to the email you signed up with.

Messages are saved first and emailed after the reply to the visitor, so a slow email never blocks the form. If an email fails, the admin inbox shows "Email notification was not sent" on that message.

## 4. Bookings: Cal.com

1. At [cal.com](https://cal.com), create an event type, e.g. "Free consultation", 30 minutes, with Google Meet or a phone call as the location. Add a **phone number** question to the booking form so you can reach people on WhatsApp.
2. Set `NEXT_PUBLIC_CALCOM_LINK` to the part after `cal.com/`, e.g. `shasvada/free-consultation`.
3. Set up the webhook so the site emails you about bookings:
   1. Go to Cal.com → **Settings → Developer → Webhooks → New**.
   2. Subscriber URL: `https://YOUR-DOMAIN/api/webhooks/calcom`
   3. Secret: any long random string. Put the same value in `CALCOM_WEBHOOK_SECRET`.
   4. Events: Booking created, Booking rescheduled, Booking cancelled.
   5. Press **Ping test**, which should answer 200.

Cal.com sends the confirmation and reminder emails to your visitor. The site also emails you through Resend for every new booking, reschedule or cancellation.

## 5. Admin inbox

1. Set `ADMIN_PASSWORD`.
2. Set `ADMIN_SESSION_SECRET` to at least 32 random characters. You can generate one with `openssl rand -hex 32`.
3. Open `/admin`.

You'll see the messages, a WhatsApp link for each person, and buttons to mark them replied or archived. Sessions last 7 days.

## 6. Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. The framework is detected as Next.js automatically.
3. Add every variable from `.env.example` under **Settings → Environment Variables**, and set `NEXT_PUBLIC_SITE_URL` to your real address.
4. Deploy. Then add your domain under **Settings → Domains**.
5. Under **Settings → Functions**, set the function region to **Mumbai (bom1)** so it sits next to the Supabase database.

Variables that start with `NEXT_PUBLIC_` are built into the pages. After changing one, redeploy.

## Content still to fill in

- **Prices:** the Services page shows "Free quote after your consultation". Edit the price lines in `src/app/services/page.tsx` when you have prices.
- **Email and office hours:** set `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_OFFICE_HOURS`. These rows only appear on the Contact page and in the footer once they're set.
- **Social links:** set `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_TIKTOK_URL` and `NEXT_PUBLIC_YOUTUBE_URL`. A link only appears in the footer once it's set.
- **Tech stacks:** the 365 Migration Hub and Deswits cards on the Work page have no stack chips. Add them in `src/app/work/page.tsx`.
- **Client logos:** these are in `public/logos`. Replace the Maa Kali Hardware and SS Store files with official ones when you have them.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / run it |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript checks |
| `npm run format` | Prettier |
| `npm run db:generate` / `db:migrate` / `db:studio` | Drizzle migrations and table browser |

## API

`POST /api/contact` accepts JSON in this shape:

```json
{ "name": "Sita", "business": "Sita Store", "phone": "98XXXXXXXX", "email": "sita@example.com",
  "services": ["ai", "website"], "message": "..." }
```

- `services` accepts `ai`, `ai-training`, `website`, `app`, `branding`, `seo`, `social`, `unsure`.
- `source` is optional: `chat` for enquiries from the chat assistant, otherwise `contact_form`. Chat enquiries are labelled in the email and in `/admin`.
- Responses: `{ "ok": true }` on success, `422` for a validation error and `429` when rate-limited (5 messages per 10 minutes per visitor).

`POST /api/webhooks/calcom` is called by Cal.com and is signed with `CALCOM_WEBHOOK_SECRET` (`x-cal-signature-256`).

`GET /api/cron/delete-old-messages` is called once a day by Vercel (see `vercel.json`) and deletes form messages more than 12 months old. If you set `CRON_SECRET` in Vercel, only Vercel can call it.

## Notes

- Fonts (Montserrat, Inter, Tiro Devanagari Sanskrit) are self-hosted from `src/app/fonts` (SIL Open Font License).
- Built with Next.js 16 Cache Components. Pages are prerendered, and `/admin` streams its data at request time.
- `src/proxy.ts` (formerly called middleware) guards `/admin`, and every admin action checks the session again on the server.
