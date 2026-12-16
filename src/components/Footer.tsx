"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Send,
  Youtube,
} from "lucide-react";
import { SERVICE_INQUIRY_OPTIONS } from "@/data/services";

type SubmissionState = "idle" | "submitting" | "success" | "error";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Legit-Creations", icon: "github" },
  { label: "TikTok", href: "https://www.tiktok.com/@legitcreationsltd", icon: "tiktok" },
  { label: "X", href: "https://x.com/legitcreations_", icon: "x" },
  { label: "YouTube", href: "https://youtube.com/@legitcreationsltd", icon: "youtube" },
  { label: "WhatsApp Channel", href: "https://whatsapp.com/channel/0029Va5ijkz2ER6oUVAaLv0e", icon: "whatsapp" },
  { label: "Telegram", href: "https://t.me/legitcreationsltd", icon: "telegram" },
] as const;

function SocialIcon({ name }: { name: (typeof socialLinks)[number]["icon"] }) {
  if (name === "github") return <Github aria-hidden="true" size={17} />;
  if (name === "youtube") return <Youtube aria-hidden="true" size={17} />;
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 1 1 2.9-2.9c0-.16-.01-.32-.04-.48V11.7a6.3 6.3 0 1 0 3.49 5.64V10.4a8.2 8.2 0 0 0 4.8 1.55V8.5a4.85 4.85 0 0 1-1.03-.11Z" />
      </svg>
    );
  }
  if (name === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.38L5.6 22H2.48l7.25-8.29L1.8 2h6.4l4.43 6.75L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
      </svg>
    );
  }
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor">
        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.46h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.19-1.24-6.19-3.48-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.92-9.92a9.85 9.85 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.94 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    );
  }
  return <Send aria-hidden="true" size={17} />;
}

export default function Footer() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "submitting") return;

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setSubmissionState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error || "We could not send your message. Please try again.");
      }

      form.reset();
      setSubmissionState("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
      setSubmissionState("error");
    }
  }

  function handleNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("newsletterEmail") ?? "").trim();
    if (!email) return;

    const subject = encodeURIComponent("LGC product and tech updates");
    const body = encodeURIComponent(
      "Please add this email address to the Legit Creations product and technology updates list:\n\n" + email,
    );
    window.location.href = `mailto:operations@legitcreations.com.ng?subject=${subject}&body=${body}`;
  }

  return (
    <div id="lgc" className="scroll-mt-24">
      <section
        aria-label="Project Inquiry"
        className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_8%_12%,rgba(217,138,65,0.10),transparent_34%),linear-gradient(180deg,#FDFBF7_0%,#F4EFE8_100%)] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[24%] -top-[58%] -z-10 aspect-square w-[min(52vw,680px)] rounded-full border border-[#2A1006]/[0.08] shadow-[0_0_0_42px_rgba(42,16,6,0.018),0_0_0_84px_rgba(42,16,6,0.014),0_0_0_126px_rgba(42,16,6,0.01)]"
        />
        <div className="mx-auto grid min-h-[540px] w-full max-w-[1040px] overflow-hidden border border-[#2A1006]/[0.09] bg-white shadow-[0_34px_90px_rgba(42,16,6,0.12),0_4px_16px_rgba(42,16,6,0.045)] md:grid-cols-[0.92fr_1.08fr]">
          <div className="relative isolate flex min-h-[270px] flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_78%_78%,rgba(217,138,65,0.22),transparent_35%),linear-gradient(145deg,#35180C_0%,#2A1006_54%,#1B0C07_100%)] p-8 text-[#FDFBF7] sm:p-10 lg:p-[58px]">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-[145px] -right-[190px] -z-10 h-[440px] w-[440px] rounded-full border border-[#E8B47D]/25 shadow-[0_0_0_26px_rgba(232,180,125,0.035),0_0_0_58px_rgba(232,180,125,0.025),0_0_0_92px_rgba(232,180,125,0.018)]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-[42px] -right-[84px] -z-10 h-[230px] w-[230px] rounded-full border border-[#E8B47D]/[0.36]" />
            <div className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#FDFBF7]/65 before:h-px before:w-7 before:bg-[#D98A41]">
              LEGIT CREATIONS LTD
            </div>
            <h2 className="my-10 max-w-[12ch] font-[var(--font-alata)] text-[clamp(2.6rem,5vw,4.25rem)] leading-[1.04] tracking-[-0.045em]">
              Tell us about your project &amp; systems
            </h2>
            <div aria-hidden="true" className="h-0.5 w-[54px] bg-[#D98A41]" />
          </div>

          <div className="flex flex-col justify-center bg-white px-7 py-9 sm:px-10 lg:px-[66px]">
            <p className="mb-8 max-w-[34ch] text-[0.96rem] leading-[1.7] text-[#5E5148]">
              What you’re building, and we’ll guide you to the best options
            </p>

            {submissionState === "success" ? (
              <div role="status" aria-live="polite" className="py-6">
                <CheckCircle2 className="h-7 w-7 text-[#D98A41]" strokeWidth={1.5} />
                <h3 className="mt-5 font-[var(--font-alata)] text-2xl text-[#201914]">Message received.</h3>
                <p className="mt-3 text-sm leading-7 text-[#5E5148]">
                  Thank you for contacting Legit Creations Ltd. Your enquiry has been sent to our team.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmissionState("idle")}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2A1006] underline decoration-[#D98A41] underline-offset-4"
                >
                  Send another message <ArrowUpRight size={15} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-5">
                <div>
                  <label htmlFor="footer-name" className="mb-2 block text-[0.73rem] font-semibold tracking-[0.015em] text-[#201914]">Full Name</label>
                  <input id="footer-name" name="name" type="text" autoComplete="name" maxLength={100} placeholder="Your name" required className="min-h-[42px] w-full border-0 border-b border-[#2A1006]/[0.14] bg-transparent px-0 py-2 text-[0.86rem] text-[#201914] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#A69B91] focus:border-[#D98A41] focus:shadow-[0_1px_0_#D98A41]" />
                </div>
                <div>
                  <label htmlFor="footer-email" className="mb-2 block text-[0.73rem] font-semibold tracking-[0.015em] text-[#201914]">Email</label>
                  <input id="footer-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="client@example.com" required className="min-h-[42px] w-full border-0 border-b border-[#2A1006]/[0.14] bg-transparent px-0 py-2 text-[0.86rem] text-[#201914] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#A69B91] focus:border-[#D98A41] focus:shadow-[0_1px_0_#D98A41]" />
                </div>
                <div>
                  <label htmlFor="footer-organization" className="mb-2 block text-[0.73rem] font-semibold tracking-[0.015em] text-[#201914]">Your Company (Optional)</label>
                  <input id="footer-organization" name="organization" type="text" autoComplete="organization" maxLength={120} placeholder="Company or organization" className="min-h-[42px] w-full border-0 border-b border-[#2A1006]/[0.14] bg-transparent px-0 py-2 text-[0.86rem] text-[#201914] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#A69B91] focus:border-[#D98A41] focus:shadow-[0_1px_0_#D98A41]" />
                </div>
                <div>
                  <label htmlFor="footer-inquiry" className="mb-2 block text-[0.73rem] font-semibold tracking-[0.015em] text-[#201914]">Reason for contacting</label>
                  <select id="footer-inquiry" name="inquiry" defaultValue="" required className="min-h-[42px] w-full border-0 border-b border-[#2A1006]/[0.14] bg-transparent px-0 py-2 text-[0.86rem] text-[#201914] outline-none focus:border-[#D98A41]">
                    <option value="" disabled>Select an option</option>
                    {SERVICE_INQUIRY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="footer-message" className="mb-2 block text-[0.73rem] font-semibold tracking-[0.015em] text-[#201914]">Message</label>
                  <textarea id="footer-message" name="message" minLength={10} maxLength={2000} rows={3} placeholder="Tell us about your software, commerce, or system goals..." required className="min-h-[72px] w-full resize-y border-0 border-b border-[#2A1006]/[0.14] bg-transparent px-0 py-2 text-[0.86rem] leading-6 text-[#201914] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#A69B91] focus:border-[#D98A41] focus:shadow-[0_1px_0_#D98A41]" />
                </div>
                <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                  <label htmlFor="footer-website">Leave this field empty</label>
                  <input id="footer-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                {errorMessage && <p role="alert" aria-live="assertive" className="text-sm text-red-700">{errorMessage} You can also email operations@legitcreations.com.ng.</p>}
                <button type="submit" disabled={submissionState === "submitting"} className="group mt-2 inline-flex min-h-[54px] w-full items-center justify-between gap-5 border border-[#2A1006] bg-[#2A1006] px-5 text-left text-[0.82rem] font-semibold text-white transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#E8B47D] hover:bg-[#E8B47D] hover:text-[#2A1006] disabled:cursor-wait disabled:opacity-60">
                  {submissionState === "submitting" ? "Sending..." : "Get My Options"}
                  <ArrowUpRight size={18} className="text-[#E8B47D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2A1006]" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Brand Statement" className="relative isolate grid min-h-[230px] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_115%,rgba(217,138,65,0.19),transparent_52%),linear-gradient(135deg,#35180C,#2A1006_58%,#1B0C07)] px-6 py-10 text-center sm:min-h-[280px] lg:min-h-[350px]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-[360px] -top-[300px] -z-10 h-[520px] w-[520px] rounded-full border border-[#E8B47D]/[0.12] shadow-[0_0_0_36px_rgba(232,180,125,0.025),0_0_0_72px_rgba(232,180,125,0.018)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-[390px] -right-[380px] -z-10 h-[520px] w-[520px] rounded-full border border-[#E8B47D]/[0.12]" />
        <h2 className="max-w-[1050px] font-[var(--font-alata)] text-[clamp(2.5rem,6.2vw,5.7rem)] leading-[1.08] tracking-[-0.045em] text-[#FDFBF7]">
          Let’s build your <em className="font-serif font-normal tracking-[-0.055em] text-[#E8B47D]">digital</em> infrastructure
        </h2>
      </section>

      <footer className="bg-[#160B07] px-6 pb-6 pt-[54px] text-[#FDFBF7] sm:px-7 sm:pt-[76px]">
        <div className="mx-auto w-full max-w-[1180px]">
          <div className="grid grid-cols-1 items-start gap-10 border-b border-white/10 pb-11 md:grid-cols-[0.9fr_1.35fr_0.9fr] md:gap-12 md:pb-[62px] xl:gap-[76px]">
            <nav aria-label="Footer Navigation">
              <ul className="flex list-none flex-col items-center gap-[11px] p-0 text-center md:items-start md:text-left">
                <li><Link className="text-[0.82rem] text-white/80 transition-colors hover:text-[#E8B47D]" href="/#services">Services</Link></li>
                <li><Link className="text-[0.82rem] text-white/80 transition-colors hover:text-[#E8B47D]" href="/#projects">Projects</Link></li>
                <li><Link className="text-[0.82rem] text-white/80 transition-colors hover:text-[#E8B47D]" href="/#industries">Industries We Serve</Link></li>
                <li><Link className="text-[0.82rem] text-white/80 transition-colors hover:text-[#E8B47D]" href="/contact">Contacts</Link></li>
                <li><Link className="text-[0.82rem] text-white/80 transition-colors hover:text-[#E8B47D]" href="/terms">Terms and Conditions</Link></li>
                <li><Link className="text-[0.82rem] text-white/80 transition-colors hover:text-[#E8B47D]" href="/privacy">Privacy Policy</Link></li>
              </ul>
            </nav>

            <div className="flex flex-col items-center text-center">
              <h3 className="mb-[18px] font-[var(--font-alata)] text-[1.3rem] tracking-[-0.02em]">Get product &amp; tech updates</h3>
              <form onSubmit={handleNewsletter} className="flex min-h-[52px] w-full max-w-[360px] overflow-hidden border border-[#E8B47D]/40 bg-[#FDFBF7]">
                <label htmlFor="footer-newsletter-email" className="sr-only">Email address</label>
                <input id="footer-newsletter-email" name="newsletterEmail" type="email" required placeholder="email" className="min-w-0 flex-1 bg-transparent px-[15px] text-[0.78rem] text-[#201914] outline-none placeholder:text-[#8F847A]" />
                <button type="submit" className="border-l border-[#2A1006]/20 bg-[#2A1006] px-[17px] text-[0.76rem] font-semibold text-white transition-colors hover:bg-[#E8B47D] hover:text-[#2A1006]">Subscribe</button>
              </form>
              <p className="mt-2 max-w-[360px] text-[10px] leading-5 text-white/40">Opens an email to request product and technology updates.</p>
              <div className="mt-[30px] flex flex-col items-center gap-2">
                <a className="text-base font-semibold tracking-[-0.015em] text-white" href="tel:+2348152337246">+234 (0) 815 233 7246</a>
                <a className="border-b border-[#E8B47D]/30 pb-[3px] text-[0.78rem] text-white/60 transition-colors hover:text-[#E8B47D]" href="mailto:operations@legitcreations.com.ng">operations@legitcreations.com.ng</a>
              </div>
            </div>

            <div className="text-center text-[0.78rem] text-white/60 md:text-right">
              <p className="mb-[13px] leading-[1.7] text-white/90">
                LEGIT CREATIONS LTD (RC 9721319)<br />
                Kiagbodo, Delta State, Nigeria
              </p>
              <p className="mb-6 text-[0.74rem]">Mon–Fri · 9:00 AM–6:00 PM WAT</p>
              <div aria-label="Social Links" className="flex flex-wrap items-center justify-center gap-2.5 md:justify-end">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-[3px] hover:border-[#E8B47D] hover:bg-[#E8B47D] hover:text-[#2A1006] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8B47D]">
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 pt-5 text-center text-[0.7rem] text-white/50 md:flex-row md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2.5 font-medium text-white/75 md:justify-start">
              <span className="font-[var(--font-alata)] text-[0.9rem] text-white">Legit Creations</span>
              <span>© {new Date().getFullYear()} LEGIT CREATIONS LTD. All rights reserved.</span>
            </div>
            <div className="tracking-[0.025em] text-[#E8B47D]">Performance is the Product</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
