import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SITE_URL, generatePageMetadata } from "@/config/branding";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SERVICES, SERVICE_CONTACT } from "@/data/services";

export const metadata: Metadata = {
  ...generatePageMetadata(
    "Services",
    `Explore digital product engineering, commerce solutions, and intelligent systems and automation from ${BRAND.legalName}.`,
    ["software development services Nigeria", "e-commerce solutions West Africa", "business automation"],
  ),
  alternates: { canonical: new URL("/services", SITE_URL).toString() },
  openGraph: {
    type: "website",
    url: new URL("/services", SITE_URL).toString(),
    title: `Services | ${BRAND.name}`,
    description: `Digital product engineering, commerce solutions, and intelligent systems from ${BRAND.legalName}.`,
  },
};

const serviceLayouts = [
  "lg:col-span-7 lg:min-h-[420px]",
  "lg:col-span-5 lg:min-h-[420px]",
  "lg:col-span-12 lg:min-h-[300px] lg:flex-row lg:items-end",
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#171310]">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24 lg:px-14 lg:pt-28">
        <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(240px,360px)] lg:items-end lg:gap-16">
          <div>
            <p className="mb-8 text-[11px] font-bold uppercase tracking-[0.22em] text-[#A65E2E]">
              Legit Creations <span className="mx-2 text-[#C8BDB4]">/</span> What we do
            </p>
            <h1 className="max-w-[980px] font-brand text-[clamp(3.5rem,8.2vw,8rem)] font-medium leading-[0.94] tracking-[-0.065em] text-[#171310]">
              Good technology.
              <span className="block font-[Georgia,Times_New_Roman,serif] font-normal italic tracking-[-0.06em] text-[#A65E2E]">
                Better business.
              </span>
            </h1>
          </div>
          <div className="max-w-sm pb-2 lg:justify-self-end">
            <p className="text-lg leading-8 text-[#65584F] sm:text-xl sm:leading-9">
              We design, build and connect digital systems that help businesses
              work better and move forward.
            </p>
            <Link
              href={SERVICE_CONTACT.href}
              className="group mt-7 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#171310] transition-colors hover:text-[#A65E2E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65E2E]"
            >
              Start a project
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171310] text-white transition-transform group-hover:translate-x-1">
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </header>

        <section aria-labelledby="services-heading" className="mt-24 sm:mt-32 lg:mt-40">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65E2E]">
                Our capabilities
              </p>
              <h2
                id="services-heading"
                className="font-brand text-3xl font-medium tracking-[-0.045em] sm:text-4xl"
              >
                Three ways we create value.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#76685E] sm:text-right">
              Focused expertise, shaped around the work your business needs done.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {SERVICES.map((service, index) => (
              <article
                key={service.slug}
                className={`group flex flex-col justify-between gap-12 rounded-[22px] bg-white p-7 shadow-[0_8px_40px_rgba(37,25,17,0.045)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_54px_rgba(37,25,17,0.09)] sm:p-10 lg:p-12 ${serviceLayouts[index] ?? "lg:col-span-12"}`}
              >
                <div className="flex items-center justify-between gap-6">
                  <span className="font-[Georgia,Times_New_Roman,serif] text-2xl italic text-[#B46A38]">
                    {service.number}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#918278]">
                    {service.eyebrow}
                  </span>
                </div>

                <div className={index === 2 ? "grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-end lg:gap-16" : "max-w-xl"}>
                  <div>
                    <h3 className="max-w-[620px] font-brand text-[clamp(2rem,3.5vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.05em] text-[#171310]">
                      {service.title}
                    </h3>
                  </div>
                  <div className={index === 2 ? "max-w-2xl" : "mt-5"}>
                    <p className="text-base leading-7 text-[#65584F] sm:text-[17px] sm:leading-8">
                      {service.summary}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`Explore ${service.title}`}
                      className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#171310] transition-colors hover:text-[#A65E2E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65E2E]"
                    >
                      Explore service
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 sm:mt-32">
          <div className="overflow-hidden rounded-[24px] bg-[#171310] px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-16">
            <div className="max-w-2xl">
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D99A68]">
                The next step
              </p>
              <h2 className="font-brand text-[clamp(2.5rem,5vw,4.8rem)] font-medium leading-[1] tracking-[-0.055em]">
                Have a business challenge worth solving?
              </h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-[#D1C7C0]">
                Tell us what needs to work better. We’ll help define a practical way forward.
              </p>
            </div>
            <Link
              href={SERVICE_CONTACT.href}
              className="group mt-9 inline-flex min-h-12 shrink-0 items-center justify-center gap-4 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#171310] transition-colors hover:bg-[#F0E7DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99A68] lg:mt-0"
            >
              Talk to our team
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
