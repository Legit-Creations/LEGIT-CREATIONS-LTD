"use client";

import Image from "next/image";
import { Alata } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const alata = Alata({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const BANNER_SRC =
  "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/project-banner.jpeg";

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Project() {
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
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full max-w-full overflow-x-clip border-b border-[#545454] bg-[#141313] py-6 font-[var(--font-inter)] text-[#fcfcfc] antialiased"
    >
      {/* Project banner */}
      <div className="relative mb-6 w-full overflow-hidden">
        <Image
          src={BANNER_SRC}
          alt="Hand using a stylus on a drawing tablet beside a laptop"
          width={1600}
          height={900}
          sizes="100vw"
          priority
          className="block h-auto w-full object-cover object-center"
        />
      </div>

      {/* Introduction */}
      <motion.div {...motionProps} className="w-full p-6 sm:p-7 lg:p-8">
        <p className="w-full break-words text-[clamp(11px,2.3vw,20px)] font-normal leading-[1.42] tracking-[-0.01em] text-[#fcfcfc]">
          The design projects followed by King Marvis are developed across
          several design plans with an intelligent and custom-made approach
          from a developer.
        </p>
      </motion.div>

      {/* Featured project heading */}
      <motion.div
        {...motionProps}
        className="w-full px-2.5 pb-8 text-center sm:px-4 sm:pb-10 lg:pb-12"
      >
        <h2
          id="projects-heading"
          className={`${alata.className} mb-6 inline-flex max-w-full flex-col items-center text-[clamp(30px,6.2vw,56px)] font-normal leading-[1.12] tracking-[-0.025em] text-[#fcfcfc]`}
        >
          <span className="relative inline-block whitespace-nowrap pr-8 sm:pr-12">
            Our Newest
            <span className="relative top-[0.25em] ml-1 align-baseline font-[var(--font-inter)] text-[clamp(9px,1.6vw,14px)] font-normal tracking-normal text-[#a3a3a3]">
              (2024)
            </span>
          </span>

          <span className="relative mt-0.5 inline-block whitespace-nowrap pl-6 sm:pl-9">
            <span className="relative -top-[0.15em] mr-1.5 align-baseline font-[var(--font-inter)] text-[clamp(9px,1.6vw,14px)] font-normal tracking-normal text-[#a3a3a3] sm:mr-2.5">
              Modern
            </span>
            Project
          </span>
        </h2>

        <p className="mx-auto w-full max-w-[240px] break-words text-[clamp(9px,1.75vw,14.5px)] font-medium leading-[1.5] tracking-normal text-[#fcfcfc] sm:max-w-[250px]">
          Sustainability is part of culture, creativity, technology. And
          entrepreneurship by King Marvis and cuts across all planning
          decisions, production and testing of a digital creation made with
          intelligence.
        </p>
      </motion.div>

      {/* Eagles' Market Consults project card */}
      <motion.div
        {...motionProps}
        className="w-full px-5 pb-10 sm:px-8 sm:pb-14 lg:px-12"
      >
        <article
          id="eagles-market-consults"
          aria-labelledby="eagles-market-title"
          className="group relative isolate mx-auto aspect-[1.08/1] w-full max-w-[1120px] overflow-hidden bg-[#242222] sm:aspect-[1.65/1] lg:aspect-[2/1]"
        >
          <Image
            src="/IMG_8169.jpeg"
            alt="Eagles' Market Consults project visual"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1120px"
            className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/15 to-black/75"
          />

          {/* 3D-style project identity badge */}
          <div className="absolute left-5 top-5 flex h-[clamp(76px,15vw,132px)] w-[clamp(76px,15vw,132px)] items-center justify-center rounded-[18px] border border-white/25 bg-white/85 p-3 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-[-2deg] sm:left-8 sm:top-8 sm:rounded-[22px] sm:p-4">
            <Image
              src="/IMG_8170.png"
              alt="Eagles' Market Consults logo"
              width={240}
              height={240}
              sizes="(max-width: 640px) 76px, 132px"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Project information */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8 lg:p-10">
            <div className="min-w-0">
              <p className="mb-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-white/70 sm:text-[11px]">
                Featured project
              </p>
              <h3
                id="eagles-market-title"
                className={`${alata.className} text-[clamp(22px,4.3vw,44px)] font-normal leading-tight text-white`}
              >
                Eagles’ Market Consults
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-full border border-white/25 bg-white/10 px-3.5 py-2.5 text-white shadow-lg backdrop-blur-md sm:gap-5 sm:px-5 sm:py-3">
              <span className="text-[10px] font-medium tracking-wide sm:text-xs">
                Merchandise
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/35 transition-transform duration-300 motion-safe:group-hover:translate-x-1 sm:h-9 sm:w-9"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>
        </article>
      </motion.div>
    </section>
  );
}
