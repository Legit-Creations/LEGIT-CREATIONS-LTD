type CloudflareEmailResult = {
  message_id: string;
  delivered: string[];
  queued: string[];
  permanent_bounces: string[];
  suppressed_recipients: string[];
};

type CloudflareApiResponse = {
  success: boolean;
  errors?: Array<{ code: number; message: string }>;
  result?: CloudflareEmailResult;
};

type SendCloudflareEmailInput = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

export async function sendCloudflareEmail(
  input: SendCloudflareEmailInput,
): Promise<CloudflareEmailResult> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    throw new Error("Cloudflare Email Sending is not configured.");
  }

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "welcome@legitcreations.com.ng",
        to: [input.to],
        subject: input.subject,
        text: input.text,
        html: input.html,
      }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    },
  );

  const payload = (await response.json().catch(() => null)) as CloudflareApiResponse | null;

  if (!response.ok || !payload?.success || !payload.result) {
    const detail = payload?.errors?.map((error) => error.message).filter(Boolean).join("; ");
    throw new Error(detail || `Cloudflare Email API request failed (HTTP ${response.status}).`);
  }

  return payload.result;
}
