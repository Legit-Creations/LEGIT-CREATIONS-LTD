import Link from "next/link";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { SERVICES, SERVICE_CONTACT } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F1EEE9] text-[#290F05]">
      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:px-12">
        <header className="relative overflow-hidden rounded-[1.5rem] bg-[#EAE3DB] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#B98255]/20 sm:h-96 sm:w-96"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 right-24 h-64 w-64 rounded-full border border-[#B98255]/15"
          />
          <div className="relative max-w-4xl">
            <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#946C00] sm:text-xs">
              <span aria-hidden="true" className="h-px w-7 bg-current" />
              What we do at Legit Creations
            </p>
            <h1 className="max-w-4xl font-brand text-[clamp(2.8rem,7vw,6.4rem)] font-normal leading-[1.04] tracking-[-0.055em] text-[#17100D]">
              Thoughtful technology.
              <span className="block">
                <span className="font-[Georgia,Times_New_Roman,serif] font-medium italic">
                  Meaningful
                </span>{" "}
                <span className="font-brand text-[#D98A41]">outcomes.</span>
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-[#634B3F] sm:text-lg sm:leading-8">
              We turn business requirements into useful digital products,
              connected commerce experiences and intelligent systems — with
              practical thinking behind every build.
            </p>
            <Link
              href={SERVICE_CONTACT.href}
              className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#290F05] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F1EEE9] transition-colors hover:bg-[#543426] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]"
            >
              Get a quote
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </header>

        <section aria-labelledby="services-list-heading" className="pt-16 sm:pt-20">
          <div className="flex flex-col justify-between gap-5 border-b border-[#D8CBBF] pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A76536] sm:text-xs">
                Our capabilities
              </p>
              <h2
                id="services-list-heading"
                className="font-brand text-3xl leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl"
              >
                Explore our services.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#765D50] sm:text-base">
              Three connected areas of work, each designed to solve a
              different part of your digital and operational challenges.
            </p>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group flex min-h-full flex-col rounded-2xl border border-[#DED2C7] bg-[#F8F5F1] p-6 transition-colors duration-300 hover:border-[#B98255] sm:p-7 lg:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tabular-nums tracking-[0.16em] text-[#A76536]">
                    {service.number}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#947B6D]">
                    {service.eyebrow}
                  </span>
                </div>

                <h3 className="mt-10 font-brand text-2xl leading-tight tracking-[-0.025em] text-[#290F05] sm:text-[1.75rem]">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm font-medium leading-6 text-[#8A6048]">
                  {service.outcomeHeadline}
                </p>
                <p className="mt-4 flex-1 text-sm leading-7 text-[#765D50]">
                  {service.summary}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-9 inline-flex w-fit items-center gap-2 border-b border-[#B98255]/60 pb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#44291D] transition-colors hover:border-[#A76536] hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]"
                  aria-label={`Explore ${service.title}`}
                >
                  Explore service
                  <MoveUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-[#D8CBBF] pt-10 sm:mt-20 sm:pt-14">
          <div className="flex flex-col gap-6 rounded-2xl bg-[#EAE3DB] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">
                Start a conversation
              </p>
              <h2 className="font-brand text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
                Have a challenge in mind?
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#765D50]">
                Tell us what you are trying to achieve. We will help you
                identify a practical way forward.
              </p>
            </div>
            <Link
              href={SERVICE_CONTACT.href}
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#290F05] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F1EEE9] transition-colors hover:bg-[#543426] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]"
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
