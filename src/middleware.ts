import { NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/session";

export default async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPrivateRoute = path.startsWith("/dashboard") || path === "/";
  const session = await getSession();

  if (isPrivateRoute && !session) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }
  if (session) {
    const authRoute = path.startsWith("/auth");
    if (authRoute) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }
  if (session?.user?.role === "USER") {
    const adminRoute = path.startsWith("/admin");
    if (adminRoute) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
