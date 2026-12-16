import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.legitcreations.com.ng";
const GENERIC_RESPONSE = { success: true, message: "If the address is authorised, a secure sign-in link will arrive shortly." };
const digest = (value: string) => createHash("sha256").update(value).digest("hex");

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return NextResponse.json({ success: false }, { status: 403 });
    } catch {
      return NextResponse.json({ success: false }, { status: 403 });
    }
  }

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json(GENERIC_RESPONSE); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json(GENERIC_RESPONSE);

  const payload = body as Record<string, unknown>;
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (typeof payload.website === "string" && payload.website.trim()) return NextResponse.json(GENERIC_RESPONSE);

  const adminEmail = process.env.NEWSLETTER_ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail || email !== adminEmail || !process.env.RESEND_API_KEY) return NextResponse.json(GENERIC_RESPONSE);

  try {
    const sql = newsletterDb();
    const recent = await sql.unsafe("SELECT id FROM public.newsletter_admin_login_tokens WHERE email = $1 AND created_at > now() - interval '2 minutes' ORDER BY created_at DESC LIMIT 1", [adminEmail]);
    if (recent.length) return NextResponse.json(GENERIC_RESPONSE);

    const token = randomBytes(32).toString("base64url");
    await sql.unsafe("INSERT INTO public.newsletter_admin_login_tokens (email, token_hash, expires_at) VALUES ($1, $2, now() + interval '15 minutes')", [adminEmail, digest(token)]);

    const loginUrl = new URL("/api/newsletter/admin/verify", SITE_URL);
    loginUrl.searchParams.set("token", token);
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Legit Creations <website@legitcreations.com.ng>",
      to: [adminEmail],
      replyTo: adminEmail,
      subject: "Your LGC newsletter dashboard sign-in link",
      text: "A sign-in link was requested for the LGC newsletter dashboard.\n\n" + loginUrl.toString() + "\n\nThis link expires in 15 minutes and can only be used once.",
      html: "<div style='font-family:Arial,sans-serif;color:#201914;line-height:1.7;max-width:600px;margin:0 auto'><div style='padding:26px;background:#2A1006;color:#FDFBF7'><p style='color:#E8B47D;font-size:11px;letter-spacing:3px;text-transform:uppercase'>Legit Creations Ltd</p><h1 style='font-size:24px;font-weight:500'>Newsletter dashboard access</h1></div><div style='padding:28px;border:1px solid #eee6de'><p>Use this secure link to sign in to the LGC newsletter dashboard.</p><p><a href='" + loginUrl.toString() + "' style='display:inline-block;padding:13px 22px;background:#2A1006;color:#fff;text-decoration:none'>Sign in to dashboard</a></p><p style='font-size:13px;color:#75685f'>The link expires in 15 minutes and can only be used once.</p></div></div>",
    });

    if (error) {
      console.error("Newsletter admin sign-in email failed:", error);
      return NextResponse.json({ success: false, error: "We could not send the sign-in link. Please try again later." }, { status: 502 });
    }
    return NextResponse.json(GENERIC_RESPONSE);
  } catch (error) {
    console.error("Newsletter admin login request failed:", error);
    return NextResponse.json({ success: false, error: "We could not process the sign-in request." }, { status: 500 });
  }
}
