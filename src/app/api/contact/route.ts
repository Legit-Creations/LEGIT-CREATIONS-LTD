import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SERVICE_INQUIRY_OPTIONS } from "@/data/services";
import { escapeHtml, validateContactSubmission } from "@/lib/contact-validation";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 16_384;
const RECIPIENT = "operations@legitcreations.com.ng";

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return NextResponse.json({ success: false, error: "Your message is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_REQUEST_BYTES) {
      return NextResponse.json({ success: false, error: "Your message is too large." }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ success: false, error: "Please submit a valid enquiry." }, { status: 400 });
  }

  const validation = validateContactSubmission(body);
  if (!validation.ok) {
    return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
  }

  const { name, email, organization, inquiry, message, website } = validation.value;

  // Honeypot: quietly accept automated submissions without sending email.
  if (website) return NextResponse.json({ success: true }, { status: 200 });

  const inquiryLabel = SERVICE_INQUIRY_OPTIONS.find((option) => option.value === inquiry)?.label;
  if (!inquiryLabel) {
    return NextResponse.json({ success: false, error: "Please select a valid enquiry type." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Contact email configuration is incomplete.");
    return NextResponse.json(
      { success: false, error: "The email service is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const organizationMarkup = organization
      ? `<p><strong>Organization</strong><br />${escapeHtml(organization)}</p>`
      : "";

    const { data, error } = await resend.emails.send({
      from,
      to: RECIPIENT,
      replyTo: email,
      subject: `Website enquiry: ${inquiryLabel}`,
      text: [
        "New enquiry submitted through the Legit Creations LTD website.",
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization: ${organization || "Not provided"}`,
        `Enquiry type: ${inquiryLabel}`,
        "",
        message,
      ].join("\\n"),
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;color:#171717;line-height:1.65;max-width:680px;margin:0 auto">
          <h2>New website enquiry</h2>
          <p><strong>Name</strong><br />${escapeHtml(name)}</p>
          <p><strong>Email</strong><br />${escapeHtml(email)}</p>
          ${organizationMarkup}
          <p><strong>Enquiry type</strong><br />${escapeHtml(inquiryLabel)}</p>
          <hr style="border:0;border-top:1px solid #ddd;margin:24px 0" />
          <p><strong>Message</strong></p>
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
          <hr style="border:0;border-top:1px solid #ddd;margin:24px 0" />
          <p style="font-size:12px;color:#777">Submitted through the Legit Creations LTD contact form.</p>
        </div>
      `,
    });

    if (error || !data?.id) {
      console.error("Resend rejected contact enquiry:", error?.name ?? "Unknown provider error");
      return NextResponse.json({ success: false, error: "We could not send your message. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ success: true, id: data.id }, { status: 200 });
  } catch (error) {
    console.error("Contact email provider request failed:", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ success: false, error: "We could not send your message. Please try again." }, { status: 502 });
  }
}
