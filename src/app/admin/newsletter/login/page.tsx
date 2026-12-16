"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function NewsletterAdminLoginPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/newsletter/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: String(data.get("email") ?? ""), website: String(data.get("website") ?? "") }),
      });
      if (!response.ok) throw new Error("Unable to request a sign-in link.");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-[#FDFBF7] px-5 py-20 text-[#201914]">
      <section className="mx-auto w-full max-w-md border border-[#2A1006]/10 bg-white p-8 shadow-[0_24px_70px_rgba(42,16,6,0.08)] sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6B43]">Legit Creations Ltd</p>
        <h1 className="mt-5 font-[var(--font-alata)] text-3xl">Newsletter administration</h1>
        <p className="mt-3 text-sm leading-7 text-[#5E5148]">Sign in with the authorised operations email. We’ll send you a one-time secure access link.</p>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium" htmlFor="admin-email">Operations email</label>
          <input id="admin-email" name="email" type="email" autoComplete="email" required maxLength={254} className="w-full border-b border-[#2A1006]/20 bg-transparent px-0 py-3 text-sm outline-none transition focus:border-[#D98A41]" placeholder="operations@legitcreations.com.ng" />
          <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden"><label htmlFor="admin-website">Leave empty</label><input id="admin-website" name="website" tabIndex={-1} autoComplete="off" /></div>
          <button type="submit" disabled={status === "sending"} className="flex min-h-12 w-full items-center justify-between bg-[#2A1006] px-5 text-sm font-semibold text-white transition hover:bg-[#471F0E] disabled:cursor-not-allowed disabled:opacity-60">
            {status === "sending" ? "Sending link..." : "Send secure sign-in link"}<span aria-hidden="true">↗</span>
          </button>
        </form>
        {status === "sent" && <p role="status" className="mt-5 text-sm leading-6 text-[#49634A]">If the address is authorised, a sign-in link will arrive shortly. Check your inbox.</p>}
        {status === "error" && <p role="alert" className="mt-5 text-sm text-red-700">We could not send the sign-in link. Please try again.</p>}
        <Link href="/" className="mt-8 inline-block text-xs text-[#887C72] underline underline-offset-4">Return to LGC website</Link>
      </section>
    </main>
  );
}
