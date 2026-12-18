import Link from "next/link";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { SERVICES, SERVICE_CONTACT } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#140B07]">
      <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-14 sm:px-8 sm:pb-32 sm:pt-20 lg:px-12">
        {/* Editorial Hero — clean, open, zero decorative lines */}
        <header className="max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#9A5A2A]">
            Legit Creations
          </p>
          <h1 className="font-brand text-[clamp(2.8rem,6.8vw,6rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[#140B07]">
            Built to work.
            <span className="block">
              <span className="font-[Georgia,Times_New_Roman,serif] font-normal italic">
                Designed to
              </span>{" "}
              <span className="text-[#C87533]">scale.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#59463C]">
            Digital products, commerce platforms, and automated systems engineered
            around real business goals.
          </p>
          <Link
            href={SERVICE_CONTACT.href}
            className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#140B07] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-[#3A2318] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87533]"
          >
            Get a quote
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </header>

        {/* Services Grid — luminous white cards, no borders or harsh lines */}
        <section
          aria-labelledby="services-list-heading"
          className="mt-20 sm:mt-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2
              id="services-list-heading"
              className="font-brand text-3xl font-medium tracking-[-0.03em] text-[#140B07] sm:text-4xl"
            >
              Services
            </h2>
            <p className="text-sm font-medium text-[#705B50]">
              Three core disciplines. One focused partner.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group flex min-h-full flex-col rounded-2xl bg-white p-8 shadow-[0_4px_24px_rgba(20,11,7,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(20,11,7,0.08)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold tabular-nums tracking-[0.16em] text-[#C87533]">
                    {service.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C776B]">
                    {service.eyebrow}
                  </span>
                </div>

                <h3 className="mt-10 font-brand text-2xl font-medium leading-tight tracking-[-0.025em] text-[#140B07]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm font-semibold leading-6 text-[#8C5229]">
                  {service.outcomeHeadline}
                </p>
                <p className="mt-4 flex-1 text-[15px] leading-7 text-[#5E4A40]">
                  {service.summary}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-10 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#140B07] transition-colors group-hover:text-[#C87533] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87533]"
                  aria-label={`Explore ${service.title}`}
                >
                  View details
                  <MoveUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* High-Contrast Dark CTA Band — clean editorial anchor */}
        <section className="mt-20 sm:mt-24">
          <div className="flex flex-col gap-8 rounded-2xl bg-[#140B07] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div className="max-w-xl">
              <h2 className="font-brand text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
                Ready to build?
              </h2>
              <p className="mt-3 text-base leading-7 text-[#D4C7BE]">
                Share your scope and timeline. We will respond with a clear plan.
              </p>
            </div>
            <Link
              href={SERVICE_CONTACT.href}
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#140B07] transition-all hover:bg-[#F3EAE2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87533]"
            >
              {SERVICE_CONTACT.href === "/contact" ? "Get a quote" : "Contact us"}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
