"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
const styles = `
.services{
    --project-heading: var(--font-alata), sans-serif;
}
`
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

function TeamMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className="h-10 w-10 shrink-0"
    >
      <path fill="#B2B2B2" d="M8 23H6a5 5 0 0 0-5 5v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2a5 5 0 0 0-5-5Zm18 0h-2a5 5 0 0 0-5 5v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2a5 5 0 0 0-5-5Z" />
      <circle cx="7" cy="21.5" r="3.5" fill="#290F05" />
      <circle cx="25" cy="21.5" r="3.5" fill="#290F05" />
      <path fill="#290F05" d="M17 21h-2a5 5 0 0 0-5 5v5h12v-5a5 5 0 0 0-5-5Z" />
      <rect x="7" y="1" width="18" height="12" rx="2" fill="#B2B2B2" />
      <circle cx="16" cy="19" r="4" fill="#B2B2B2" />
      <path stroke="#290F05" strokeLinecap="round" strokeWidth="2" d="M12 7h.5M16 7h.5M20 7h.5" />
    </svg>
  );
}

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

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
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
  const [expandedImage, setExpandedImage] = useState<Service | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!expandedImage) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpandedImage(null);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [expandedImage]);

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
      <style>{styles}</style>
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
            <div className="mb-6 flex items-center gap-4">
              <TeamMark />
              <p className="m-0 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A76536] sm:text-[11px]">
                <span className="text-[#C89B7B]">{"//"}</span>
                <span>Services</span>
                <span className="text-[9px] text-[#D6342E]">✦</span>
                <span className="h-px w-8 bg-[#D8C5B6]" />
              </p>
            </div>
            <h2
              id="services-heading"
              className="max-w-[560px] font-[var(--font-heading)] text-[length:var(--type-display)] font-bold leading-[1.04] tracking-[-0.06em] text-[#231510]"
            >
              Built for the work that{" "}
              <span className="font-[Georgia,Times_New_Roman,serif] font-medium italic text-[#C82822]">
                moves you forward.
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
                  <h3 className="max-w-[540px] font-[var(--font-heading)] text-[clamp(2.1rem,4.1vw,3.45rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#221612]">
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

                  <button
                    type="button"
                    onClick={() => setExpandedImage(service)}
                    aria-label={`Expand image: ${service.imageAlt}`}
                    className="relative block h-full min-h-[230px] w-full cursor-zoom-in overflow-hidden rounded-[1.1rem] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D98A41]"
                  >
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

                    {/* Bottom Frosted Overlay Controls */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#1E130E]/55 via-[#1E130E]/15 to-transparent px-4 pb-3.5 pt-12">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#3B2E28]/55 px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#290F05]/80">
                        <span>View image</span>
                      </span>

                      <span className="grid h-8 w-8 place-items-center rounded-full border border-white/35 bg-white/25 text-white shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4M7 7l-4-4m10 10 4 4M13 7l4-4M7 13l-4 4"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </button>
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

          <h3 className="max-w-[520px] font-[var(--font-heading)] text-[length:var(--type-section)] font-normal leading-[1.08] tracking-[-0.045em] text-[#231510]">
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
              <span className="font-[var(--font-alata)] text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] sm:text-[1.8rem]">
                Get a quote
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#160D09]/90 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setExpandedImage(null);
            }}
            role="presentation"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Expanded image: ${expandedImage.title}`}
              className="relative flex max-h-[92svh] w-full max-w-[1180px] flex-col overflow-hidden rounded-2xl bg-[#F7F2EC] shadow-2xl"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E4DBD0] px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">
                    {expandedImage.eyebrow}
                  </p>
                  <p className="mt-1 truncate font-[var(--font-heading)] text-base font-bold text-[#290F05] sm:text-lg">
                    {expandedImage.title}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setExpandedImage(null)}
                  aria-label="Close expanded image"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#EAE1D7] text-[#290F05] transition-colors hover:bg-[#DDD1C4] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#D98A41]"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="relative min-h-0 flex-1 bg-[#EFE8DF]">
                <Image
                  src={expandedImage.image}
                  alt={expandedImage.imageAlt}
                  width={1800}
                  height={1400}
                  sizes="(max-width: 1180px) 100vw, 1180px"
                  className="h-full max-h-[calc(92svh-100px)] w-full object-contain"
                />
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#E4DBD0] px-4 py-3 text-[10px] text-[#765D50] sm:px-6">
                <span className="uppercase tracking-[0.12em]">Legit Creations Ltd.</span>
                <span>Press Esc or tap outside to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}