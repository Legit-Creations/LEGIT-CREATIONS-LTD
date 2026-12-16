import { createHash, createHmac, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { escapeHtml } from "@/lib/contact-validation";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONSENT_TEXT =
  "I agree to receive product and technology updates from Legit Creations Ltd by email. I can unsubscribe at any time.";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function createUnsubscribeToken(email: string) {
  const secret = process.env.NEWSLETTER_UNSUBSCRIBE_SECRET;
  if (!secret) throw new Error("Newsletter unsubscribe signing is not configured.");
  return createHmac("sha256", secret).update(email).digest("base64url");
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return NextResponse.json({ success: false, error: "Request could not be verified." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ success: false, error: "Request could not be verified." }, { status: 403 });
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4_000) {
    return NextResponse.json({ success: false, error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const website = typeof payload.website === "string" ? payload.website.trim() : "";

  // Quietly absorb automated submissions caught by the honeypot.
  if (website) return NextResponse.json({ success: true });
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY || !process.env.NEWSLETTER_UNSUBSCRIBE_SECRET) {
    console.error("Newsletter confirmation unavailable: RESEND_API_KEY is not configured.");
    return NextResponse.json({ success: false, error: "Subscriptions are temporarily unavailable." }, { status: 503 });
  }

  try {
    const confirmationToken = randomBytes(32).toString("base64url");
    const unsubscribeToken = createUnsubscribeToken(email);
    const confirmationHash = digest(confirmationToken);
    const unsubscribeHash = digest(unsubscribeToken);
    const sql = newsletterDb();

    const [subscriber] = await sql`
      INSERT INTO public.newsletter_subscribers (
        email,
        status,
        consent_text,
        consent_source,
        consented_at,
        confirmation_token_hash,
        confirmation_expires_at,
        unsubscribe_token_hash
      )
      VALUES (
        ${email},
        'pending',
        ${CONSENT_TEXT},
        'website-footer',
        now(),
        ${confirmationHash},
        now() + interval '24 hours',
        ${unsubscribeHash}
      )
      ON CONFLICT (email) DO UPDATE SET
        status = 'pending',
        consent_text = EXCLUDED.consent_text,
        consent_source = EXCLUDED.consent_source,
        consented_at = now(),
        confirmation_token_hash = EXCLUDED.confirmation_token_hash,
        confirmation_expires_at = EXCLUDED.confirmation_expires_at,
        confirmed_at = NULL,
        unsubscribed_at = NULL,
        unsubscribe_token_hash = EXCLUDED.unsubscribe_token_hash,
        confirmation_sent_at = NULL,
        updated_at = now()
      WHERE newsletter_subscribers.status IN ('unsubscribed', 'bounced', 'complained')
         OR (
           newsletter_subscribers.status = 'pending'
           AND (
             newsletter_subscribers.confirmation_sent_at IS NULL
             OR newsletter_subscribers.confirmation_sent_at < now() - interval '10 minutes'
           )
         )
      RETURNING id
    `;

    // A confirmed subscriber or a recent pending request gets the same neutral response.
    if (!subscriber) return NextResponse.json({ success: true });

    const siteUrl = new URL(request.url).origin;
    const confirmUrl = new URL("/api/newsletter/confirm", siteUrl);
    confirmUrl.searchParams.set("token", confirmationToken);
    const unsubscribeUrl = new URL("/api/newsletter/unsubscribe", siteUrl);
    unsubscribeUrl.searchParams.set("token", unsubscribeToken);

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Legit Creations <website@legitcreations.com.ng>",
      to: [email],
      replyTo: "operations@legitcreations.com.ng",
      subject: "Confirm your LGC updates subscription",
      text: [
        "Thank you for your interest in Legit Creations updates.",
        "",
        "Please confirm your email address using this link:",
        confirmUrl.toString(),
        "",
        "This confirmation link expires in 24 hours.",
        "If you did not request these updates, you can ignore this email.",
        "",
        `Unsubscribe: ${unsubscribeUrl.toString()}`,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;color:#201914;line-height:1.7;max-width:600px;margin:0 auto">
          <div style="padding:28px;background:#2A1006;color:#FDFBF7">
            <p style="margin:0;color:#E8B47D;font-size:11px;letter-spacing:3px;text-transform:uppercase">Legit Creations Ltd</p>
            <h1 style="font-size:25px;font-weight:500;margin:12px 0 0">Confirm your subscription</h1>
          </div>
          <div style="padding:28px;border:1px solid #eee6de">
            <p>Thank you for your interest in product and technology updates from Legit Creations.</p>
            <p>Please confirm that this email address belongs to you:</p>
            <p style="margin:28px 0">
              <a href="${confirmUrl.toString()}" style="display:inline-block;padding:13px 22px;background:#2A1006;color:#fff;text-decoration:none">Confirm subscription</a>
            </p>
            <p style="font-size:13px;color:#75685f">This link expires in 24 hours. If you did not request these updates, you can ignore this email.</p>
          </div>
          <p style="font-size:12px;color:#887c72">You can unsubscribe at any time. <a href="${unsubscribeUrl.toString()}" style="color:#6b3925">Unsubscribe</a></p>
        </div>
      `,
    });

    if (error) {
      console.error("Newsletter confirmation email failed:", error);
      return NextResponse.json({ success: false, error: "We could not send your confirmation email. Please try again later." }, { status: 502 });
    }

    await sql`
      UPDATE public.newsletter_subscribers
      SET confirmation_sent_at = now(),
          confirmation_send_count = confirmation_send_count + 1,
          updated_at = now()
      WHERE id = ${subscriber.id}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter subscription failed:", error);
    return NextResponse.json({ success: false, error: "We could not process your subscription. Please try again later." }, { status: 500 });
  }
}
