import { NextResponse, type NextRequest } from "next/server";

const APEX_HOST = "legitcreations.com.ng";
const PRIMARY_HOST = "www.legitcreations.com.ng";

/**
 * Keep one public origin for canonical URLs, analytics and search indexing.
 * A 308 preserves the request method and body for API requests as well.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.hostname.toLowerCase() !== APEX_HOST) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.hostname = PRIMARY_HOST;

  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: ["/:path*"],
};
