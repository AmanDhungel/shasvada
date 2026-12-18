import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Block } from "@/lib/content/posts";

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** Internal links use Next.js navigation; external ones open in a new tab. */
function SmartLink({ href, children }: { href: string; children: ReactNode }) {
  if (/^https?:\/\//.test(href))
    return (
      <a href={href} target="_blank" rel="noopener">
        {children}
      </a>
    );
  return <Link href={href}>{children}</Link>;
}

/** Renders `[text](href)` links and `**bold**` inside a line of text. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<SmartLink key={m.index} href={m[2]}>{m[1]}</SmartLink>);
    else out.push(<strong key={m.index}>{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {b.type === "p" ? (
            <p>
              <Inline text={b.text} />
            </p>
          ) : b.type === "h2" ? (
            <h2>{b.text}</h2>
          ) : b.type === "h3" ? (
            <h3>{b.text}</h3>
          ) : b.type === "note" ? (
            <aside className="sv-note">
              <p>
                <Inline text={b.text} />
              </p>
            </aside>
          ) : b.type === "ul" ? (
            <ul>
              {b.items.map((it) => (
                <li key={it}>
                  <Inline text={it} />
                </li>
              ))}
            </ul>
          ) : (
            <ol>
              {b.items.map((it) => (
                <li key={it}>
                  <Inline text={it} />
                </li>
              ))}
            </ol>
          )}
        </Fragment>
      ))}
    </>
  );
}
