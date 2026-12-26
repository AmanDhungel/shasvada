import Link from "next/link";
import type { Metadata } from "next";
import { LogoPanel } from "@/components/eternal/cards";
import { ArrowUpRight } from "@/components/eternal/icons";
import { PageReady } from "@/components/eternal/page-ready";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { BreakableEmail } from "@/components/eternal/site-footer";
import { SiteHeader } from "@/components/eternal/site-header";
import type { LandingPage, LandingWork, LocalizedLanding } from "@/lib/content/landing/types";
import { formatDate } from "@/lib/content/dates";
import { getCaseStudy } from "@/lib/content/work";
import { breadcrumbs, webPage } from "@/lib/jsonld";
import { languageAlternates } from "@/lib/languages";
import { site } from "@/lib/site";
import { LandingForm } from "./landing-form";
import { LanguageLinks } from "./language-links";
import { PageLanguage } from "./page-language";

export function landingMetadata(page: LandingPage): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path, languages: languageAlternates },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: page.ogLocale,
      title: page.title,
      description: page.description,
      url: page.path,
      images: "/opengraph-image.png",
    },
  };
}

function WorkCard({ w, more }: { w: LandingWork; more: string }) {
  const cs = getCaseStudy(w.slug);
  if (!cs) return null;
  return (
    <Link href={`/work/${cs.slug}`} hrefLang="en" className="sv-card sv-case-card">
      <LogoPanel cs={cs} />
      <div className="body">
        <h3>{w.title ?? cs.name}</h3>
        <p>{w.desc}</p>
        <span className="more">
          {more} <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

/** Every section between the header and the closing call to action. */
function Sections({ page, bookHref, home }: { page: LandingPage; bookHref: string; home: string }) {
  const { audience, services, worries, work, process, faqs } = page;
  const crumbs = [
    { name: home, path: "/" },
    { name: page.crumb, path: page.path },
  ];
  // Navy and ink take turns, whichever optional sections a page has.
  let n = 0;
  const section = () => `sv-section ${n++ % 2 ? "sv-bg-ink" : "sv-bg-navy"}`;
  return (
    <>
      <JsonLd data={[webPage(page), breadcrumbs(crumbs)]} />

      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <h1>{page.h1}</h1>
          <p className="lead">{page.lead}</p>
          {page.languageNote ? <p className="sv-lang-note">{page.languageNote}</p> : null}
          <div className="ctas">
            <a href={bookHref} className="sv-btn">
              {page.buttons.book} <ArrowUpRight />
            </a>
            <a href={site.whatsapp.link(page.whatsappText)} target="_blank" rel="noopener" className="sv-link">
              {page.buttons.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {audience ? (
        <section className={section()} aria-labelledby="audience">
          <div className="sv-inner sv-split">
            <div>
              <h2 id="audience" className="sv-sec-title">
                {audience.heading}
              </h2>
              {audience.text ? <p className="sv-landing-text">{audience.text}</p> : null}
            </div>
            {audience.list ? (
              <ul className="sv-points">
                {audience.list.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : null}
            {audience.example ? <WorkCard w={audience.example} more={work.readMore} /> : null}
          </div>
        </section>
      ) : null}

      <section className={section()} aria-labelledby="services">
        <div className="sv-inner">
          <h2 id="services" className="sv-sec-title">
            {services.heading}
          </h2>
          <div className="sv-grid-cards sv-grid-3">
            {services.items.map((s, i) => (
              <div key={s.title} className="sv-card sv-service-card sv-card-plain">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {worries ? (
        <section className={section()} aria-labelledby="worries">
          <div className="sv-inner sv-split">
            <h2 id="worries" className="sv-sec-title">
              {worries.heading}
            </h2>
            <dl className="sv-points sv-points-dl">
              {worries.items.map((w) => (
                <div key={w.title}>
                  <dt>{w.title}</dt>
                  <dd>{w.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <section className={section()} aria-labelledby="work">
        <div className="sv-inner">
          <h2 id="work" className="sv-sec-title">
            {work.heading}
          </h2>
          <div className="sv-grid-cards">
            {work.items.map((w) => (
              <WorkCard key={w.slug} w={w} more={work.readMore} />
            ))}
          </div>
          <Link href="/work" hrefLang="en" className="sv-link" style={{ marginTop: "32px" }}>
            {work.seeAll}
          </Link>
        </div>
      </section>

      <section className={section()} aria-labelledby="process">
        <div className="sv-inner">
          <h2 id="process" className="sv-sec-title">
            {process.heading}
          </h2>
          {process.intro ? <p className="sv-landing-text">{process.intro}</p> : null}
          <ol className="sv-steps">
            {process.steps.map((s, i) => (
              <li key={s.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section()} aria-labelledby="faq">
        <div className="sv-inner sv-split">
          <h2 id="faq" className="sv-sec-title">
            {faqs.heading}
          </h2>
          <div className="sv-faq">
            {faqs.items.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** The English page for businesses abroad, inside the site's own header and footer. */
export function EnglishLanding({ page }: { page: LandingPage }) {
  return (
    <PageShell current="services" updated={page.updated}>
      <Sections page={page} bookHref="/#book" home="Home" />
      <CtaBand heading={page.closing.heading}>{page.closing.text}</CtaBand>
    </PageShell>
  );
}

/**
 * A page in another language: header, form and footer are in that language too.
 * The chat assistant and the pop-up tool are left out because they only speak English.
 */
export function LocalizedLandingPage({ page }: { page: LocalizedLanding }) {
  const { ui } = page;
  const book = `${page.path}#contact`;
  const whatsapp = site.whatsapp.link(page.whatsappText);
  return (
    <div id="top" lang={page.code} className="sv-root sv-page sv-landing">
      <PageReady />
      <PageLanguage code={page.code} />
      <SiteHeader
        text={{
          home: page.path,
          links: [
            { id: "home", label: ui.home, href: page.path },
            { id: "services", label: ui.services, href: "/services" },
            { id: "work", label: ui.work, href: "/work" },
            { id: "contact", label: ui.contact, href: book },
          ],
          cta: { label: ui.bookShort, href: book },
          menu: ui.menu,
          close: ui.close,
          nav: ui.mainNav,
        }}
      />
      <main>
        <Sections page={page} bookHref={book} home={ui.home} />
        <section id="contact" className="sv-section sv-bg-navy sv-cta-band" aria-labelledby="cta-heading">
          <div className="sv-inner">
            <h2 id="cta-heading">{page.closing.heading}</h2>
            <p className="lead">{page.closing.text}</p>
            <p className="sv-lang-note">{page.languageNote}</p>
            <LandingForm t={ui.form} source={`shasvada.com${page.path}`} whatsapp={whatsapp} />
          </div>
        </section>
      </main>
      <footer className="sv-footer">
        <div className="sv-foot-cols">
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
            <img src="/brand/lockup-silver.svg" alt="Shasvada Infotech" width={120} height={30} />
            <p>{ui.tagline}</p>
          </div>
          <div>
            <span className="sv-label">{ui.contact}</span>
            <a href={whatsapp} target="_blank" rel="noopener">
              WhatsApp {site.whatsapp.display}
            </a>
            {site.email ? (
              <a href={`mailto:${site.email}`} style={{ overflowWrap: "break-word" }}>
                <BreakableEmail email={site.email} />
              </a>
            ) : null}
            <span className="item" lang="en">
              {site.address}
            </span>
            <Link href="/privacy" hrefLang="en">
              {ui.form.privacy}
            </Link>
          </div>
        </div>
        <LanguageLinks label={ui.languages} current={page.code} />
        <div className="sv-foot-base">
          <span lang="en">© {page.updated.slice(0, 4)} SHASVADA INFOTECH</span>
          <span>
            {ui.updated} <time dateTime={page.updated}>{localDate(page.updated, page.code)}</time>
          </span>
        </div>
      </footer>
    </div>
  );
}

/** "2026-12-25" in the page's own language. Read as UTC so it never shifts with the time zone. */
function localDate(iso: string, code: string): string {
  if (code === "en") return formatDate(iso);
  return new Intl.DateTimeFormat(code, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
