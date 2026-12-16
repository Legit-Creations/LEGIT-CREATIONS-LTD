import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) {
    return new Response("This confirmation link is invalid or has expired.", { status: 400 });
  }

  try {
    const sql = newsletterDb();
    const [subscriber] = await sql`
      UPDATE public.newsletter_subscribers
      SET status = 'active',
          confirmed_at = now(),
          confirmation_token_hash = NULL,
          confirmation_expires_at = NULL,
          updated_at = now()
      WHERE confirmation_token_hash = ${digest(token)}
        AND status = 'pending'
        AND confirmation_expires_at > now()
      RETURNING id
    `;

    const siteUrl = new URL(request.url).origin;
    if (!subscriber) {
      return new Response(
        "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><title>Link unavailable</title><body style=\"font-family:Arial,sans-serif;padding:48px;color:#201914\"><h1>This link is invalid or expired</h1><p>Please return to the LGC website and subscribe again to request a fresh confirmation email.</p><a href=\"" + siteUrl + "\">Return to LGC</a></body></html>",
        { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } },
      );
    }

    return new Response(
      "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><title>Subscription confirmed</title><body style=\"font-family:Arial,sans-serif;padding:48px;color:#201914\"><h1>You're subscribed.</h1><p>Your email has been confirmed. You'll receive product and technology updates from Legit Creations Ltd. You can unsubscribe from any update email.</p><a href=\"https://www.legitcreations.com.ng\">Visit LGC</a></body></html>",
      { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  } catch (error) {
    console.error("Newsletter confirmation failed:", error);
    return NextResponse.json({ success: false, error: "We could not confirm your subscription." }, { status: 500 });
  }
}
