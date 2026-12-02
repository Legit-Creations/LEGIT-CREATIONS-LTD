export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  organization: 120,
  message: 2000,
} as const;

export interface ContactSubmission {
  name: string;
  email: string;
  organization: string;
  inquiry: string;
  message: string;
  website: string;
}

export type ContactValidation =
  | { ok: true; value: ContactSubmission }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactSubmission(input: unknown): ContactValidation {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, error: "Please submit a valid enquiry." };
  }

  const body = input as Record<string, unknown>;
  const fields = ["name", "email", "organization", "inquiry", "message", "website"] as const;

  for (const field of fields) {
    if (body[field] !== undefined && typeof body[field] !== "string") {
      return { ok: false, error: "Please check the information you entered." };
    }
  }

  const value: ContactSubmission = {
    name: String(body.name ?? "").trim(),
    email: String(body.email ?? "").trim(),
    organization: String(body.organization ?? "").trim(),
    inquiry: String(body.inquiry ?? "").trim(),
    message: String(body.message ?? "").trim(),
    website: String(body.website ?? "").trim(),
  };

  if (!value.name || !value.email || !value.inquiry || !value.message) {
    return { ok: false, error: "Please complete all required fields." };
  }

  if (!EMAIL_PATTERN.test(value.email) || value.email.length > CONTACT_LIMITS.email) {
    return { ok: false, error: "Enter a valid email address." };
  }

  if (
    value.name.length > CONTACT_LIMITS.name ||
    value.organization.length > CONTACT_LIMITS.organization ||
    value.message.length > CONTACT_LIMITS.message
  ) {
    return { ok: false, error: "One or more fields exceed the allowed length." };
  }

  if (value.inquiry.length > 80) {
    return { ok: false, error: "Please select a valid enquiry type." };
  }

  return { ok: true, value };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
