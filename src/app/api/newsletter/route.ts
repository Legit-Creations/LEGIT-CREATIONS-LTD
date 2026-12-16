import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NEWSLETTER_SEGMENT_ID = "993066b6-3bf1-4acb-962a-ab3587fc2cce";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return NextResponse.json(
          { success: false, error: "This request could not be verified." },
          { status: 403 },
        );
      }
    } catch {
      return NextResponse.json(
        { success: false, error: "This request could not be verified." },
        { status: 403 },
      );
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 5_000) {
    return NextResponse.json(
      { success: false, error: "Your submission is too large." },
      { status: 413 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { success: false, error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  const body = payload as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const consent = body.consent === true;
  const website = typeof body.website === "string" ? body.website.trim() : "";

  // Silently accept automated submissions caught by the hidden honeypot.
  if (website) {
    return NextResponse.json({ success: true });
  }

  if (!name || name.length > 100 || !EMAIL_PATTERN.test(email) || email.length > 254 || !consent) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid name and email address and confirm your subscription." },
      { status: 400 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Newsletter signup unavailable: RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { success: false, error: "Subscriptions are temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const [firstName, ...lastNameParts] = name.split(/\s+/);
  const lastName = lastNameParts.join(" ");

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.contacts.create({
      email,
      firstName,
      ...(lastName ? { lastName } : {}),
      unsubscribed: false,
      segments: [{ id: NEWSLETTER_SEGMENT_ID }],
      properties: {
        signup_source: "LGC website newsletter",
        consent_recorded_at: new Date().toISOString(),
      },
    });

    if (error) {
      const statusCode = "statusCode" in error ? Number(error.statusCode) : 0;
      const message = error.message.toLowerCase();

      if (statusCode === 409 || message.includes("already exists") || message.includes("already been taken")) {
        return NextResponse.json(
          { success: true, message: "This email is already on our newsletter list. Thank you for staying connected." },
          { status: 200 },
        );
      }

      console.error("Resend newsletter contact creation failed:", error);
      return NextResponse.json(
        { success: false, error: "We could not save your subscription. Please try again shortly." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { success: true, id: data?.id, message: "You’re subscribed. Thank you for joining LGC updates." },
      { status: 200 },
    );
  } catch (error) {
    console.error("Newsletter subscription failed:", error);
    return NextResponse.json(
      { success: false, error: "We could not save your subscription. Please try again shortly." },
      { status: 502 },
    );
  }
}
