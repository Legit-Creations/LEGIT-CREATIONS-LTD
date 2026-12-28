import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { sendCloudflareEmail } from "@/lib/cloudflare-email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function hasValidTestKey(request: Request, expected: string) {
  const supplied = request.headers.get("x-lgc-email-test-key");
  if (!supplied) return false;

  const suppliedBuffer = Buffer.from(supplied);
  const expectedBuffer = Buffer.from(expected);

  return (
    suppliedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(suppliedBuffer, expectedBuffer)
  );
}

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

  const testKey = process.env.CLOUDFLARE_EMAIL_TEST_SECRET;
  const recipient = process.env.CLOUDFLARE_EMAIL_TEST_RECIPIENT;

  if (!testKey || !recipient) {
    return NextResponse.json(
      { success: false, error: "Cloudflare email testing is not configured." },
      { status: 503 },
    );
  }

  if (!hasValidTestKey(request, testKey)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  try {
    const result = await sendCloudflareEmail({
      to: recipient,
      subject: "LGC Cloudflare Email Sending test",
      text: "This is a controlled test of the Cloudflare Email Sending REST API for Legit Creations Ltd.",
      html: [
        '<div style="font-family:Arial,Helvetica,sans-serif;color:#21150f;line-height:1.65">',
        "<h1>LGC Cloudflare email test</h1>",
        "<p>This is a controlled test of the Cloudflare Email Sending REST API.</p>",
        "<p>No contact-form or newsletter settings have been changed.</p>",
        "</div>",
      ].join(""),
    });

    return NextResponse.json({
      success: true,
      messageId: result.message_id,
      delivered: result.delivered,
      queued: result.queued,
      bounced: result.permanent_bounces,
      suppressed: result.suppressed_recipients,
    });
  } catch (error) {
    console.error(
      "Cloudflare Email Sending test failed:",
      error instanceof Error ? error.message : "Unknown error",
    );

    return NextResponse.json(
      { success: false, error: "Cloudflare could not accept the test email." },
      { status: 502 },
    );
  }
}
