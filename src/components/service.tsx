"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
const services = [
  {
    number: "01",
    eyebrow: "Design & Development",
    title: "Digital Product Engineering",
    description:
      "You bring the idea whilst we introduce the requirements, and they become thoughtfully designed and developed digital products — websites that work, web apps people actually use, and systems that make your everyday work simpler.",
    tags: [
      { label: "Product Strategy", active: false },
      { label: "UI/UX Design", active: true },
      { label: "Web Development", active: false },
      { label: "Digital Products", active: false },
      { label: "Landing Pages", active: false },
    ],
    image: "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/digital-garden.png",
    imageAlt: "Woman holding a laptop against a red graphic background",
    ctaLabel: "Explore service",
    href: "/services/digital-product-engineering",
  },
  {
    number: "02",
    eyebrow: "Digital Commerce",
    title: "Commerce Solutions",
    description:
      "Talk about Commerce platforms built as all-in-one SaaS, open-source, or headless and custom builds — with storefront, checkout and secure payments through Paystack, Flutterwave and Stripe, plus inventory, fulfilment, marketing and customer support in one system. Get a solution from Us (LGC).",
    tags: [
      { label: "E-commerce", active: true },
      { label: "Digital Storefronts", active: false },
      { label: "Product Catalogues", active: false },
      { label: "Online Shopping", active: false },
      { label: "Commerce Platforms", active: false },
    ],
    image: "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/commerce-garden.jpeg",
    imageAlt: "Digital commerce storefront and online shopping experience",
    ctaLabel: "Explore service",
    href: "/services/commerce-solutions",
  },
  {
    number: "03",
    eyebrow: "Systems & Integration",
    title: "Intelligent Systems & Automation",
    description:
      "Our first class developer team boasts master hands-on skills in creating intelligent systems combining AI, machine learning and automation to handle repetitive work, analyse data and streamline operations — workflow automation across CRM, ERP, finance, HR and support, AI agents for routing, drafting and decision support, and intelligent document processing for invoices, forms and records.",
    tags: [
      { label: "AI Integration", active: true },
      { label: "Workflow Automation", active: false },
      { label: "Systems Setup", active: false },
      { label: "Intelligent Apps", active: false },
      { label: "Business Integration", active: false },
    ],
    image: "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/auto-garden.jpeg",
    imageAlt: "Connected digital systems and intelligent automation",
    ctaLabel: "Explore service",
    href: "/services/intelligent-systems-automation",
  },
] as const;

type Service = (typeof services)[number];

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      <path
        d="M5.5 14.5 14 6m0 0H6.5M14 6v7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceDivider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-2 py-2">
      <span className="h-[6px] w-[6px] rounded-full bg-[#B42824]/25" />
      <span className="h-[6px] w-[42px] rounded-full bg-gradient-to-r from-[#D6342E] to-[#9F3E36]" />
      <span className="h-[6px] w-[6px] rounded-full bg-[#B42824]/25" />
    </div>
  );
}

export default function Services() {
  const prefersReducedMotion = useReducedMotion();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.18 },
        variants: reveal,
      };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="services relative overflow-hidden bg-[#F8F5EF] px-5 py-20 text-[#290F05] sm:px-8 sm:py-20 lg:px-12 lg:py-28 border-0 border-b border-[#D8CEC3]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#290F05/[0.03]_1px,transparent_1px),linear-gradient(to_bottom,#290F05/[0.03]_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_20%,#000_65%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1180px]">
        {/* Section Intro Header */}
        <motion.div
          {...motionProps}
          className="grid gap-8 pb-12 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-14 md:pb-16"
        >
          <div>
            <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#946C00] sm:text-xs">
              <span aria-hidden="true" className="h-px w-7 bg-current" />
              Services
            </p>
            <h2
              id="services-heading"
              className="max-w-[620px] font-brand text-[length:var(--type-display)] font-normal leading-[1.04] tracking-[-0.06em] text-[#17100D]"
            >
              Built for the work
              <span className="block">
                <span className="font-[Georgia,Times_New_Roman,serif] font-medium italic">
                  that moves you
                </span>{" "}
                <span className="font-brand text-[#D98A41]">forward.</span>
              </span>
            </h2>
          </div>

          <div className="max-w-[500px] md:justify-self-end md:pb-1">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A765F]">
              Thoughtful execution. Meaningful outcomes.
            </p>
            <div className="space-y-3 text-[length:var(--type-body)] leading-[1.75] tracking-[0.005em] text-[#2C221E]">
              <p>You have an idea. We turn it into something real.</p>
              <p>
                We listen to what your business needs. We design it clearly. We
                build it properly. We connect it to the tools you already use.
              </p>
              <p>
                We build websites that work. We build web apps people can actually
                use. We build online stores that sell. We build systems that make
                your everyday work simpler.
              </p>
              <p>
                Read through our service list below to see what{" "}
                <strong className="rounded-md border border-[#DECFC1] bg-[#EFE4D9] px-1.5 py-0.5 font-semibold text-[#290F05]">
                  LGC can offer you today.
                </strong>
              </p>
            </div>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="mb-16 border-t border-[#DFD5CA] sm:mb-20 lg:mb-24"
        />

        {/* Services List */}
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {services.map((service, index) => (
            <Fragment key={service.number}>
              <motion.article
                {...motionProps}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }
                }
                className="grid gap-8 md:grid-cols-[minmax(0,1.02fr)_minmax(300px,0.98fr)] md:items-center md:gap-12 lg:gap-16"
              >
                {/* Text & Controls Column */}
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  {/* Editorial Eyebrow with // and ✦ */}
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold tabular-nums tracking-wider text-[#B66A3C]">
                      {service.number}
                    </span>
                    <span aria-hidden="true" className="text-[11px] font-medium text-[#CBB5A4]">
                      {"//"}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A745D]">
                      {service.eyebrow}
                    </span>
                    <span aria-hidden="true" className="ml-0.5 flex items-center gap-1.5">
                      <span className="text-[10px] leading-none text-[#C87D55]">✦</span>
                      <span className="h-px w-8 bg-[#DECFC2]" />
                    </span>
                  </div>

                  {/* High-contrast Editorial Serif Title */}
                  <h3 className="max-w-[540px] font-brand text-[clamp(2.1rem,4.1vw,3.45rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#221612]">
                    {service.title}
                  </h3>

                  {/* Body Copy */}
                  <p className="mt-5 max-w-[510px] text-[length:var(--type-body)] leading-[1.75] text-[#2B221E]">
                    {service.description}
                  </p>

                  {/* Compact Pill Tags with Corner Indicator Dots */}
                  <ul
                    aria-label={`${service.title} capabilities`}
                    className="mt-6 flex max-w-[520px] flex-wrap gap-1.5"
                  >
                    {service.tags.map((tag) => (
                      <li
                        key={tag.label}
                        className={`relative inline-flex items-center rounded-full border px-2.5 py-1 text-[9.5px] font-medium leading-none tracking-[0.015em] transition-all duration-200 sm:text-[10px] ${
                          tag.active
                            ? "border-[#E3B7AD] bg-[#F7E5DF] text-[#7D2B22] shadow-[0_1px_2px_rgba(180,40,36,0.06)]"
                            : "border-[#E3DAD0] bg-[#F3ECE4]/90 text-[#5C493E] hover:border-[#D5C6B8] hover:bg-[#ECE2D7]"
                        }`}
                      >
                        <span>{tag.label}</span>
                        <span
                          aria-hidden="true"
                          className={`absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full ring-2 ring-[#F8F3ED] ${
                            tag.active ? "bg-[#D6342E]" : "bg-[#D5C4B4]"
                          }`}
                        />
                      </li>
                    ))}
                  </ul>

                  {/* Pill CTA Button with Warm Glow */}
                  <Link
                    href={service.href}
                    className="group mt-7 inline-flex min-h-10 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#DC352E] to-[#C2251F] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_22px_-6px_rgba(214,52,46,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-6px_rgba(214,52,46,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none sm:text-[10.5px]"
                    aria-label={`Explore ${service.title}`}
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight />
                  </Link>
                </div>

                {/* Architectural Showcase Frame */}
                <motion.div
                  className={
                    "group relative aspect-[1.18/1] min-h-[250px] overflow-hidden rounded-[1.5rem] border border-[#E6DDD3] bg-[#FBF8F4] p-2.5 shadow-[0_18px_40px_-18px_rgba(41,15,5,0.12)] " +
                    (index % 2 === 1 ? "md:order-1" : "")
                  }
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  {/* Subtle Technical Grid Inside Image Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#290F05/[0.04]_1px,transparent_1px),linear-gradient(to_bottom,#290F05/[0.04]_1px,transparent_1px)] bg-[size:28px_28px]"
                  />

                  {/* Decorative Corner Dot Matrix */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-16 left-5 z-10 grid grid-cols-3 gap-1.5 opacity-35"
                  >
                    {Array.from({ length: 12 }).map((_, dotIndex) => (
                      <span
                        key={dotIndex}
                        className="h-1 w-1 rounded-full bg-[#B49A86]"
                      />
                    ))}
                  </div>

                  {/* Decorative Floating UI Status Pill */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-[#E5DBD0] bg-white/85 px-3 py-1.5 shadow-sm backdrop-blur-md sm:flex"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#D6342E]" />
                    <span className="h-1.5 w-10 rounded-full bg-[#E6DDD3]" />
                  </div>

                  <div className="relative block h-full min-h-[230px] w-full overflow-hidden rounded-[1.1rem]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1180px) 45vw, 520px"
                      priority={index === 0}
                      className={`${
                        index === 0 ? "object-contain bg-white/70" : "object-cover"
                      } transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none`}
                    />

                  </div>
                </motion.div>
              </motion.article>

              {index < services.length - 1 ? <ServiceDivider /> : null}
            </Fragment>
          ))}
        </div>

        {/* Bottom Contact Callout */}
        <motion.div
          {...motionProps}
          className="mt-20 max-w-[560px] sm:mt-24"
        >
          <p className="mb-7 flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8A6D5C] sm:mb-8 sm:text-[11px]">
            <span>Legit Creations Ltd.</span>
            <span aria-hidden="true" className="flex items-center gap-1.5 text-[#B99A85]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B99A85]" />
              <span className="h-px w-7 bg-[#B99A85]" />
            </span>
          </p>

          <h3 className="max-w-[520px] font-brand text-[length:var(--type-section)] font-normal leading-[1.08] tracking-[-0.045em] text-[#231510]">
            Have something in mind? Let’s make it work.
          </h3>

          <div className="mt-9 sm:mt-10">
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#290F05]">
              Get a quote
            </p>
            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 border-b border-[#290F05] pb-1 text-[#290F05] transition-colors duration-300 hover:border-[#C82822] hover:text-[#C82822] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]"
            >
              <span className="font-brand text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] sm:text-[1.8rem]">
                Get a quote
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>

    </section>
  );
}