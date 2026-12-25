import Link from "next/link";
import type { Metadata } from "next";
import { ServiceCard } from "@/components/eternal/cards";
import { ArrowUpRight } from "@/components/eternal/icons";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { formatDate, SITE_UPDATED } from "@/lib/content/dates";
import { servicePages } from "@/lib/content/services";
import { stats } from "@/lib/content/work";
import { breadcrumbs } from "@/lib/jsonld";
import { steps } from "@/lib/landing";
import "../eternal.css";

const title = "Services: AI automation, websites, apps, branding and SEO in Nepal";
const description =
  "Six services from one team in Bhaktapur, Kathmandu Valley: AI automation, web development, app and software development, branding and UI/UX, SEO and social media, and hosting and support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", title, description, url: "/services" },
};

export default function ServicesIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];
  return (
    <PageShell current="services">
      <JsonLd data={breadcrumbs(crumbs)} />
      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <p className="sv-kicker">SERVICES · ONE VISION, MULTIPLE CAPABILITIES</p>
          <h1>AI automation, websites, apps, branding and SEO for businesses in Nepal</h1>
          <p className="lead">
            Six services from one team in Bhaktapur, Kathmandu Valley, so a good idea is not lost between suppliers. We
            have launched {stats.launched} websites and platforms for {stats.brands} brands in Nepal, Australia and the US.
          </p>
          <div className="ctas">
            <Link href="/#book" className="sv-btn">
              Book a free 30-minute call <ArrowUpRight />
            </Link>
            <Link href="/work" className="sv-link">
              See our case studies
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
            Our six services
          </h2>
          <div className="sv-grid-cards sv-grid-3">
            {servicePages.map((s) => (
              <ServiceCard key={s.slug} s={s} />
            ))}
          </div>
          <Link href="/australia" className="sv-link" style={{ marginTop: "32px" }}>
            Based in Australia? See how we work with Australian businesses
          </Link>
        </div>
      </section>

      <section className="sv-section sv-bg-ink" aria-labelledby="how">
        <div className="sv-inner">
          <p className="sv-kicker">PROCESS</p>
          <h2 id="how" className="sv-sec-title">
            How every project works
          </h2>
          <ol className="sv-steps">
            {steps.map((s) => (
              <li key={s.num}>
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
