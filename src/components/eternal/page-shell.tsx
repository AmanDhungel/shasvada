import Link from "next/link";
import { ldJson } from "@/lib/jsonld";
import { AssistantDock } from "./assistant-dock";
import { PageReady } from "./page-ready";
import { PoptinPixel } from "./poptin";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type Crumb = { name: string; path: string };

/** JSON-LD for search and answer engines. */
export function JsonLd({ data }: { data: Parameters<typeof ldJson>[0] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}

/** "Home / Work / Trekavdnepal": the last crumb is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="sv-crumbs">
      <ol>
        {items.map((c, i) =>
          i < items.length - 1 ? (
            <li key={c.path}>
              {c.path === "/" ? <Link href="/">{c.name}</Link> : <Link href={c.path}>{c.name}</Link>}
            </li>
          ) : (
            <li key={c.path} aria-current="page">
              {c.name}
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}

/** Header, chat dock and footer around a page that is not the home page. */
export function PageShell({
  current,
  updated,
  children,
}: {
  current: "services" | "work" | "blog" | "privacy";
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="sv-root sv-page">
      <PageReady />
      <PoptinPixel />
      <AssistantDock />
      <SiteHeader current={current} />
      <main>{children}</main>
      <SiteFooter updated={updated} />
    </div>
  );
}

/** The closing call to action on every inner page: one specific next step, with what happens after it. */
export function CtaBand({ heading = "Book a free 30-minute call", children }: { heading?: string; children?: React.ReactNode }) {
  return (
    <section className="sv-section sv-bg-navy sv-cta-band" aria-labelledby="cta-heading">
      <div className="sv-inner">
        <p className="sv-kicker">NEXT STEP</p>
        <h2 id="cta-heading">{heading}</h2>
        <p className="lead">
          {children ??
            "Tell us what you need. After the call you get a fixed, written quote with the plan and timeline, before any work starts. Nothing is charged until you agree."}
        </p>
        <div className="ctas">
          <Link href="/#book" className="sv-btn">
            Book a free 30-minute call
          </Link>
          <Link href="/#contact" className="sv-btn-ghost">
            Send us a message
          </Link>
        </div>
      </div>
    </section>
  );
}
