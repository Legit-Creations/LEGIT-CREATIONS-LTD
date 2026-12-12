import { NextResponse } from "next/server";
import { Resend } from "resend";
import { BRAND } from "@/config/branding";
import { SERVICE_INQUIRY_OPTIONS } from "@/data/services";
import { escapeHtml, validateContactPayload } from "@/lib/contact-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedInquiries = SERVICE_INQUIRY_OPTIONS.map((option) => option.value);
const inquiryLabels = new Map<string, string>(
  SERVICE_INQUIRY_OPTIONS.map((option) => [option.value, option.label]),
);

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
  if (contentLength > 12_000) {
    return NextResponse.json(
      { success: false, error: "Your message is too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    if (!request.body) {
      throw new Error("Missing request body");
    }

    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > 12_000) {
        await reader.cancel();
        return NextResponse.json(
          { success: false, error: "Your message is too large." },
          { status: 413 },
        );
      }

      chunks.push(value);
    }

    const payload = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      payload.set(chunk, offset);
      offset += chunk.byteLength;
    }

    body = JSON.parse(new TextDecoder().decode(payload));
  } catch {
    return NextResponse.json(
      { success: false, error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  const validation = validateContactPayload(body, allowedInquiries);
  if (!validation.success) {
    return NextResponse.json(
      { success: false, error: validation.error },
      { status: 400 },
    );
  }

  const { name, email, organization, inquiry, message, website } = validation.data;

  // Hidden honeypot: silently accept bot submissions without sending email.
  if (website) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact form cannot send: RESEND_API_KEY is not configured.");
    return NextResponse.json(
      {
        success: false,
        error: "Our email service is temporarily unavailable. Please email us directly.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const inquiryLabel = inquiryLabels.get(inquiry) ?? "Website enquiry";
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeOrganization = escapeHtml(organization || "Not provided");
    const safeMessage = escapeHtml(message);

    const { data, error } = await resend.emails.send({
      from: "LGC Website <website@legitcreations.com.ng>",
      to: [BRAND.email],
      replyTo: email,
      subject: `New website enquiry: ${inquiryLabel}`,
      text: [
        "New enquiry received through the Legit Creations website",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Organisation: ${organization || "Not provided"}`,
        `Enquiry type: ${inquiryLabel}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;color:#21150f;line-height:1.65;max-width:680px;margin:0 auto">
          <div style="padding:24px;background:#f4f0eb;border-bottom:3px solid #6b2b1b">
            <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#765846">Legit Creations Ltd</p>
            <h1 style="margin:12px 0 0;font-size:22px">New website enquiry</h1>
          </div>
          <div style="padding:24px;border:1px solid #e8e1db">
            <p><strong>Name</strong><br />${safeName}</p>
            <p><strong>Email</strong><br />${safeEmail}</p>
            <p><strong>Organisation</strong><br />${safeOrganization}</p>
            <p><strong>Enquiry type</strong><br />${escapeHtml(inquiryLabel)}</p>
            <hr style="border:0;border-top:1px solid #e8e1db;margin:24px 0" />
            <p><strong>Message</strong></p>
            <p style="white-space:pre-wrap">${safeMessage}</p>
          </div>
          <p style="font-size:11px;color:#887b72;padding:0 24px">Submitted through www.legitcreations.com.ng</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend rejected contact email:", error);
      return NextResponse.json(
        {
          success: false,
          error: "We could not send your message just now. Please try again shortly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: "We could not send your message just now. Please try again shortly.",
      },
      { status: 502 },
    );
  }
}
