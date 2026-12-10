"use client";

import { useEffect, useRef } from "react";

const revealTargets = "[data-project-reveal]";

const styles = `
  .lgc-project-page {
    --project-bg: #141313;
    --project-white: #fcfcfc;
    --project-muted: #a3a3a3;
    --project-font: var(--font-inter), "Inter", sans-serif;
    --project-heading: "Alata", sans-serif;
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    background: var(--project-bg);
    color: var(--project-white);
    font-family: var(--project-font);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .lgc-project-page *,
  .lgc-project-page *::before,
  .lgc-project-page *::after { box-sizing: border-box; }

  .lgc-project-page img { display: block; max-width: 100%; }

  .lgc-project-page [data-project-reveal] {
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 520ms cubic-bezier(.2,.8,.2,1), transform 520ms cubic-bezier(.2,.8,.2,1);
  }

  .lgc-project-page [data-project-reveal].is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  .lgc-project-banner {
    position: relative;
    width: 100%;
    overflow: hidden;
    margin-bottom: clamp(24px, 4vw, 48px);
  }
  .lgc-project-banner img {
    width: 100%;
    height: auto;
    object-fit: cover;
    object-position: center;
    transform: scale(1.025);
    opacity: 0;
    animation: lgcBannerSettle 680ms cubic-bezier(.2,.8,.2,1) forwards;
  }

  @keyframes lgcBannerSettle {
    to { opacity: 1; transform: scale(1); }
  }

  .lgc-project-intro {
    width: 100%;
    padding: clamp(18px, 3vw, 32px) clamp(20px, 5vw, 64px);
    margin-bottom: clamp(24px, 4vw, 44px);
  }
  .lgc-project-intro p {
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    font-size: clamp(11px, 2.3vw, 20px);
    font-weight: 400;
    line-height: 1.42;
    letter-spacing: -.01em;
    color: var(--project-white);
    overflow-wrap: break-word;
  }

  .lgc-project-featured {
    width: 100%;
    padding: 0 clamp(16px, 3vw, 32px) clamp(32px, 5vw, 56px);
    margin-bottom: clamp(12px, 2vw, 24px);
    text-align: center;
  }

  .lgc-project-featured h2 {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    max-width: 100%;
    margin: 0 0 24px;
    font-family: var(--project-heading);
    font-size: clamp(34px, 6.2vw, 56px);
    font-weight: 400;
    line-height: 1.12;
    letter-spacing: -.025em;
    color: var(--project-white);
  }

  .lgc-project-newest { display: inline-block; position: relative; padding-right: 48px; white-space: nowrap; }
  .lgc-project-year {
    position: relative; top: .25em; margin-left: 4px;
    font-family: var(--project-font); font-size: clamp(9px,1.6vw,14px);
    font-weight: 400; letter-spacing: 0; color: var(--project-muted); vertical-align: baseline;
  }
  .lgc-project-modernline { display: inline-block; position: relative; margin-top: 2px; padding-left: 36px; white-space: nowrap; }
  .lgc-project-modern {
    position: relative; top: -.15em; margin-right: 10px;
    font-family: var(--project-font); font-size: clamp(9px,1.6vw,14px);
    font-weight: 400; letter-spacing: 0; color: var(--project-muted); vertical-align: baseline;
  }
  .lgc-project-subcopy {
    width: 100%; max-width: 250px; margin: 0 auto;
    font-family: var(--project-font); font-size: clamp(9px,1.75vw,14.5px);
    font-weight: 500; line-height: 1.5; letter-spacing: 0;
    color: var(--project-white); overflow-wrap: break-word;
  }

  .lgc-project-showcase {
    position: relative;
    width: 100%;
    margin-bottom: 0;
  }
  .lgc-project-showcase::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    z-index: 3;
    width: min(88%, 1080px);
    height: 1px;
    transform: translateX(-50%);
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(196,154,112,.28) 18%,
      rgba(252,252,252,.34) 50%,
      rgba(196,154,112,.28) 82%,
      transparent 100%
    );
    box-shadow: 0 0 10px rgba(196,154,112,.12);
    pointer-events: none;
  }
  .lgc-project-showcase::after {
    content: "";
    position: absolute;
    top: -2px;
    left: 50%;
    z-index: 3;
    width: clamp(34px, 8vw, 76px);
    height: 5px;
    transform: translateX(-50%);
    background: radial-gradient(ellipse, rgba(196,154,112,.24), transparent 72%);
    pointer-events: none;
  }
  .projectEmc {
    position: relative; display: block; width: 100%; aspect-ratio: 800 / 354;
    min-height: 195px; overflow: hidden; text-decoration: none;
    color: var(--project-white); background: #1f1a16;
  }
  .projectEmc__bg {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; object-position: center 48%; transform: scale(1.01);
    transition: transform 420ms cubic-bezier(.2,.8,.2,1);
  }
  .projectEmc:hover .projectEmc__bg,
  .projectEmc:focus-visible .projectEmc__bg { transform: scale(1.035); }
  .projectEmc__overlay {
    position: absolute; inset: 0;
    background: radial-gradient(circle at 50% 48%, rgba(15,13,11,.44) 0%, rgba(15,13,11,.62) 100%);
    pointer-events: none;
  }
  .projectEmc__center {
    position: relative; z-index: 2; height: calc(100% - clamp(38px,10vw,62px));
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: 12px 16px 0; gap: clamp(8px,2.2vw,14px);
  }
  .projectEmc__badge {
    position: relative; width: clamp(56px,13.5vw,96px); height: clamp(56px,13.5vw,96px);
    border-radius: 50%; background: radial-gradient(circle at 30% 22%, #fff 0%, #f3eee8 100%);
    border: 1.5px solid rgba(252,252,252,.92); display: flex; align-items: center;
    justify-content: center; overflow: hidden; flex-shrink: 0;
    box-shadow: 0 2px 4px rgba(20,19,19,.55), 5px 10px 18px -2px rgba(46,30,16,.52),
      0 18px 32px -6px rgba(20,19,19,.75), -3px -2px 12px rgba(224,48,48,.12),
      4px 5px 16px rgba(235,168,30,.22), inset 0 2px 3px rgba(252,252,252,.96),
      inset 0 -3px 6px rgba(163,163,163,.34);
    transition: transform 280ms cubic-bezier(.2,.8,.2,1), box-shadow 280ms cubic-bezier(.2,.8,.2,1);
  }
  .projectEmc__badge img { width: 84%; height: 84%; object-fit: contain; }
  .projectEmc:hover .projectEmc__badge,
  .projectEmc:focus-visible .projectEmc__badge {
    transform: translateY(-2px) scale(1.025);
    box-shadow: 0 4px 6px rgba(20,19,19,.55), 7px 14px 24px -2px rgba(46,30,16,.52),
      0 24px 40px -6px rgba(20,19,19,.75), -4px -3px 14px rgba(224,48,48,.12),
      5px 7px 20px rgba(235,168,30,.22), inset 0 2px 4px rgba(252,252,252,.96),
      inset 0 -3px 7px rgba(163,163,163,.34);
  }
  .projectEmc:active .projectEmc__badge { transform: translateY(0) scale(.99); }
  .projectEmc__title {
    font-family: var(--project-font); font-size: clamp(15px,3.8vw,28px);
    font-weight: 700; line-height: 1.2; letter-spacing: -.015em;
    color: var(--project-white); text-shadow: 0 2px 10px rgba(20,19,19,.65);
    transition: transform 280ms cubic-bezier(.2,.8,.2,1);
  }
  .projectEmc:hover .projectEmc__title,
  .projectEmc:focus-visible .projectEmc__title { transform: translateY(-1px); }
  .projectEmc__footer {
    position: absolute; bottom: 0; left: 0; right: 0; z-index: 2;
    height: clamp(38px,10vw,62px); padding: 0 clamp(18px,4.5vw,38px);
    background: rgba(15,13,12,.68); backdrop-filter: blur(2px);
    display: flex; align-items: center; justify-content: space-between;
  }
  .projectEmc__category {
    font-family: var(--project-heading); font-size: clamp(12px,2.8vw,19px);
    font-weight: normal; letter-spacing: .02em; color: var(--project-white);
  }
  .projectEmc__arrow {
    width: clamp(14px,3.2vw,22px); height: clamp(14px,3.2vw,22px);
    color: var(--project-white); transition: transform 280ms cubic-bezier(.2,.8,.2,1);
  }
  .projectEmc:hover .projectEmc__arrow,
  .projectEmc:focus-visible .projectEmc__arrow { transform: translate(3px,-3px); }

  .lgc-project-story {
    width: 100%;
    padding: clamp(32px, 5vw, 60px) clamp(22px, 6vw, 76px);
    margin-bottom: clamp(24px, 4vw, 48px);
    background: #141313;
    border-top: 1px solid rgba(252,252,252,.12);
  }
  .lgc-project-story__inner {
    width: 100%;
    max-width: 1040px;
    margin: 0 auto;
  }
  .lgc-project-story__eyebrow {
    display: inline-block;
    margin: 0 0 14px;
    color: #c49a70;
    font-size: 10px;
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: .14em;
    text-transform: uppercase;
  }
  .lgc-project-story h3 {
    max-width: 760px;
    margin: 0 0 22px;
    color: var(--project-white);
    font-family: var(--project-heading);
    font-size: clamp(25px, 4.2vw, 42px);
    font-weight: 400;
    line-height: 1.16;
    letter-spacing: -.025em;
  }
  .lgc-project-story__body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    max-width: 900px;
  }
  .lgc-project-story__body p {
    margin: 0;
    color: rgba(252,252,252,.78);
    font-size: clamp(13px, 1.45vw, 15px);
    font-weight: 400;
    line-height: 1.85;
    letter-spacing: 0;
    overflow-wrap: break-word;
  }
  .lgc-project-story__body strong {
    color: var(--project-white);
    font-weight: 600;
  }
  @media (min-width: 760px) {
    .lgc-project-story__body { gap: 20px; }
  }

  .lgc-category-section {
    width: 100%;
    background: #050505;
    padding: clamp(8px, 2.2vw, 20px);
  }
  .lgc-category-flex {
    display: flex; flex-direction: row; align-items: stretch; justify-content: space-between;
    gap: clamp(6px, 1.6vw, 14px); width: 100%;
  }
  .lgc-category-card {
    position: relative; display: flex; align-items: flex-end; gap: 2px; flex: 1 1 0;
    min-width: 0; aspect-ratio: 16 / 9; min-height: 68px; overflow: hidden;
    text-decoration: none; color: var(--project-white); background: #1f1a16;
  }
  .lgc-category-card__bg {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    object-position: center; transform: scale(1.01);
    transition: transform 380ms cubic-bezier(.2,.8,.2,1);
  }
  .lgc-category-card:hover .lgc-category-card__bg,
  .lgc-category-card:focus-visible .lgc-category-card__bg { transform: scale(1.045); }
  .lgc-category-card__scrim {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(8,8,8,.78) 0%, rgba(8,8,8,.28) 55%, rgba(8,8,8,.14) 100%);
    pointer-events: none;
  }
  .lgc-category-card__content {
    position: relative; z-index: 2; width: 100%;
    padding: clamp(6px,1.4vw,14px) clamp(8px,1.8vw,16px);
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
  }
  .lgc-category-card__label {
    font-family: var(--project-font); font-size: clamp(10px,2.3vw,18px);
    font-weight: 500; line-height: 1.2; letter-spacing: -.01em;
    color: var(--project-white); white-space: nowrap; overflow: hidden;
    text-overflow: ellipsis; text-shadow: 0 1px 6px rgba(0,0,0,.65);
  }
  .lgc-category-card__arrow {
    width: clamp(11px,2vw,16px); height: clamp(11px,2vw,16px);
    flex-shrink: 0; color: var(--project-white);
    transition: transform 280ms cubic-bezier(.2,.8,.2,1);
  }
  .lgc-category-card:hover .lgc-category-card__arrow,
  .lgc-category-card:focus-visible .lgc-category-card__arrow { transform: translate(2px,2px); }

  @media (min-width: 600px) {
    .lgc-project-intro { padding: 28px; }
    .lgc-project-featured { padding-bottom: 40px; }
    .lgc-project-subcopy { max-width: 360px; }
  }
  @media (min-width: 1024px) {
    .lgc-project-intro { padding: 32px; }
    .lgc-project-featured { padding-bottom: 48px; }
    .lgc-project-subcopy { max-width: 440px; }
  }
  @media (max-width: 360px) {
    .lgc-project-intro { padding: 20px; }
    .lgc-project-featured { padding-right: 10px; padding-left: 10px; }
    .lgc-project-featured h2 { font-size: clamp(30px,8.5vw,34px); }
    .lgc-project-newest { padding-right: 32px; }
    .lgc-project-modernline { padding-left: 24px; }
    .lgc-project-modern { margin-right: 6px; }
    .lgc-project-subcopy { max-width: 240px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .lgc-project-page [data-project-reveal] { opacity: 1; transform: none; transition: none; }
    .lgc-project-banner img { animation: none; opacity: 1; transform: none; }
    .projectEmc__bg, .projectEmc__badge, .projectEmc__title, .projectEmc__arrow,
    .lgc-category-card__bg, .lgc-category-card__arrow { transition: none; }
  }
`;

function ArrowUpRight() {
  return (
    <svg className="projectEmc__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="6" y1="18" x2="18" y2="6" />
      <polyline points="8 6 18 6 18 16" />
    </svg>
  );
}

function ArrowDiagonal() {
  return (
    <svg className="lgc-category-card__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18" />
      <polyline points="18 8 18 18 8 18" />
    </svg>
  );
}

export default function Project() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(revealTargets);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      id="projects"
      aria-label="Legit Creations projects"
      className="lgc-project-page py-12 border-b border-[#545454]"
    >
      <style>{styles}</style>

      <div className="lgc-project-banner">
        <img
          src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/project-banner.jpeg"
          alt="Hand holding a stylus over a drawing tablet next to a laptop"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <section className="lgc-project-intro" data-project-reveal>
        <p>
          The design projects followed by King Marvis are developed across several design plans with an intelligent and custom-made approach from a developer.
        </p>
      </section>

      <section className="lgc-project-featured" data-project-reveal>
        <h2>
          <span className="lgc-project-newest">
            Our Newest<span className="lgc-project-year">(2024)</span>
          </span>
          <span className="lgc-project-modernline">
            <span className="lgc-project-modern">Modern</span>Project
          </span>
        </h2>
        <p className="lgc-project-subcopy">
          Sustainability is part of culture, creativity, technology. And entrepreneurship by King Marvis and cuts across all planning decisions, production and testing of a digital creation made with intelligence.
        </p>
      </section>

      <section className="lgc-project-showcase" aria-label="Featured Projects" data-project-reveal>
        <a
          href="https://65dcea70b89a9.site123.me/"
          className="projectEmc"
          aria-label="Eagles' Market Consults — Merchandise"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8183.jpeg"
            alt="Boutique shelves displaying curated handbags, wallets, and footwear"
            className="projectEmc__bg"
            loading="lazy"
            decoding="async"
          />
          <div className="projectEmc__overlay" />
          <div className="projectEmc__center">
            <div className="projectEmc__badge">
              <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8182.png" alt="Eagles' Market Consults logo" loading="lazy" decoding="async" />
            </div>
            <h3 className="projectEmc__title">Eagles’ Market Consults</h3>
          </div>
          <div className="projectEmc__footer">
            <span className="projectEmc__category">Merchandise</span>
            <ArrowUpRight />
          </div>
        </a>
      </section>

      <section className="lgc-category-section" aria-label="Interior Categories" data-project-reveal>
        <div className="lgc-category-flex">
          <a href="https://65dcea70b89a9.site123.me/retai/autos" className="lgc-category-card"
            aria-label="Automobiles" target="_blank" rel="noopener noreferrer">
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8187.jpeg"
              alt="Explore the automobiles catalog at Eagles Market Consults, including sedans and SUVs."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Automobiles</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href="https://65dcea70b89a9.site123.me/retai/home-products" className="lgc-category-card"
            aria-label="Home Products" target="_blank" rel="noopener noreferrer">
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8186.jpeg"
              alt="Discover furniture, decor, appliances, and accessories at Eagles Market Consults."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Home Products</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href="https://65dcea70b89a9.site123.me/our-services/real-estate-portfolio" className="lgc-category-card"
            aria-label="Real Estates" target="_blank" rel="noopener noreferrer">
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8188.jpeg"
              alt="Explore property listings from Eagles Market Consults."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Real Estates</span>
              <ArrowDiagonal />
            </div>
          </a>
        </div>
      </section>

      <section className="lgc-project-story" aria-labelledby="lgc-project-story-title" data-project-reveal>
        <div className="lgc-project-story__inner">
          <p className="lgc-project-story__eyebrow">Project overview · Eagles’ Market Consults</p>
          <h3 id="lgc-project-story-title">Transforming Multi-Sector Commerce in West Africa</h3>
          <div className="lgc-project-story__body">
            <p>
              Eagles’ Market Consults, led by legal practitioner and business consultant <strong>B. C. Okoro Esq.</strong>, needed a modern digital presence to bring customer communication together across three core business divisions: retail inventory spanning automobiles, luxury fashion and health products; real estate and property management; and corporate advisory.
            </p>
            <p>
              <strong>Legit Creations Ltd.</strong> designed and deployed a custom, performance-first web experience guided by our principle, <strong>“Performance is the Product.”</strong> Replacing the friction of traditional shopping-cart journeys with a lightweight, edge-cached architecture designed for metered mobile networks, the platform makes browsing faster and simpler through structured catalogues and direct vendor enquiry channels—helping shorten transaction cycles and strengthen brand credibility.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
