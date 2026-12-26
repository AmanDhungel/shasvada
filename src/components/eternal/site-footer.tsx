import Link from "next/link";
import { servicePages } from "@/lib/content/services";
import { formatDate, SITE_UPDATED } from "@/lib/content/dates";
import { site } from "@/lib/site";
import { LanguageLinks } from "@/components/landing/language-links";

/** An email address that may wrap before the "@" rather than mid-word. */
export function BreakableEmail({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at <= 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}

export function socialLinks() {
  return [
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
    { label: "TikTok", href: site.social.tiktok },
    { label: "YouTube", href: site.social.youtube },
  ].filter((s): s is { label: string; href: string } => !!s.href);
}

/** The footer shared by every page: the SHASVADA wordmark, links, contact details and the last-updated date. */
export function SiteFooter({ updated = SITE_UPDATED, reveal = true }: { updated?: string; reveal?: boolean }) {
  const socials = socialLinks();
  const year = Number(SITE_UPDATED.slice(0, 4));

  return (
    <footer id="footer" className="sv-footer" data-reveal={reveal ? "" : undefined}>
      <div aria-hidden="true" className="sv-wm-solid sv-wm">
        <span>
          <span className="sv-d-only">SHASVADA</span>
          <span className="sv-m-only">SHAS</span>
        </span>
      </div>
      <div aria-hidden="true" className="sv-wm-solid sv-wm sv-m-only" style={{ height: "auto", lineHeight: 0.92 }}>
        VADA
      </div>
      <div className="sv-foot-cols sv-fade">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
          <img src="/brand/lockup-silver.svg" alt="Shasvada Infotech" width={120} height={30} />
          <p>Eternal competence. AI, software, design and marketing from Bhaktapur, Kathmandu Valley, Nepal.</p>
        </div>
        <nav aria-label="Footer" className="narrow">
          <span className="sv-label">NAVIGATE</span>
          <Link href="/">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/work">Work</Link>
          <Link href="/australia">Australia</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <nav aria-label="Services" className="wide">
          <span className="sv-label">SERVICES</span>
          {servicePages.map((s) => (
            <a key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </a>
          ))}
        </nav>
        <div className="wide">
          <span className="sv-label">CONTACT</span>
          <a href={site.whatsapp.link()} target="_blank" rel="noopener">
            WhatsApp {site.whatsapp.display}
          </a>
          {site.email ? (
            <a href={`mailto:${site.email}`} style={{ overflowWrap: "break-word" }}>
              <BreakableEmail email={site.email} />
            </a>
          ) : null}
          <span className="item">{site.address}</span>
        </div>
        {socials.length ? (
          <nav aria-label="Social" className="narrow">
            <span className="sv-label">FOLLOW</span>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener">
                {s.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
      <LanguageLinks />
      <div className="sv-foot-base">
        <span>© {year} SHASVADA INFOTECH</span>
        <span>
          UPDATED <time dateTime={updated}>{formatDate(updated).toUpperCase()}</time>
        </span>
        <span>
          <span className="sv-d-only">27.6710° N, 85.4298° E</span>
          <span className="sv-m-only">27.67°N 85.43°E</span>
        </span>
      </div>
    </footer>
  );
}
