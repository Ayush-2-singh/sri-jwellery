import { NextResponse, type NextRequest } from "next/server";
import { isSessionValid, sessionCookieName } from "@/lib/session";

/**
 * The fence, not the guard rail.
 *
 * It runs before anything renders, so an unauthenticated request never reaches
 * the admin pages at all — a redirect from inside a layout happens after the
 * shell has already streamed, which would leak the shelf in the HTML.
 */
export const config = {
  matcher: ["/admin/:path*"],
  runtime: "nodejs",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  if (isSessionValid(request.cookies.get(sessionCookieName)?.value)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}
