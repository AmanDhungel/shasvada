import Link from "next/link";
import type { Metadata } from "next";
import { CaseCard, ServiceCard } from "@/components/eternal/cards";
import { ArrowUpRight } from "@/components/eternal/icons";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { australia as page } from "@/lib/content/australia";
import { formatDate } from "@/lib/content/dates";
import { getServicePage } from "@/lib/content/services";
import { getCaseStudy } from "@/lib/content/work";
import { breadcrumbs, faqPage, webPage } from "@/lib/jsonld";
import { languageAlternates } from "@/lib/languages";
import { site } from "@/lib/site";
import "../eternal.css";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: page.path, languages: languageAlternates },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AU",
    title: page.title,
    description: page.description,
    url: page.path,
    images: "/opengraph-image.png",
  },
};

export default function AustraliaPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Australia", path: page.path },
  ];
  return (
    <PageShell current="services" updated={page.updated}>
      <JsonLd data={[webPage({ ...page, code: "en-AU" }), breadcrumbs(crumbs), faqPage(page.faqs)]} />

      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <p className="sv-kicker">FOR BUSINESSES IN AUSTRALIA</p>
          <h1>{page.h1}</h1>
          <p className="lead">{page.lead}</p>
          <div className="ctas">
            <Link href="/#book" className="sv-btn">
              Book a free 30-minute call <ArrowUpRight />
            </Link>
            <a
              href={site.whatsapp.link(
                "Hi Shasvada, I have a business in Australia and I'd like to talk about a project.",
              )}
              target="_blank"
              rel="noopener"
              className="sv-link"
            >
              Ask on WhatsApp
            </a>
          </div>
          <p className="sv-updated">
            Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
          </p>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="work">
        <div className="sv-inner">
          <p className="sv-kicker">PROOF</p>
          <h2 id="work" className="sv-sec-title">
            Our work in Australia
          </h2>
          <div className="sv-grid-cards">
            {page.work.map((w) => {
              const cs = getCaseStudy(w.slug);
              return cs ? <CaseCard key={w.slug} cs={cs} desc={w.desc} /> : null;
            })}
          </div>
          <Link href="/work" className="sv-link" style={{ marginTop: "32px" }}>
            See all case studies
          </Link>
        </div>
      </section>

      <section className="sv-section sv-bg-ink" aria-labelledby="problems">
        <div className="sv-inner sv-split">
          <div>
            <p className="sv-kicker">WHO IT SUITS</p>
            <h2 id="problems" className="sv-sec-title">
              Is your website losing enquiries?
            </h2>
          </div>
          <div>
            <div className="sv-prose">
              <p>{page.problems.intro}</p>
            </div>
            <ul className="sv-ticks sv-ticks-lg">
              {page.problems.list.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="offers">
        <div className="sv-inner">
          <p className="sv-kicker">WHAT WE DO</p>
          <h2 id="offers" className="sv-sec-title">
            What we can do for you
          </h2>
          <div className="sv-grid-cards sv-grid-3">
            {page.offers.map((o) => {
              const s = getServicePage(o.service);
              return s ? <ServiceCard key={o.service} s={s} title={o.title} desc={o.desc} /> : null;
            })}
          </div>
        </div>
      </section>

      <section className="sv-section sv-bg-ink" aria-labelledby="remote">
        <div className="sv-inner">
          <div className="sv-split">
            <div>
              <p className="sv-kicker">HOW WE WORK</p>
              <h2 id="remote" className="sv-sec-title">
                Working with a team in Nepal
              </h2>
            </div>
            <div className="sv-prose">
              <p>{page.remote}</p>
            </div>
          </div>
          <ol className="sv-steps">
            {page.steps.map((s, i) => (
              <li key={s.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="faq">
        <div className="sv-inner sv-split">
          <div>
            <p className="sv-kicker">FAQ</p>
            <h2 id="faq" className="sv-sec-title">
              Common questions
            </h2>
          </div>
          <div className="sv-faq">
            {page.faqs.map((f, i) => (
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

      <CtaBand heading="Got something in mind? Let's have a chat">
        Book a free 30-minute call. You&apos;ll get a fixed written quote with the plan and timeline, and nothing is
        charged until you agree.
      </CtaBand>
    </PageShell>
  );
}
