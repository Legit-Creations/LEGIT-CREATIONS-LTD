"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import type { ServiceSlug } from "@/data/services";
import {
  RevealContainer,
  RevealLine,
  RevealSection,
} from "@/components/motion/Reveal";

interface GetaQuoteProps {
  initialService?: ServiceSlug;
  initialValues?: {
    name?: string;
    email?: string;
    organization?: string;
    inquiry?: string;
    message?: string;
  };
  companyName: string;
  contactEmail: string;
  inquiryOptions: readonly { value: string; label: string }[];
}

type SubmissionState = "idle" | "submitting" | "success" | "error";

export default function GetaQuote({
  initialService,
  initialValues,
  companyName,
  contactEmail,
  inquiryOptions,
}: GetaQuoteProps) {
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setSubmissionState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }

      form.reset();
      setSubmissionState("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
      setSubmissionState("error");
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#111111]">
      <section className="border-b border-black/10">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
          <RevealContainer className="max-w-4xl" staggerDelay={0.075}>
            <RevealLine as="p" className="mb-6 text-[10px] font-medium uppercase tracking-[0.45em] text-black/45">
              Contact
            </RevealLine>
            <h1 className="font-display text-6xl uppercase leading-[0.88] tracking-[-0.04em] sm:text-7xl lg:text-[9rem]">
              <RevealLine as="span">Let&apos;s</RevealLine>
              <RevealLine as="span">Talk.</RevealLine>
            </h1>
            <RevealLine as="p" className="mt-10 max-w-2xl text-base leading-8 text-black/55 sm:text-lg">
              For business inquiries, partnerships, digital projects,
              investment opportunities, Software-as-a-Service and Business 2 Business
              Integration or other matters concerning {companyName}, use the form below.
            </RevealLine>
          </RevealContainer>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <RevealSection>
            <p className="text-[9px] uppercase tracking-[0.45em] text-black/40">
              Get in touch
            </p>
            <h2 className="mt-5 max-w-md font-display text-3xl uppercase leading-tight sm:text-4xl">
              A direct line for meaningful conversations.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-black/55">
              Tell us what you are working on, what you need, or what you
              would like to explore. Provide enough context for the right response.
            </p>
            <div className="mt-14 border-t border-black/10 pt-8">
              <p className="text-[9px] uppercase tracking-[0.4em] text-black/40">
                Areas of interest
              </p>
              <ul className="mt-5 space-y-3 text-sm text-black/70">
                {inquiryOptions.map((option) => (
                  <li key={option.value}>{option.label}</li>
                ))}
              </ul>
            </div>
          </RevealSection>

          <RevealSection delay={0.12}>
            {submissionState === "success" ? (
              <div className="border border-black/10 bg-white p-8 sm:p-12" role="status" aria-live="polite">
                <CheckCircle2 size={28} strokeWidth={1.5} className="text-[#B08A32]" />
                <h2 className="mt-8 font-display text-3xl uppercase">
                  Message received.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-black/55">
                  Thank you for contacting {companyName}. Your enquiry has been
                  sent to our team. We will respond using the email address you provided.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmissionState("idle")}
                  className="mt-8 inline-flex items-center gap-2 border-b border-black pb-2 text-[10px] font-medium uppercase tracking-[0.3em] transition-opacity hover:opacity-50"
                >
                  Send another message
                  <ArrowUpRight size={13} />
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border border-black/10 bg-white p-7 sm:p-10 lg:p-12"
              >
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-[9px] uppercase tracking-[0.35em] text-black/45">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      defaultValue={initialValues?.name}
                      placeholder="Your name"
                      className="mt-3 w-full border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-[#B08A32]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-[9px] uppercase tracking-[0.35em] text-black/45">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      defaultValue={initialValues?.email}
                      placeholder="you@company.com"
                      className="mt-3 w-full border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-[#B08A32]"
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <label htmlFor="organization" className="text-[9px] uppercase tracking-[0.35em] text-black/45">
                    Organization
                  </label>
                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    maxLength={120}
                    autoComplete="organization"
                    defaultValue={initialValues?.organization}
                    placeholder="Company or organization (optional)"
                    className="mt-3 w-full border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-[#B08A32]"
                  />
                </div>

                <div className="mt-8">
                  <label htmlFor="inquiry" className="text-[9px] uppercase tracking-[0.35em] text-black/45">
                    Reason for contacting
                  </label>
                  <select
                    id="inquiry"
                    name="inquiry"
                    defaultValue={initialValues?.inquiry ?? initialService ?? ""}
                    required
                    className="mt-3 w-full border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none focus:border-[#B08A32]"
                  >
                    <option value="" disabled>Select an option</option>
                    {inquiryOptions.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-8">
                  <label htmlFor="message" className="text-[9px] uppercase tracking-[0.35em] text-black/45">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={7}
                    minLength={10}
                    maxLength={2000}
                    defaultValue={initialValues?.message}
                    placeholder="Tell us what you would like to discuss..."
                    className="mt-3 w-full resize-none border border-black/10 bg-[#FAFAF8] p-4 text-sm leading-7 outline-none transition-colors placeholder:text-black/25 focus:border-[#B08A32]"
                  />
                </div>

                <div
                  className="absolute -left-[10000px] h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="website">Leave this field empty</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {errorMessage && (
                  <p className="mt-6 text-sm text-red-700" role="alert" aria-live="assertive">
                    {errorMessage}
                    {" "}
                    You can also email us at{" "}
                    <a className="underline underline-offset-4" href={`mailto:${contactEmail}`}>
                      {contactEmail}
                    </a>.
                  </p>
                )}

                <div className="mt-8 flex flex-col gap-5 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[10px] leading-5 text-black/35">
                    By submitting this form, you agree to be contacted regarding your inquiry.
                  </p>
                  <button
                    type="submit"
                    disabled={submissionState === "submitting"}
                    className="group inline-flex items-center justify-center gap-3 bg-[#111111] px-7 py-4 text-[10px] font-medium uppercase tracking-[0.3em] text-white transition-colors hover:bg-[#B08A32] hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submissionState === "submitting" ? (
                      <>
                        Sending
                        <LoaderCircle size={14} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </RevealSection>
        </div>
      </section>

      <footer className="border-t border-black/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p className="text-[9px] uppercase tracking-[0.35em] text-black/35">{companyName}</p>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/30">Contact &amp; Correspondence</p>
        </div>
      </footer>
    </main>
  );
}
