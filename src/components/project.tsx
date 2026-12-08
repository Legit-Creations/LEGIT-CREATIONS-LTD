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

const EMC_BG_SRC = "https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8183.jpeg";
const EMC_LOGO_SRC = "/https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8182.png";

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

const EMC_STYLES = `
  .projectEmc {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 800 / 354;
    min-height: 195px;
    overflow: hidden;
    text-decoration: none;
    color: #FCFCFC;
    background-color: #1f1a16;
  }

  .projectEmc__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 48%;
    transform: scale(1.01);
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .projectEmc:hover .projectEmc__bg {
    transform: scale(1.045);
  }

  .projectEmc__overlay {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at 50% 48%,
      rgba(15, 13, 11, 0.44) 0%,
      rgba(15, 13, 11, 0.62) 100%
    );
    pointer-events: none;
  }

  .projectEmc__center {
    position: relative;
    z-index: 2;
    height: calc(100% - clamp(38px, 10vw, 62px));
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 12px 16px 0;
    gap: clamp(8px, 2.2vw, 14px);
  }

  .projectEmc__badge {
    position: relative;
    width: clamp(56px, 13.5vw, 96px);
    height: clamp(56px, 13.5vw, 96px);
    border-radius: 50%;
    background: radial-gradient(
      circle at 30% 22%,
      #ffffff 0%,
      #f3eee8 100%
    );
    border: 1.5px solid rgba(252, 252, 252, 0.92);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
    box-shadow:
      0 2px 4px rgba(20, 19, 19, 0.55),
      5px 10px 18px -2px rgba(46, 30, 16, 0.52),
      0 18px 32px -6px rgba(20, 19, 19, 0.75),
      -3px -2px 12px rgba(224, 48, 48, 0.12),
      4px 5px 16px rgba(235, 168, 30, 0.22),
      inset 0 2px 3px rgba(252, 252, 252, 0.96),
      inset 0 -3px 6px rgba(163, 163, 163, 0.34);
    transition:
      transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .projectEmc__badge img {
    width: 84%;
    height: 84%;
    object-fit: contain;
  }

  .projectEmc:hover .projectEmc__badge {
    transform: translateY(-3px) scale(1.03);
    box-shadow:
      0 4px 6px rgba(20, 19, 19, 0.55),
      7px 14px 24px -2px rgba(46, 30, 16, 0.52),
      0 24px 40px -6px rgba(20, 19, 19, 0.75),
      -4px -3px 14px rgba(224, 48, 48, 0.12),
      5px 7px 20px rgba(235, 168, 30, 0.22),
      inset 0 2px 4px rgba(252, 252, 252, 0.96),
      inset 0 -3px 7px rgba(163, 163, 163, 0.34);
  }

  .projectEmc__title {
    font-family: var(--font-inter), sans-serif;
    font-size: clamp(15px, 3.8vw, 28px);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: #FCFCFC;
    text-shadow: 0 2px 10px rgba(20, 19, 19, 0.65);
  }

  .projectEmc__footer {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 2;
    height: clamp(38px, 10vw, 62px);
    padding: 0 clamp(18px, 4.5vw, 38px);
    background-color: rgba(15, 13, 12, 0.68);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .projectEmc__category {
    font-family: "Alata", sans-serif;
    font-size: clamp(12px, 2.8vw, 19px);
    font-weight: 700;
    letter-spacing: 0.01em;
    color: #FCFCFC;
  }

  .projectEmc__arrow {
    width: clamp(14px, 3.2vw, 22px);
    height: clamp(14px, 3.2vw, 22px);
    color: #FCFCFC;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .projectEmc:hover .projectEmc__arrow {
    transform: translate(3px, -3px);
  }

  @media (prefers-reduced-motion: reduce) {
    .projectEmc__bg,
    .projectEmc__badge,
    .projectEmc__arrow {
      transition: none;
    }
  }
`;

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
      <style>{EMC_STYLES}</style>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.012 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-6 w-full overflow-hidden"
      >
        <Image
          src={BANNER_SRC}
          alt="Hand holding a stylus over a drawing tablet next to a laptop"
          width={1600}
          height={900}
          sizes="100vw"
          priority
          className="block h-auto w-full object-cover object-center"
        />
      </motion.div>

      <motion.div {...motionProps} className="w-full p-6 sm:p-7 lg:p-8">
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

      <motion.div {...motionProps} className="w-full">
        <motion.a
          href="#eagles-market-consults"
          className="projectEmc"
          aria-label="Eagles' Market Consults — Merchandise"
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.997 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={EMC_BG_SRC}
            alt="Boutique shelves displaying curated handbags, wallets, and footwear"
            className="projectEmc__bg"
            loading="lazy"
            decoding="async"
          />

          <div className="projectEmc__overlay" />

          <div className="projectEmc__center">
            <div className="projectEmc__badge">
              <img
                src={EMC_LOGO_SRC}
                alt="Eagles' Market Consults logo"
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="projectEmc__title">Eagles’ Market Consults</h3>
          </div>

          <div className="projectEmc__footer">
            <span className="projectEmc__category">Merchandise</span>
            <svg
              className="projectEmc__arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="6" y1="18" x2="18" y2="6" />
              <polyline points="8 6 18 6 18 16" />
            </svg>
          </div>
        </motion.a>
      </motion.div>
    </section>
  );
}