import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CaseCard, PostCard, ServiceCard } from "@/components/eternal/cards";
import { ArrowUpRight } from "@/components/eternal/icons";
import { Breadcrumbs, CtaBand, JsonLd, PageShell } from "@/components/eternal/page-shell";
import { midSentence } from "@/components/eternal/text";
import { formatDate } from "@/lib/content/dates";
import { getPost } from "@/lib/content/posts";
import { getServicePage, servicePages } from "@/lib/content/services";
import { getCaseStudy } from "@/lib/content/work";
import { breadcrumbs, faqPage, service } from "@/lib/jsonld";
import { steps } from "@/lib/landing";
import { site } from "@/lib/site";
import "../../eternal.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  if (!page) return {};
  const path = `/services/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: { type: "website", title: page.title, description: page.description, url: path },
  };
}

export default async function ServicePageRoute({ params }: Props) {
  const page = getServicePage((await params).slug);
  if (!page) notFound();

  const work = page.work.map(getCaseStudy).filter((c) => !!c);
  const posts = page.posts.map(getPost).filter((p) => !!p);
  const others = servicePages.filter((s) => s.slug !== page.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.name, path: `/services/${page.slug}` },
  ];

  return (
    <PageShell current="services" updated={page.updated}>
      <JsonLd data={[breadcrumbs(crumbs), service(page), faqPage(page.faqs)]} />

      <section className="sv-page-hero">
        <div aria-hidden="true" className="sv-hero-grid sv-amb-grid" />
        <div className="sv-inner">
          <Breadcrumbs items={crumbs} />
          <div className="sv-page-hero-cols">
            <div>
              <p className="sv-kicker">SERVICE {page.num} · KATHMANDU VALLEY, NEPAL</p>
              <h1>{page.h1}</h1>
              <p className="lead">{page.lead}</p>
              <div className="ctas">
                <Link href="/#book" className="sv-btn">
                  Book a free 30-minute call <ArrowUpRight />
                </Link>
                <a
                  href={site.whatsapp.link(`Hi Shasvada, I'd like to talk about ${midSentence(page.name)}.`)}
                  target="_blank"
                  rel="noopener"
                  className="sv-link"
                >
                  Ask on WhatsApp
                </a>
              </div>
              {work.length ? (
                <p className="sv-proof">
                  Recent work:{" "}
                  {work.slice(0, 3).map((c, i) => (
                    <span key={c.slug}>
                      {i ? ", " : ""}
                      <a href={`/work/${c.slug}`}>{c.name}</a>
                    </span>
                  ))}
                  .
                </p>
              ) : null}
              <p className="sv-updated">
                Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
              </p>
            </div>
            <div aria-hidden="true" className="sv-page-hero-art">
              <Image src={page.img} alt="" width={1000} height={1000} sizes="(max-width: 760px) 60vw, 34vw" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="sv-section sv-bg-navy" aria-labelledby="what">
        <div className="sv-inner">
          <div className="sv-split">
            <div>
              <p className="sv-kicker">WHAT WE DO</p>
              <h2 id="what" className="sv-sec-title">
                What our {midSentence(page.name)} service includes
              </h2>
            </div>
            <div className="sv-prose">
              {page.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="sv-offers">
            {page.offers.map((o) => (
              <li key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sv-section sv-bg-ink" aria-labelledby="who">
        <div className="sv-inner sv-split">
          <div>
            <p className="sv-kicker">WHO IT SUITS</p>
            <h2 id="who" className="sv-sec-title">
              Who it is for
            </h2>
          </div>
          <ul className="sv-ticks sv-ticks-lg">
            {page.forWho.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      {work.length ? (
        <section className="sv-section sv-bg-navy" aria-labelledby="proof">
          <div className="sv-inner">
            <p className="sv-kicker">PROOF</p>
            <h2 id="proof" className="sv-sec-title">
              Related case studies
            </h2>
            <div className="sv-grid-cards">
              {work.map((c) => (
                <CaseCard key={c.slug} cs={c} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="sv-section sv-bg-ink" aria-labelledby="how">
        <div className="sv-inner">
          <p className="sv-kicker">PROCESS</p>
          <h2 id="how" className="sv-sec-title">
            How a project works, from free call to launch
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

      {posts.length ? (
        <section className="sv-section sv-bg-ink" aria-labelledby="guides">
          <div className="sv-inner">
            <p className="sv-kicker">GUIDES</p>
            <h2 id="guides" className="sv-sec-title">
              Read next
            </h2>
            <div className="sv-grid-cards">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="sv-section sv-bg-ink" aria-labelledby="other">
        <div className="sv-inner">
          <p className="sv-kicker">ALSO FROM THE SAME TEAM</p>
          <h2 id="other" className="sv-sec-title">
            Other services
          </h2>
          <div className="sv-grid-cards sv-grid-3">
            {others.map((s) => (
              <ServiceCard key={s.slug} s={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
