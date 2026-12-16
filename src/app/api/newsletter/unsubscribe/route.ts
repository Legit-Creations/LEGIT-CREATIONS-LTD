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
    return new Response("This unsubscribe link is invalid.", { status: 400 });
  }

  try {
    const sql = newsletterDb();
    const siteUrl = new URL(request.url).origin;
    await sql`
      UPDATE public.newsletter_subscribers
      SET status = 'unsubscribed',
          unsubscribed_at = COALESCE(unsubscribed_at, now()),
          updated_at = now()
      WHERE unsubscribe_token_hash = ${digest(token)}
        AND status IN ('pending', 'active')
    `;

    return new Response(
      "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><title>Unsubscribed</title><body style=\"font-family:Arial,sans-serif;padding:48px;color:#201914\"><h1>You're unsubscribed.</h1><p>This email address will no longer receive LGC newsletter updates.</p><a href=\"" + siteUrl + "\">Return to LGC</a></body></html>",
      { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  } catch (error) {
    console.error("Newsletter unsubscribe failed:", error);
    return NextResponse.json({ success: false, error: "We could not process your unsubscribe request." }, { status: 500 });
  }
}
