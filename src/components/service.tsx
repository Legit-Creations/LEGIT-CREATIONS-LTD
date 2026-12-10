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

const services = [
  {
    number: "01",
    eyebrow: "Design & Development",
    title: "Digital Product Engineering",
    description:
      "You bring the idea  whilst we introduce the requirements, and they become thoughtfully designed and developed digital products — websites that work, web apps people actually use, and systems that make your everyday work simpler.",
    tags: ["Product Strategy", "UI/UX Design", "Web Development", "Digital Products", "Landing Pages"],
    image: "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/digital-garden.png",
    imageAlt: "Woman holding a laptop against a red graphic background",
    href: "/services/digital-product-engineering",
  },
  {
    number: "02",
    eyebrow: "Digital Commerce",
    title: "Commerce Solutions",
    description:
      "Talk about Commerce platforms built as all-in-one SaaS, open-source, or headless and custom builds — with storefront, checkout and secure payments through Paystack, Flutterwave and Stripe, plus inventory, fulfilment, marketing and customer support in one system. get a solution from Us (LGC)",
    tags: ["E-commerce", "Digital Storefronts", "Product Catalogues", "Online Shopping", "Commerce Platforms"],
    image: "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/commerce-garden.jpeg",
    imageAlt: "Digital commerce storefront and online shopping experience",
    href: "/services/commerce-solutions",
  },
  {
    number: "03",
    eyebrow: "Systems & Integration",
    title: "Intelligent Systems & Automation",
    description:
      "Our first class developer team boasts master hands-on skills in creating Intelligent systems combining AI, machine learning and automation to handle repetitive work, analyse data and streamline operations — workflow automation across CRM, ERP, finance, HR and support, AI agents for routing, drafting and decision support, and intelligent document processing for invoices, forms and records.",
    tags: ["AI Integration", "Workflow Automation", "Systems Setup", "Intelligent Apps", "Business Integration"],
    image: "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/auto-garden.jpeg",
    imageAlt: "Connected digital systems and intelligent automation",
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
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
      <path d="M5.5 14.5 14 6m0 0H6.5M14 6v7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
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
    <div aria-hidden="true" className="flex items-center justify-center gap-2 py-1">
      <span className="h-[7px] w-[7px] rounded-full bg-[#B428243B]" />
      <span className="h-[7px] w-[38px] rounded-full bg-[#9F3E36]" />
      <span className="h-[7px] w-[7px] rounded-full bg-[#B428243B]" />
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
      className="relative overflow-hidden bg-whitesmoke px-5 py-20 text-[#290F05] sm:px-8 sm:py-24 lg:px-12 lg:py-28 border-0 border-b border-[#545454]"
    >
      <div className="mx-auto max-w-[1180px]">
        <motion.div
          {...motionProps}
          className="grid gap-8 pb-12 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-14 md:pb-16"
        >
          <div>
            <div className="mb-6 flex items-center gap-4">
              <TeamMark />
              <p className="m-0 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6048] sm:text-[11px]">
                <span className="h-px w-6 bg-[#B98255]" />
                Services
              </p>
            </div>
            <h2
              id="services-heading"
              className="max-w-[560px] font-[var(--font-questrial)] text-[clamp(2.7rem,6.3vw,5.5rem)] leading-[0.98] tracking-[-0.055em] text-[#290F05]"
            >
              Built for the{" "}
              <span className="text-[#B42824]">work that moves you forward.</span>
            </h2>
          </div>

          <div className="max-w-[500px] md:justify-self-end md:pb-1">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A765F]">
              Thoughtful execution. Meaningful outcomes.
            </p>
            <div className="space-y-3 text-[14px] leading-[1.5] tracking-[0.01em] text-black sm:text-[15px]">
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
                <strong className="rounded-sm bg-[#E4D5C7] px-1.5 py-0.5 font-semibold text-[#290F05]">
                  LGC can offer you today.
                </strong>
              </p>
            </div>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="mb-16 border-t border-[#545454] sm:mb-20 lg:mb-24"
        />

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
              className="grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(300px,0.9fr)] md:items-center md:gap-12 lg:gap-20"
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="font-[var(--font-questrial)] text-xs tabular-nums text-[#A76536]">{service.number}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#947B6D]">{service.eyebrow}</span>
                </div>

                <h3 className="max-w-[560px] font-[var(--font-questrial)] text-[clamp(2rem,4vw,3.55rem)] leading-[1.04] tracking-[-0.045em] text-[#290F05]">
                  {service.title}
                </h3>

                <p className="mt-5 max-w-[510px] text-[14px] leading-[1.5] text-black sm:text-[15px]">
                  {service.description}
                </p>

                <ul aria-label={`${service.title} capabilities`} className="mt-6 flex max-w-[560px] flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="inline-flex min-h-8 items-center rounded-full bg-[#E9E3DC] px-3 py-1.5 text-[10px] font-medium leading-none tracking-[0.01em] text-[#634B3F] transition-colors duration-200 hover:bg-[#DED3C8] sm:text-[11px]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="group mt-7 inline-flex min-h-11 items-center justify-center gap-3 bg-[#D6342E] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.09em] text-white shadow-[0_1px_0_rgba(41,15,5,0.04)] transition-all duration-200 hover:bg-white hover:text-[#B42824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none sm:text-[11px]"
                  aria-label={`Explore ${service.title}`}
                >
                  <span>Explore service</span>
                  <ArrowUpRight />
                </Link>
              </div>

              <motion.div
                className={
                  "relative aspect-[1.28/1] min-h-[220px] overflow-hidden rounded-[1.35rem] bg-[#E8E1D9] " +
                  (index % 2 === 1 ? "md:order-1" : "")
                }
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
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
                    preload={index === 0}
                    className={`${index === 0 ? "object-contain bg-white" : "object-cover"} transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none`}
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#1D100B]/60 to-transparent px-4 pb-4 pt-12 text-[10px] font-semibold uppercase tracking-[0.14em] text-white opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <span>View image</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 backdrop-blur-sm">
                      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4M7 7l-4-4m10 10 4 4M13 7l4-4M7 13l-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    </span>
                  </span>
                </button>
              </motion.div>
            </motion.article>
              {index < services.length - 1 ? <ServiceDivider /> : null}
            </Fragment>
          ))}
        </div>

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

          <h3 className="max-w-[520px] font-[var(--font-questrial)] text-[clamp(2.35rem,5.4vw,3.35rem)] leading-[1.02] tracking-[-0.055em] text-[#290F05]">
            Have something in mind? Let’s make it work.
          </h3>

          <div className="mt-9 sm:mt-10">
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#290F05]">
              Get a quote
            </p>
            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 border-b border-[#290F05] pb-1 text-[#290F05] transition-colors duration-300 hover:border-[#A76536] hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]"
            >
              <span className="font-[var(--font-questrial)] text-[1.65rem] leading-tight tracking-[-0.035em] sm:text-[1.8rem]">
                Get a quote
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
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
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Expanded image: ${expandedImage.title}`}
              className="relative flex max-h-[92svh] w-full max-w-[1180px] flex-col overflow-hidden rounded-2xl bg-[#F1EEE9] shadow-2xl"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">{expandedImage.eyebrow}</p>
                  <p className="mt-1 truncate font-[var(--font-questrial)] text-base text-[#290F05] sm:text-lg">{expandedImage.title}</p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setExpandedImage(null)}
                  aria-label="Close expanded image"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E8E1D9] text-[#290F05] transition-colors hover:bg-[#D9CFC4] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#D98A41]"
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
