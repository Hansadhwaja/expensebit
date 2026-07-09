import { NextRequest, NextResponse } from "next/server"
import { SESSION_COOKIE_NAME } from "./lib/utils/auth/cookies"

const GUEST_ROUTES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Ignore Next.js internals and static assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.match(/\.(.*)$/)
  ) {
    return NextResponse.next()
  }

  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value
  const isGuestRoute = GUEST_ROUTES.includes(pathname)

  // Logged in user trying to access login/signup
  if (sessionCookie && isGuestRoute) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  // Unauthenticated user trying to access protected pages
  if (!sessionCookie && !isGuestRoute) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api
     * - _next/static
     * - _next/image
     * - favicon.ico
     * - images, fonts, etc.
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
}
