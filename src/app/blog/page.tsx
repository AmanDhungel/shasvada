import type { Metadata } from "next";
import { PostCard } from "@/components/eternal/cards";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { formatDate } from "@/lib/content/dates";
import { posts } from "@/lib/content/posts";
import { breadcrumbs } from "@/lib/jsonld";
import "../eternal.css";

const title = "Blog: practical guides for businesses in Nepal going digital";
const description =
  "Plain-language guides from Shasvada Infotech on website costs, getting more enquiries, Google Business Profile, AI and social media for businesses in Nepal.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", title, description, url: "/blog" },
};

export default function BlogIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];
  const sorted = [...posts].sort((a, b) => b.published.localeCompare(a.published));
  const latest = sorted[0]?.updated;
  return (
    <PageShell current="blog" updated={latest}>
      <JsonLd data={breadcrumbs(crumbs)} />
      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <p className="sv-kicker">BLOG · GUIDES</p>
          <h1>Practical guides for businesses in Nepal going digital</h1>
          <p className="lead">
            Short, plain answers to the questions we hear most: what a website costs, why a site gets no enquiries, and
            how to be found on Google.
          </p>
          {latest ? (
            <p className="sv-updated">
              Updated <time dateTime={latest}>{formatDate(latest)}</time>
            </p>
          ) : null}
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="posts">
        <div className="sv-inner">
          <h2 id="posts" className="sv-sec-title">
            Latest guides
          </h2>
          <div className="sv-grid-cards sv-grid-3">
            {sorted.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand heading="Have a question we have not answered?">
        Ask us on a free 30-minute call. You get straight answers, and if you want to go ahead, a fixed, written quote
        before any work starts.
      </CtaBand>
    </PageShell>
  );
}
