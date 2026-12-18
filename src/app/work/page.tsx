import Link from "next/link";
import type { Metadata } from "next";
import { CaseCard } from "@/components/eternal/cards";
import { ArrowUpRight } from "@/components/eternal/icons";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { formatDate, SITE_UPDATED } from "@/lib/content/dates";
import { caseStudies, stats } from "@/lib/content/work";
import { breadcrumbs } from "@/lib/jsonld";
import "../eternal.css";

const title = "Case studies: websites, platforms and social media we have delivered";
const description =
  "Case studies from Shasvada Infotech: Trekavdnepal, What's Happening Australia, Maa Kali Hardware, DIDVERI, Skippy Education and more, each with what we built and a link to the live site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { type: "website", title, description, url: "/work" },
};

export default function WorkIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ];
  return (
    <PageShell current="work">
      <JsonLd data={breadcrumbs(crumbs)} />
      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <p className="sv-kicker">WORK · MADE TO MOVE IDEAS FORWARD</p>
          <h1>Case studies: websites, platforms and social media we have delivered</h1>
          <p className="lead">
            What each client needed, what we built, and a link to the live site so you can check it yourself.
          </p>
          <dl className="sv-facts sv-facts-stats">
            <div>
              <dt>brands served across Nepal, Australia and the US</dt>
              <dd>{stats.brands}</dd>
            </div>
            <div>
              <dt>websites and platforms launched</dt>
              <dd>{stats.launched}</dd>
            </div>
            <div>
              <dt>brands whose social media we run</dt>
              <dd>{stats.social}</dd>
            </div>
            <div>
              <dt>
                views on one carousel, posted <time dateTime={stats.carouselDate}>{formatDate(stats.carouselDate)}</time>
              </dt>
              <dd>{stats.carouselViews}</dd>
            </div>
          </dl>
          <div className="ctas">
            <Link href="/#book" className="sv-btn">
              Book a free 30-minute call <ArrowUpRight />
            </Link>
          </div>
          <p className="sv-updated">
            Updated <time dateTime={SITE_UPDATED}>{formatDate(SITE_UPDATED)}</time>
          </p>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="all">
        <div className="sv-inner">
          <h2 id="all" className="sv-sec-title">
            All {caseStudies.length} case studies
          </h2>
          <div className="sv-grid-cards">
            {caseStudies.map((c) => (
              <CaseCard key={c.slug} cs={c} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand heading="Your project next" />
    </PageShell>
  );
}
