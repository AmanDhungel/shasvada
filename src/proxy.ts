import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { posts } from "@/lib/content/posts";
import { servicePages } from "@/lib/content/services";
import { caseStudies } from "@/lib/content/work";

/** Slugs that exist under each content section. */
const known: Record<string, Set<string>> = {
  services: new Set(servicePages.map((s) => s.slug)),
  work: new Set(caseStudies.map((c) => c.slug)),
  blog: new Set(posts.map((p) => p.slug)),
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // An unknown service, case study or post gets a real 404 status. Inside the page,
  // notFound() runs after the static shell has started streaming, which can only
  // send a "soft" 404 (status 200 with noindex). A path no route matches is a hard 404.
  const content = /^\/(services|work|blog)\/([^/]+)\/?$/.exec(pathname);
  if (content) {
    if (known[content[1]].has(decodeURIComponent(content[2]))) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = "/_missing";
    return NextResponse.rewrite(url, { status: 404 });
  }

  // Admin: anyone without a valid session goes to the login page.
  if (pathname === "/admin/login") return NextResponse.next();
  const ok = await verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value);
  if (!ok) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/services/:slug", "/work/:slug", "/blog/:slug"],
};
