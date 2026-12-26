import type { Metadata } from "next";
import { Breadcrumbs, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { RichText } from "@/components/eternal/rich-text";
import { formatDate } from "@/lib/content/dates";
import { privacy } from "@/lib/content/privacy";
import { breadcrumbs, webPage } from "@/lib/jsonld";
import "../eternal.css";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
  alternates: { canonical: privacy.path },
  openGraph: { title: privacy.h1, description: privacy.description, url: privacy.path },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: privacy.title, path: privacy.path },
];

export default function PrivacyPage() {
  return (
    <PageShell current="privacy" updated={privacy.updated}>
      <JsonLd data={[breadcrumbs(crumbs), webPage({ ...privacy, code: "en" })]} />
      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <h1>{privacy.h1}</h1>
          <p className="lead">{privacy.lead}</p>
          <p className="sv-updated">
            Updated <time dateTime={privacy.updated}>{formatDate(privacy.updated)}</time>
          </p>
        </div>
      </section>
      <div className="sv-section sv-bg-navy">
        <div className="sv-inner">
          <div className="sv-prose">
            <RichText blocks={privacy.body} />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
