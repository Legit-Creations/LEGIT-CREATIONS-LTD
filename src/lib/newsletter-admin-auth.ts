import { createHmac, timingSafeEqual } from "node:crypto";

export const NEWSLETTER_ADMIN_COOKIE = "lgc-newsletter-admin";
const SESSION_SECONDS = 60 * 60 * 8;

function getAdminConfig() {
  const email = process.env.NEWSLETTER_ADMIN_EMAIL?.trim().toLowerCase();
  const secret = process.env.NEWSLETTER_ADMIN_SESSION_SECRET;
  if (!email || !secret) throw new Error("Newsletter admin authentication is not configured.");
  return { email, secret };
}

function signature(email: string, expiresAt: number, secret: string) {
  return createHmac("sha256", secret).update(email + ":" + expiresAt).digest("hex");
}

export function createNewsletterAdminSession() {
  const { email, secret } = getAdminConfig();
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return { value: expiresAt + "." + signature(email, expiresAt, secret), maxAge: SESSION_SECONDS };
}

export function isNewsletterAdminSessionValid(value?: string) {
  if (!value) return false;
  try {
    const { email, secret } = getAdminConfig();
    const [expiresText, suppliedSignature] = value.split(".");
    const expiresAt = Number(expiresText);
    if (!Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) return false;
    if (!/^[a-f0-9]{64}$/.test(suppliedSignature ?? "")) return false;
    const expected = signature(email, expiresAt, secret);
    return timingSafeEqual(Buffer.from(suppliedSignature, "hex"), Buffer.from(expected, "hex"));
  } catch {
    return false;
  }
}
