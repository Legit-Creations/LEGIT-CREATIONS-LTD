import { NextResponse, type NextRequest } from "next/server";

const APEX_HOST = "legitcreations.com.ng";
const PRIMARY_HOST = "www.legitcreations.com.ng";

export function proxy(request: NextRequest) {
  // Enforce one public hostname before processing the request.
  if (request.nextUrl.hostname.toLowerCase() === APEX_HOST) {
    const destination = request.nextUrl.clone();
    destination.hostname = PRIMARY_HOST;
    return NextResponse.redirect(destination, 308);
  }

  // Preserve the existing administrative route protection.
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const authCookie = request.cookies.get("auth-token");

    if (!authCookie) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Preserve the security headers previously added by middleware.
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");

  return response;
}

export const config = {
  matcher: ["/:path*"],
};
