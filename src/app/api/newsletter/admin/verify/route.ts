import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createNewsletterAdminSession, NEWSLETTER_ADMIN_COOKIE } from "@/lib/newsletter-admin-auth";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const digest = (value: string) => createHash("sha256").update(value).digest("hex");

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return new Response("This sign-in link is invalid or expired.", { status: 400 });

  try {
    const adminEmail = process.env.NEWSLETTER_ADMIN_EMAIL?.trim().toLowerCase();
    if (!adminEmail) return new Response("Admin authentication is unavailable.", { status: 503 });
    const sql = newsletterDb();
    const rows = await sql.unsafe(
      "UPDATE public.newsletter_admin_login_tokens SET used_at = now() WHERE email = $1 AND token_hash = $2 AND used_at IS NULL AND expires_at > now() RETURNING id",
      [adminEmail, digest(token)],
    );
    if (!rows.length) return new Response("This sign-in link is invalid, expired, or already used.", { status: 400 });

    const session = createNewsletterAdminSession();
    const response = NextResponse.redirect(new URL("/admin/newsletter", request.url));
    response.cookies.set(NEWSLETTER_ADMIN_COOKIE, session.value, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: session.maxAge,
    });
    return response;
  } catch (error) {
    console.error("Newsletter admin verification failed:", error);
    return new Response("We could not verify this sign-in link.", { status: 500 });
  }
}
