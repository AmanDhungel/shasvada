import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseCard, PostCard, ServiceCard } from "@/components/eternal/cards";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { RichText } from "@/components/eternal/rich-text";
import { formatDate } from "@/lib/content/dates";
import { getPost, posts } from "@/lib/content/posts";
import { getServicePage } from "@/lib/content/services";
import { getCaseStudy } from "@/lib/content/work";
import { article, breadcrumbs } from "@/lib/jsonld";
import "../../eternal.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: path,
      publishedTime: post.published,
      modifiedTime: post.updated,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const services = post.services.map(getServicePage).filter((s) => !!s);
  const work = post.work.map(getCaseStudy).filter((c) => !!c);
  const more = posts.filter((p) => p.slug !== post.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <PageShell current="blog" updated={post.updated}>
      <JsonLd data={[breadcrumbs(crumbs), article(post)]} />
      <article>
        <header className="sv-page-hero sv-post-hero">
          <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
          <div className="sv-inner">
            <Breadcrumbs items={crumbs} />
            <p className="sv-kicker">{post.topic.toUpperCase()} · {post.minutes} MIN READ</p>
            <h1>{post.title}</h1>
            <p className="sv-byline">
              By the Shasvada Infotech team, Bhaktapur · Published{" "}
              <time dateTime={post.published}>{formatDate(post.published)}</time>
              {post.updated !== post.published ? (
                <>
                  {" "}
                  · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </>
              ) : null}
            </p>
          </div>
        </header>

        <div className="sv-section sv-bg-navy">
          <div className="sv-inner sv-article">
            <aside className="sv-answer" aria-label="Short answer">
              <p className="sv-label">THE SHORT ANSWER</p>
              <p>{post.answer}</p>
            </aside>
            <div className="sv-prose">
              <RichText blocks={post.body} />
            </div>
          </div>
        </div>
      </article>

      {services.length ? (
        <section className="sv-section sv-bg-ink" aria-labelledby="help">
          <div className="sv-inner">
            <p className="sv-kicker">HOW WE CAN HELP</p>
            <h2 id="help" className="sv-sec-title">
              Related services
            </h2>
            <div className="sv-grid-cards sv-grid-3">
              {services.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {work.length ? (
        <section className="sv-section sv-bg-navy" aria-labelledby="examples">
          <div className="sv-inner">
            <p className="sv-kicker">EXAMPLES</p>
            <h2 id="examples" className="sv-sec-title">
              Case studies mentioned in this guide
            </h2>
            <div className="sv-grid-cards sv-grid-3">
              {work.map((c) => (
                <CaseCard key={c.slug} cs={c} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {more.length ? (
        <section className="sv-section sv-bg-ink" aria-labelledby="more">
          <div className="sv-inner">
            <p className="sv-kicker">KEEP READING</p>
            <h2 id="more" className="sv-sec-title">
              More guides
            </h2>
            <div className="sv-grid-cards sv-grid-3">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </PageShell>
  );
}
