import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createNewsletterAdminSession, NEWSLETTER_ADMIN_COOKIE } from "@/lib/newsletter-admin-auth";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const digest = (value: string) => createHash("sha256").update(value).digest("hex");

const PAGE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
};

function confirmationPage(title: string, description: string, action: string, token: string, button: string) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${title}</title></head><body style="font-family:Arial,sans-serif;max-width:640px;margin:12vh auto;padding:32px;color:#201914;background:#FDFBF7"><p style="letter-spacing:.16em;text-transform:uppercase;color:#A65E2E;font-size:11px">Legit Creations Ltd</p><h1>${title}</h1><p>${description}</p><form method="post" action="${action}"><input type="hidden" name="token" value="${token}"><button type="submit" style="margin-top:20px;padding:14px 22px;background:#2A1006;color:white;border:0;cursor:pointer">${button}</button></form></body></html>`,
    { status: 200, headers: PAGE_HEADERS },
  );
}

function invalidPage(message: string, status = 400) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><title>Link unavailable</title></head><body style="font-family:Arial,sans-serif;padding:48px;color:#201914"><h1>Link unavailable</h1><p>${message}</p><a href="/">Return to LGC</a></body></html>`,
    { status, headers: PAGE_HEADERS },
  );
}

async function readToken(request: Request) {
  const form = await request.formData();
  const token = form.get("token");
  return typeof token === "string" ? token : "";
}

function isValidToken(token: string) {
  return /^[A-Za-z0-9_-]{40,60}$/.test(token);
}


export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  if (!isValidToken(token)) return invalidPage("This sign-in link is invalid or expired.", 400);

  return confirmationPage(
    "Confirm dashboard sign-in",
    "A sign-in link was requested for the LGC newsletter dashboard. Continue only if you initiated this request.",
    "/api/newsletter/admin/verify",
    token,
    "Continue to dashboard",
  );
}

export async function POST(request: Request) {
  let token = "";
  try { token = await readToken(request); } catch { return invalidPage("This sign-in request is invalid."); }
  if (!isValidToken(token)) return invalidPage("This sign-in link is invalid or expired.");

  try {
    const adminEmail = process.env.NEWSLETTER_ADMIN_EMAIL?.trim().toLowerCase();
    if (!adminEmail) return invalidPage("Admin authentication is unavailable.", 503);
    const sql = newsletterDb();
    const rows = await sql.unsafe(
      "UPDATE public.newsletter_admin_login_tokens SET used_at = now() WHERE email = $1 AND token_hash = $2 AND used_at IS NULL AND expires_at > now() RETURNING id",
      [adminEmail, digest(token)],
    );
    if (!rows.length) return invalidPage("This sign-in link is invalid, expired, or already used.");

    const session = createNewsletterAdminSession();
    const response = NextResponse.redirect(new URL("/admin/newsletter", request.url));
    response.headers.set("Cache-Control", "no-store, max-age=0");
    response.headers.set("Referrer-Policy", "no-referrer");
    response.cookies.set(NEWSLETTER_ADMIN_COOKIE, session.value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: session.maxAge,
    });
    return response;
  } catch (error) {
    console.error("Newsletter admin verification failed:", error);
    return invalidPage("We could not verify this sign-in link.", 500);
  }
}
