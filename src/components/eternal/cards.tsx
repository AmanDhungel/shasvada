import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/content/posts";
import type { ServicePage } from "@/lib/content/services";
import type { CaseStudy } from "@/lib/content/work";
import { formatDate } from "@/lib/content/dates";
import { ArrowUpRight } from "./icons";
import { midSentence } from "./text";

/** The client's logo on a navy panel (we show logos rather than screenshots). */
export function LogoPanel({ cs, ratio = "16 / 10", priority }: { cs: CaseStudy; ratio?: string; priority?: boolean }) {
  return (
    <div className="sv-shot" style={{ aspectRatio: ratio }}>
      <span className="logo-chip">
        <Image
          src={cs.logo}
          alt={`${cs.name} logo`}
          width={cs.logoW}
          height={cs.logoH}
          priority={priority}
          style={{ height: `${cs.h}px`, width: "auto" }}
        />
        {cs.showName ? <span>{cs.name}</span> : null}
      </span>
    </div>
  );
}

/** `desc` replaces the case study's own summary when a page words it for its readers. */
export function CaseCard({
  cs,
  desc = cs.desc,
  headingLevel = 3,
}: {
  cs: CaseStudy;
  desc?: string;
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <Link href={`/work/${cs.slug}`} className="sv-card sv-case-card">
      <LogoPanel cs={cs} />
      <div className="body">
        <span className="sv-tag">{cs.tag}</span>
        <H>{cs.name}</H>
        <p>{desc}</p>
        <span className="more">
          Read the {cs.name} case study <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export function PostCard({ post, headingLevel = 3 }: { post: Post; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <Link href={`/blog/${post.slug}`} className="sv-card sv-post-card">
      <span className="sv-tag">
        {post.topic.toUpperCase()} · <time dateTime={post.published}>{formatDate(post.published).toUpperCase()}</time>
      </span>
      <H>{post.title}</H>
      <p>{post.description}</p>
      <span className="more">
        Read the guide · {post.minutes} min <ArrowUpRight />
      </span>
    </Link>
  );
}

/** `title` and `desc` replace the service's own name and summary when a page words them for its readers. */
export function ServiceCard({
  s,
  title = s.name,
  desc = s.lead,
  headingLevel = 3,
}: {
  s: ServicePage;
  title?: string;
  desc?: string;
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <Link href={`/services/${s.slug}`} className="sv-card sv-service-card">
      <span className="num">{s.num}</span>
      <H>{title}</H>
      <p>{desc}</p>
      <span className="more">
        More about {midSentence(s.name)} <ArrowUpRight />
      </span>
    </Link>
  );
}
