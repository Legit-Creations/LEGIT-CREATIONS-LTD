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
      className="w-full max-w-full overflow-x-clip border-b border-[#545454] bg-[#141313] font-[var(--font-inter)] text-[#fcfcfc] antialiased py-6"
    >
      <div className="relative w-full overflow-hidden mb-6">
        <Image
          src={BANNER_SRC}
          alt="Hand holding a stylus over a drawing tablet next to a laptop"
          width={1600}
          height={900}
          sizes="100vw"
          priority
          className="block h-auto w-full object-cover object-center"
        />
      </div>

      <motion.div
        {...motionProps}
        className="w-full p-6 sm:p-7 lg:p-8"
      >
        <p className="w-full break-words text-[clamp(11px,2.3vw,20px)] font-normal leading-[1.42] tracking-[-0.01em] text-[#fcfcfc]">
          The design projects followed by King Marvis are developed across
          several design plans with an intelligent and custom-made approach
          from a developer.
        </p>
      </motion.div>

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

        <p className="mx-auto w-full max-w-[240px] break-words font-[var(--font-inter)] text-[clamp(9px,1.75vw,14.5px)] font-medium leading-[1.5] tracking-normal text-[#fcfcfc] sm:max-w-[250px]">
          Sustainability is part of culture, creativity, technology. And
          entrepreneurship by King Marvis and cuts across all planning
          decisions, production and testing of a digital creation made with
          intelligence.
        </p>
      </motion.div>
    </section>
  );
}