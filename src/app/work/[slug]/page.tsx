import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseCard, LogoPanel } from "@/components/eternal/cards";
import { ArrowUpRight } from "@/components/eternal/icons";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { isAustralianWork } from "@/lib/content/australia";
import { formatDate } from "@/lib/content/dates";
import { getServicePage } from "@/lib/content/services";
import { caseStudies, getCaseStudy } from "@/lib/content/work";
import { breadcrumbs, caseStudy } from "@/lib/jsonld";
import "../../eternal.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

const heading = (name: string, kind: string) => `${name} case study: ${kind.charAt(0).toLowerCase()}${kind.slice(1)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  const path = `/work/${cs.slug}`;
  const title = cs.slug === "social-media-management" ? "Social media management case study" : `${cs.name} case study`;
  return {
    title,
    description: cs.desc,
    alternates: { canonical: path },
    openGraph: { type: "article", title, description: cs.desc, url: path },
  };
}

/** "https://www.trekavdnepal.com/" -> "trekavdnepal.com" */
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();

  const services = cs.services.map(getServicePage).filter((s) => !!s);
  const i = caseStudies.indexOf(cs);
  const more = [1, 2, 3].map((k) => caseStudies[(i + k) % caseStudies.length]);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: cs.name, path: `/work/${cs.slug}` },
  ];
  const h1 = cs.slug === "social-media-management" ? "Social media management for five brands" : heading(cs.name, cs.kind);

  return (
    <PageShell current="work" updated={cs.updated}>
      <JsonLd data={[breadcrumbs(crumbs), caseStudy(cs)]} />

      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <div className="sv-page-hero-cols">
            <div>
              <p className="sv-kicker">CASE STUDY · {cs.sector.toUpperCase()}</p>
              <h1>{h1}</h1>
              <p className="lead">{cs.desc}</p>
              <div className="ctas">
                {cs.url ? (
                  <a href={cs.url} target="_blank" rel="noopener" className="sv-btn">
                    Visit {host(cs.url)} <ArrowUpRight />
                  </a>
                ) : null}
                <Link href="/#book" className={cs.url ? "sv-link" : "sv-btn"}>
                  Book a free call about a project like this
                </Link>
              </div>
              <p className="sv-updated">
                Updated <time dateTime={cs.updated}>{formatDate(cs.updated)}</time>
              </p>
            </div>
            <LogoPanel cs={cs} ratio="4 / 3" priority />
          </div>
          <dl className="sv-facts">
            <div>
              <dt>Client</dt>
              <dd>{cs.slug === "social-media-management" ? "Five brands" : cs.name}</dd>
            </div>
            <div>
              <dt>Sector</dt>
              <dd>{cs.sector}</dd>
            </div>
            <div>
              <dt>What we delivered</dt>
              <dd>{cs.kind}</dd>
            </div>
            {cs.year ? (
              <div>
                <dt>Year</dt>
                <dd>{cs.year}</dd>
              </div>
            ) : null}
            {cs.url ? (
              <div>
                <dt>Live site</dt>
                <dd>
                  <a href={cs.url} target="_blank" rel="noopener">
                    {host(cs.url)}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="brief">
        <div className="sv-inner sv-split">
          <div>
            <p className="sv-kicker">THE BRIEF</p>
            <h2 id="brief" className="sv-sec-title">
              What {cs.slug === "social-media-management" ? "they" : cs.name} needed
            </h2>
          </div>
          <div className="sv-prose">
            <p>{cs.brief}</p>
          </div>
        </div>
      </section>

      <section className="sv-section sv-bg-ink" aria-labelledby="built">
        <div className="sv-inner sv-split">
          <div>
            <p className="sv-kicker">WHAT WE DID</p>
            <h2 id="built" className="sv-sec-title">
              {cs.slug === "social-media-management" ? "The pages we run" : "What we built"}
            </h2>
          </div>
          <ul className="sv-ticks sv-ticks-lg">
            {cs.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {cs.features?.length ? (
        <section className="sv-section sv-bg-navy" aria-labelledby="features">
          <div className="sv-inner">
            <p className="sv-kicker">IN DETAIL</p>
            <h2 id="features" className="sv-sec-title">
              How it works
            </h2>
            <ul className="sv-offers">
              {cs.features.map((f) => (
                <li key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {cs.results ? (
        <section className="sv-section sv-bg-light" aria-labelledby="results">
          <div className="sv-inner">
            <p className="sv-kicker">RESULTS</p>
            <h2 id="results" className="sv-sec-title">
              {cs.results.heading}
            </h2>
            <p className="sv-results-body">{cs.results.body}</p>
            <dl className="sv-figs">
              {cs.results.figures.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <section className="sv-section sv-bg-ink" aria-labelledby="services">
        <div className="sv-inner sv-split">
          <div>
            <p className="sv-kicker">SERVICES USED</p>
            <h2 id="services" className="sv-sec-title">
              Services behind this project
            </h2>
          </div>
          <div>
            <ul className="sv-pills">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`/services/${s.slug}`}>{s.name}</a>
                </li>
              ))}
            </ul>
            {cs.stack?.length ? (
              <>
                <p className="sv-label sv-stack-label">BUILT WITH</p>
                <ul className="sv-pills sv-pills-quiet">
                  {cs.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="more">
        <div className="sv-inner">
          <p className="sv-kicker">MORE WORK</p>
          <h2 id="more" className="sv-sec-title">
            More case studies
          </h2>
          <div className="sv-grid-cards sv-grid-3">
            {more.map((c) => (
              <CaseCard key={c.slug} cs={c} />
            ))}
          </div>
          <Link href="/work" className="sv-link" style={{ marginTop: "32px" }}>
            See all {caseStudies.length} case studies
          </Link>
          {isAustralianWork(cs.slug) ? (
            <p style={{ margin: "20px 0 0" }}>
              <Link href="/australia" className="sv-link">
                More about our work with Australian businesses
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand heading="Want something like this?" />
    </PageShell>
  );
}
