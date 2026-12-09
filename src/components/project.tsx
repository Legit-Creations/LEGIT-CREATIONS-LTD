"use client";

import { motion, useReducedMotion } from "framer-motion";

function ArrowUpRight() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[clamp(14px,3.2vw,22px)]"
      whileHover={useReducedMotion() ? undefined : { x: 3, y: -3 }}
      whileTap={useReducedMotion() ? undefined : { x: 2, y: -2 }}
      transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <line x1="6" y1="18" x2="18" y2="6" />
      <polyline points="8 6 18 6 18 16" />
    </motion.svg>
  );
}

function ArrowDiagonal() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[clamp(11px,2vw,16px)] shrink-0"
      whileHover={useReducedMotion() ? undefined : { x: 2, y: 2 }}
      whileTap={useReducedMotion() ? undefined : { x: 1, y: 1 }}
      transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <polyline points="18 8 18 18 8 18" />
    </motion.svg>
  );
}

export default function Project() {
  const shouldReduceMotion = useReducedMotion();
  const revealMotion = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.52,
      ease: [0.2, 0.8, 0.2, 1] as const,
    },
  };

  return (
    <section
      id="projects"
      aria-label="Legit Creations projects"
      className="w-full overflow-hidden border-b border-[#545454] bg-[#141313] py-12 font-[var(--font-inter)] text-[#FCFCFC] antialiased"
    >
      <div className="relative w-full overflow-hidden">
        <motion.img
          src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/project-banner.jpeg"
          alt="Hand holding a stylus over a drawing tablet next to a laptop"
          fetchPriority="high"
          decoding="async"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.68, ease: [0.2, 0.8, 0.2, 1] }}
          className="block h-auto w-full object-cover object-center"
        />
      </div>

      <motion.section  className={`w-full px-5 py-6 sm:px-7 lg:px-8`} {...revealMotion}>
        <p className="m-0 w-full break-words text-[clamp(11px,2.3vw,20px)] font-normal leading-[1.42] tracking-[-0.01em] text-[#FCFCFC]">
          The design projects followed by King Marvis are developed across several design plans with an intelligent and custom-made approach from a developer.
        </p>
      </motion.section>

      <motion.section  className={`w-full px-4 pb-8 text-center sm:pb-10 lg:pb-12`} {...revealMotion}>
        <h2 className="mx-auto mb-6 inline-flex max-w-full flex-col items-center font-[var(--font-alata)] text-[clamp(34px,6.2vw,56px)] font-normal leading-[1.12] tracking-[-0.025em] text-[#FCFCFC] max-[360px]:text-[clamp(30px,8.5vw,34px)]">
          <span className="relative mt-3 inline-block whitespace-nowrap pr-12 max-[360px]:pr-8">
            Our Newest
            <span className="relative top-[0.25em] ml-1 align-baseline font-[var(--font-inter)] text-[clamp(9px,1.6vw,14px)] font-normal tracking-normal text-[#A3A3A3]">
              (2024)
            </span>
          </span>
          <span className="relative mt-0.5 inline-block whitespace-nowrap pl-9 max-[360px]:pl-6">
            <span className="relative -top-[0.15em] mr-2.5 align-baseline font-[var(--font-inter)] text-[clamp(9px,1.6vw,14px)] font-normal tracking-normal text-[#A3A3A3] max-[360px]:mr-1.5">
              Modern
            </span>
            Project
          </span>
        </h2>

        <p className="mx-auto my-0 w-full max-w-[250px] break-words text-[clamp(9px,1.75vw,14.5px)] font-medium leading-[1.5] text-[#FCFCFC] sm:max-w-[360px] lg:max-w-[440px]">
          Sustainability is part of culture, creativity, technology. And entrepreneurship by King Marvis and cuts across all planning decisions, production and testing of a digital creation made with intelligence.
        </p>
      </motion.section>

      <motion.section
        aria-label="Featured Projects"
         className={`w-full`}
       {...revealMotion}>
        <motion.a
          href="https://65dcea70b89a9.site123.me/"
          aria-label="Eagles' Market Consults — Merchandise"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            transition={{ duration: 0.22 }}
            className="group relative block aspect-[800/354] min-h-[195px] w-full overflow-hidden bg-[#1f1a16] text-[#FCFCFC] no-underline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        >
          <motion.img
            src="/IMG_8169.jpeg"
            alt="Boutique shelves displaying curated handbags, wallets, and footwear"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-[center_48%]"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.035 }}
            transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(15,13,11,0.44)_0%,rgba(15,13,11,0.62)_100%)]"
          />

          <div className="relative z-[2] flex h-[calc(100%-clamp(38px,10vw,62px))] flex-col items-center justify-center gap-[clamp(8px,2.2vw,14px)] px-4 pt-3 text-center">
            <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.025 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }} transition={{ duration: 0.28 }} className="relative flex size-[clamp(56px,13.5vw,96px)] shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-white/90 bg-[radial-gradient(circle_at_30%_22%,#fff_0%,#f3eee8_100%)] shadow-[0_2px_4px_rgba(20,19,19,0.55),5px_10px_18px_-2px_rgba(46,30,16,0.52),0_18px_32px_-6px_rgba(20,19,19,0.75),-3px_-2px_12px_rgba(224,48,48,0.12),4px_5px_16px_rgba(235,168,30,0.22),inset_0_2px_3px_rgba(252,252,252,0.96),inset_0_-3px_6px_rgba(163,163,163,0.34)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.025] group-active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none">
              <img
                src="/IMG_8170.png"
                alt="Eagles' Market Consults logo"
                loading="lazy"
                decoding="async"
                className="h-[84%] w-[84%] object-contain"
              />
            </motion.div>

            <motion.h3 whileHover={shouldReduceMotion ? undefined : { y: -1 }} transition={{ duration: 0.28 }} className="m-0 text-[clamp(15px,3.8vw,28px)] font-bold leading-[1.2] tracking-[-0.015em] text-[#FCFCFC] [text-shadow:0_2px_10px_rgba(20,19,19,0.65)] transition-transform duration-300 ">
              Eagles’ Market Consults
            </motion.h3>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-[2] flex h-[clamp(38px,10vw,62px)] items-center justify-between bg-[rgba(15,13,12,0.68)] px-[clamp(18px,4.5vw,38px)] backdrop-blur-[2px]">
            <span className="font-[var(--font-alata)] text-[clamp(12px,2.8vw,19px)] font-bold tracking-[0.01em] text-[#FCFCFC]">
              Merchandise
            </span>
            <ArrowUpRight />
          </div>
        </motion.a>
      </motion.section>

      <motion.section
        aria-label="Interior Categories"
         className={`w-full bg-[#050505] px-[clamp(10px,2.5vw,24px)] py-[clamp(8px,2vw,16px)]`}
       {...revealMotion}>
        <div className="flex w-full flex-row items-stretch justify-between gap-[clamp(8px,2vw,18px)]">
          <motion.a
            href="https://65dcea70b89a9.site123.me/retai/autos"
            aria-label="Automobiles"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            transition={{ duration: 0.22 }}
            className="group relative flex min-h-[68px] min-w-0 flex-1 aspect-[16/9] items-end overflow-hidden bg-[#1f1a16] text-[#FCFCFC] no-underline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
          >
            <motion.img
              src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8187.jpeg"
              alt="Explore the automobiles catalog at Eagles Market Consults, including sedans and SUVs."
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-center"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.045 }}
              transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.78)_0%,rgba(8,8,8,0.28)_55%,rgba(8,8,8,0.14)_100%)]" />
            <div className="relative z-[2] flex w-full items-center justify-between gap-1.5 px-[clamp(8px,1.8vw,16px)] py-[clamp(6px,1.4vw,14px)]">
              <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(10px,2.3vw,18px)] font-medium leading-[1.2] tracking-[-0.01em] text-[#FCFCFC] [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]">
                Automobiles
              </span>
              <ArrowDiagonal />
            </div>
          </motion.a>

          <motion.a
            href="https://65dcea70b89a9.site123.me/retai/home-products"
            aria-label="Home Products"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            transition={{ duration: 0.22 }}
            className="group relative flex min-h-[68px] min-w-0 flex-1 aspect-[16/9] items-end overflow-hidden bg-[#1f1a16] text-[#FCFCFC] no-underline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
          >
            <motion.img
              src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8186.jpeg"
              alt="Discover furniture, decor, appliances, and accessories at Eagles Market Consults."
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-center"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.045 }}
              transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.78)_0%,rgba(8,8,8,0.28)_55%,rgba(8,8,8,0.14)_100%)]" />
            <div className="relative z-[2] flex w-full items-center justify-between gap-1.5 px-[clamp(8px,1.8vw,16px)] py-[clamp(6px,1.4vw,14px)]">
              <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(10px,2.3vw,18px)] font-medium leading-[1.2] tracking-[-0.01em] text-[#FCFCFC] [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]">
                Home Products
              </span>
              <ArrowDiagonal />
            </div>
          </motion.a>

          <motion.a
            href="https://65dcea70b89a9.site123.me/our-services/real-estate-portfolio"
            aria-label="Real Estates"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            transition={{ duration: 0.22 }}
            className="group relative flex min-h-[68px] min-w-0 flex-1 aspect-[16/9] items-end overflow-hidden bg-[#1f1a16] text-[#FCFCFC] no-underline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
          >
            <motion.img
              src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8188.jpeg"
              alt="Explore property listings from Eagles Market Consults."
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-center"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.045 }}
              transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.78)_0%,rgba(8,8,8,0.28)_55%,rgba(8,8,8,0.14)_100%)]" />
            <div className="relative z-[2] flex w-full items-center justify-between gap-1.5 px-[clamp(8px,1.8vw,16px)] py-[clamp(6px,1.4vw,14px)]">
              <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(10px,2.3vw,18px)] font-medium leading-[1.2] tracking-[-0.01em] text-[#FCFCFC] [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]">
                Real Estates
              </span>
              <ArrowDiagonal />
            </div>
          </motion.a>
        </div>
      </motion.section>
    </section>
  );
}
