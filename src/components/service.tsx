"use client";

import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    eyebrow: "Design & Development",
    title: "Digital Product Engineering",
    description:
      "Turning ideas and business requirements into thoughtfully designed and developed digital products.",
    tags: [
      "Product Strategy",
      "UI/UX Design",
      "Web Development",
      "Digital Products",
      "Landing Pages",
    ],
    image:
      "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/digital-service.png",
    imageAlt: "Digital product design and software engineering",
    href: "/services/digital-product-engineering",
  },
  {
    number: "02",
    eyebrow: "Digital Commerce",
    title: "Commerce Solutions",
    description:
      "Building digital commerce experiences that help businesses present, manage and sell their products and services online.",
    tags: [
      "E-commerce",
      "Digital Storefronts",
      "Product Catalogues",
      "Online Shopping",
      "Commerce Platforms",
    ],
    image:
      "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/commerce-service.png",
    imageAlt: "Digital commerce storefront and online shopping experience",
    href: "/services/commerce-solutions",
  },
  {
    number: "03",
    eyebrow: "Systems & Integration",
    title: "Intelligent Systems & Automation",
    description:
      "Connecting AI capabilities, automations and digital systems to simplify operations and improve how businesses work.",
    tags: [
      "AI Integration",
      "Workflow Automation",
      "Systems Setup",
      "Intelligent Apps",
      "Business Integration",
    ],
    image:
      "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/integration-service.png",
    imageAlt: "Connected digital systems and intelligent automation",
    href: "/services/intelligent-systems-automation",
  },
] as const;

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      <path
        d="M5.5 14.5 14 6m0 0H6.5M14 6v7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#F1EEE9] px-5 py-20 text-[#290F05] sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 border-b border-[#290F05]/20 pb-12 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-14 md:pb-16">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6033]">
              <span className="h-px w-7 bg-[#D98A41]" />
              Services
            </p>
            <h2
              id="services-heading"
              className="max-w-[560px] font-[var(--font-questrial)] text-[clamp(2.7rem,6.3vw,5.7rem)] leading-[0.98] tracking-[-0.055em] text-[#290F05]"
            >
              LGC is Built for the{" "}
              <span className="text-[#A76536]">Hard Middle Part.</span>
            </h2>
          </div>

          <div className="max-w-[470px] md:justify-self-end md:pb-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6033]">
              Thoughtful execution. Meaningful outcomes.
            </p>
            <p className="text-[15px] leading-[1.8] text-[#563D32] sm:text-base">
              A deliberately small, senior-led team — with no junior handoffs.
              We design and develop digital products that solve real business
              problems, from business websites to complex web and commercial
              applications.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between py-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A7164]">
            What we do
          </p>
          <p className="font-[var(--font-questrial)] text-sm tracking-[0.12em] text-[#8A7164]">
            01 <span className="px-1 text-[#D98A41]">—</span> 03
          </p>
        </div>

        <div className="divide-y divide-[#290F05]/20 border-y border-[#290F05]/20">
          {services.map((service, index) => (
            <article
              key={service.number}
              className="grid gap-7 py-9 sm:py-12 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.82fr)] md:items-center md:gap-12 lg:gap-20"
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <div className="mb-6 flex items-center gap-3">
                  <span className="font-[var(--font-questrial)] text-sm tabular-nums text-[#B16E3D]">
                    {service.number}
                  </span>
                  <span className="h-px w-8 bg-[#D98A41]/70" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8A7164]">
                    {service.eyebrow}
                  </span>
                </div>

                <h3 className="max-w-[560px] font-[var(--font-questrial)] text-[clamp(2rem,4vw,3.55rem)] leading-[1.04] tracking-[-0.045em] text-[#290F05]">
                  {service.title}
                </h3>

                <p className="mt-5 max-w-[510px] text-[14px] leading-[1.8] text-[#634B3F] sm:text-[15px]">
                  {service.description}
                </p>

                <ul
                  aria-label={`${service.title} capabilities`}
                  className="mt-6 flex max-w-[540px] flex-wrap gap-2"
                >
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-[#290F05]/15 px-3 py-2 text-[10px] font-medium tracking-[0.025em] text-[#684E40] sm:text-[11px]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="group mt-8 inline-flex min-h-12 items-center justify-center gap-5 border border-[#290F05] bg-[#290F05] px-5 py-3 text-[11px] font-semibold tracking-[0.08em] text-[#F1EEE9] transition-colors duration-300 hover:border-[#D98A41] hover:bg-[#D98A41] hover:text-[#290F05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none"
                  aria-label={`Explore ${service.title}`}
                >
                  <span>Explore service</span>
                  <ArrowUpRight />
                </Link>
              </div>

              <div
                className={
                  "relative aspect-[1.24/1] min-h-[220px] overflow-hidden bg-[#E5DED5] " +
                  (index % 2 === 1 ? "md:order-1" : "")
                }
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1180px) 45vw, 500px"
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-7 border-t border-[#290F05]/20 pt-10 sm:mt-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6033]">
              Legit Creations Ltd.
            </p>
            <h3 className="max-w-[580px] font-[var(--font-questrial)] text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.05em] text-[#290F05]">
              Have something in mind? Let’s make it work.
            </h3>
          </div>
          <Link
            href="/get-a-quote"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-6 border border-[#290F05] px-6 py-3 text-[11px] font-semibold tracking-[0.08em] text-[#290F05] transition-colors duration-300 hover:border-[#D98A41] hover:bg-[#D98A41] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none"
          >
            <span>Get a quote</span>
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
