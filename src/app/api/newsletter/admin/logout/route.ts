import { NextResponse } from "next/server";
import { NEWSLETTER_ADMIN_COOKIE } from "@/lib/newsletter-admin-auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/admin/newsletter/login", request.url));
  response.cookies.set(NEWSLETTER_ADMIN_COOKIE, "", {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0,
  });
  return response;
}
