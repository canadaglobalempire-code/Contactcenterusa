import { NextResponse, type NextRequest } from "next/server";

// Junk URLs Search Console still crawls: old WordPress feeds (/feed, /<x>/feed),
// WP theme-demo dated permalinks (/2013/12/24/...), and /365, which Google
// parses out of plain "24/7/365" text (no real link produces it). None ever
// had content on this site, so answer 410 Gone so Google drops them faster.
// Real redirects live in next.config.ts and run before this.
const GONE = /^\/(365|(.+\/)?feed|\d{4}\/\d{2}(\/.*)?)\/?$/i;

export function proxy(request: NextRequest) {
  if (GONE.test(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 410 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/365",
    "/feed",
    "/:path+/feed",
    "/:y(\\d{4})/:m(\\d{2})/:path*",
  ],
};
