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

  // Newsletter administration validates its own signed session cookie
  // in the server component. Do not apply the obsolete auth-token gate here.
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");

  return response;
}

export const config = {
  matcher: ["/:path*"],
};
