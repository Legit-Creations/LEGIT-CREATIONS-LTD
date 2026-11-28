"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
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

type Service = (typeof services)[number];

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
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  const [expandedImage, setExpandedImage] = useState<Service | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!expandedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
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
      className="relative overflow-hidden bg-[#F1EEE9] px-5 py-20 text-[#290F05] sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1180px]">
        <motion.div
          {...motionProps}
          className="grid gap-8 border-b border-[#290F05]/20 pb-12 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-14 md:pb-16"
        >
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
        </motion.div>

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
            <motion.article
              key={service.number}
              {...motionProps}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }
              }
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

                <p className="mt-5 max-w-[510px] text-[14px] leading-[1.5] text-[#634B3F] sm:text-[15px]">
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

              <motion.div
                className={
                  "relative aspect-[1.24/1] min-h-[220px] overflow-hidden bg-[#E5DED5] " +
                  (index % 2 === 1 ? "md:order-1" : "")
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedImage(service)}
                  aria-label={`Expand image: ${service.imageAlt}`}
                  className="group relative block h-full min-h-[220px] w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-5px] focus-visible:outline-[#D98A41]"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1180px) 45vw, 500px"
                    priority={index === 0}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#1D100B]/65 to-transparent px-4 pb-4 pt-12 text-[10px] font-semibold uppercase tracking-[0.14em] text-white opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <span>View image</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/10 backdrop-blur-sm">
                      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4M7 7l-4-4m10 10 4 4M13 7l4-4M7 13l-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    </span>
                  </span>
                </button>
              </motion.div>
            </motion.article>
          ))}
        </div>

        <motion.div
          {...motionProps}
          className="mt-16 flex flex-col gap-7 border-t border-[#290F05]/20 pt-10 sm:mt-20 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6033]">
              Legit Creations Ltd.
            </p>
            <h3 className="max-w-[580px] font-[var(--font-questrial)] text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.05em] text-[#290F05]">
              Have something in mind? Let’s make it work.
            </h3>
          </div>
          <Link
            href="/contact"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-6 border border-[#290F05] px-6 py-3 text-[11px] font-semibold tracking-[0.08em] text-[#290F05] transition-colors duration-300 hover:border-[#D98A41] hover:bg-[#D98A41] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none"
          >
            <span>Get a quote</span>
            <ArrowUpRight />
          </Link>
        </motion.div>
      </div>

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
              role="dialog"
              aria-modal="true"
              aria-label={`Expanded image: ${expandedImage.title}`}
              className="relative flex max-h-[92svh] w-full max-w-[1180px] flex-col overflow-hidden border border-white/15 bg-[#F1EEE9] shadow-2xl"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#290F05]/15 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">
                    {expandedImage.eyebrow}
                  </p>
                  <p className="mt-1 truncate font-[var(--font-questrial)] text-base text-[#290F05] sm:text-lg">
                    {expandedImage.title}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setExpandedImage(null)}
                  aria-label="Close expanded image"
                  className="grid h-10 w-10 shrink-0 place-items-center border border-[#290F05]/20 text-[#290F05] transition-colors hover:border-[#290F05] hover:bg-[#290F05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#D98A41]"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="relative min-h-0 flex-1 bg-[#E5DED5]">
                <Image
                  src={expandedImage.image}
                  alt={expandedImage.imageAlt}
                  width={1800}
                  height={1400}
                  sizes="(max-width: 1180px) 100vw, 1180px"
                  className="h-full max-h-[calc(92svh-100px)] w-full object-contain"
                  priority
                />
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 text-[10px] text-[#765D50] sm:px-6">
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
