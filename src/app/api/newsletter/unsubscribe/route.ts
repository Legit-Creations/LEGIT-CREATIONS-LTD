import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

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
  if (!isValidToken(token)) return invalidPage("This unsubscribe link is invalid.");
  return confirmationPage(
    "Unsubscribe from LGC updates",
    "Confirm below if you no longer want to receive product and technology updates from Legit Creations Ltd.",
    "/api/newsletter/unsubscribe",
    token,
    "Confirm unsubscribe",
  );
}

export async function POST(request: Request) {
  let token = "";
  try { token = await readToken(request); } catch { return invalidPage("This unsubscribe request is invalid."); }
  if (!isValidToken(token)) return invalidPage("This unsubscribe link is invalid.");

  try {
    const sql = newsletterDb();
    const [subscriber] = await sql`
      UPDATE public.newsletter_subscribers
      SET status = 'unsubscribed',
          unsubscribed_at = COALESCE(unsubscribed_at, now()),
          updated_at = now()
      WHERE unsubscribe_token_hash = ${digest(token)}
        AND status IN ('pending', 'active')
      RETURNING id
    `;

    if (!subscriber) return invalidPage("This unsubscribe link is invalid or has already been used.");
    return new Response(
      "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"referrer\" content=\"no-referrer\"><title>Unsubscribed</title></head><body style=\"font-family:Arial,sans-serif;padding:48px;color:#201914\"><h1>You're unsubscribed.</h1><p>This email address will no longer receive LGC newsletter updates.</p><a href=\"/\">Return to LGC</a></body></html>",
      { status: 200, headers: PAGE_HEADERS },
    );
  } catch (error) {
    console.error("Newsletter unsubscribe failed:", error);
    return NextResponse.json({ success: false, error: "We could not process your unsubscribe request." }, { status: 500 });
  }
}
