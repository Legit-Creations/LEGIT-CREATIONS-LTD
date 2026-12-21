"use client";

import Image from "next/image";
import "./project.module.css";

import { useEffect, useRef, useState } from "react";

const revealTargets = "[data-project-reveal]";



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

function ExternalBoxIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function ActionArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="8 7 17 7 17 16" />
    </svg>
  );
}

type ExternalDestination = {
  title: string;
  eyebrow: string;
  description: string;
  url: string;
  destinationLabel: string;
  action: string;
  kind: "homepage" | "category";
};

const destinations: Record<string, ExternalDestination> = {
  homepage: {
    title: "Opening Eagles’ Market Consults",
    eyebrow: "Destination · Main platform",
    description: "You’re leaving the Legit Creations project showcase to visit the live Eagles’ Market Consults homepage. You can return to this portfolio at any time.",
    url: "https://65dcea70b89a9.site123.me/",
    destinationLabel: "65dcea70b89a9.site123.me · Main homepage",
    action: "Continue to Homepage",
    kind: "homepage",
  },
  automobiles: {
    title: "Opening EMC: Automobiles",
    eyebrow: "Destination · Category page",
    description: "You’re heading to the Automobiles division on Eagles’ Market Consults to explore its vehicle listings and catalogue.",
    url: "https://65dcea70b89a9.site123.me/retai/autos",
    destinationLabel: "65dcea70b89a9.site123.me/retai/autos · Automobiles",
    action: "Continue to Automobiles",
    kind: "category",
  },
  home: {
    title: "Opening EMC: Home Products",
    eyebrow: "Destination · Category page",
    description: "You’re heading to the Home Products division on Eagles’ Market Consults to explore its home, furniture and lifestyle catalogue.",
    url: "https://65dcea70b89a9.site123.me/retai/home-products",
    destinationLabel: "65dcea70b89a9.site123.me/retai/home-products · Home Products",
    action: "Continue to Home Products",
    kind: "category",
  },
  realestate: {
    title: "Opening EMC: Real Estates",
    eyebrow: "Destination · Category page",
    description: "You’re heading to the Real Estates division on Eagles’ Market Consults to view property listings and real-estate services.",
    url: "https://65dcea70b89a9.site123.me/our-services/real-estate-portfolio",
    destinationLabel: "65dcea70b89a9.site123.me/our-services/real-estate-portfolio · Real Estates",
    action: "Continue to Real Estates",
    kind: "category",
  },
};

export default function Project() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeDestination, setActiveDestination] = useState<ExternalDestination | null>(null);

  useEffect(() => {
    if (!activeDestination) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveDestination(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeDestination]);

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
      

      <div className="lgc-project-banner">
        <Image
          src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/project-banner.jpeg"
          alt="Hand holding a stylus over a drawing tablet next to a laptop"
          width={1920}
          height={720}
          sizes="100vw"
          priority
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
          href={destinations.homepage.url}
          className="projectEmc"
          aria-label="Open Eagles' Market Consults homepage"
          onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.homepage); }}
        >
          <Image
            src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8183.jpeg"
            alt="Boutique shelves displaying curated handbags, wallets, and footwear"
            className="projectEmc__bg"
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
          />
          <div className="projectEmc__overlay" />
          <div className="projectEmc__center">
            <div className="projectEmc__badge">
              <Image src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8182.png" alt="Eagles' Market Consults logo" width={96} height={96} sizes="96px" />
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
          <a href={destinations.automobiles.url} className="lgc-category-card"
            aria-label="Automobiles" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.automobiles); }}>
            <Image src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8187.jpeg"
              alt="Explore the automobiles catalog at Eagles Market Consults, including sedans and SUVs."
              className="lgc-category-card__bg" fill sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Automobiles</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href={destinations.home.url} className="lgc-category-card"
            aria-label="Home Products" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.home); }}>
            <Image src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8186.jpeg"
              alt="Discover furniture, decor, appliances, and accessories at Eagles Market Consults."
              className="lgc-category-card__bg" fill sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Home Products</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href={destinations.realestate.url} className="lgc-category-card"
            aria-label="Real Estates" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.realestate); }}>
            <Image src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8188.jpeg"
              alt="Explore property listings from Eagles Market Consults."
              className="lgc-category-card__bg" fill sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Real Estates</span>
              <ArrowDiagonal />
            </div>
          </a>
        </div>

        {activeDestination?.kind === "category" && (
          <div
            className="lgc-category-confirm"
            role="dialog"
            aria-modal="false"
            aria-labelledby="lgc-category-confirm-title"
            aria-describedby="lgc-category-confirm-description"
          >
            <div className="lgc-link-dialog__top">
              <div className="lgc-link-dialog__brand">
                <span className="lgc-link-dialog__mark">
                  <ExternalBoxIcon />
                </span>
                <span className="lgc-link-dialog__brand-text">
                  Legit Creations · External<br />Link
                </span>
              </div>
              <button
                type="button"
                className="lgc-link-dialog__close"
                onClick={() => setActiveDestination(null)}
                aria-label="Close destination confirmation"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="lgc-link-dialog__body">
              <p className="lgc-link-dialog__eyebrow">{activeDestination.eyebrow}</p>
              <h3 id="lgc-category-confirm-title">{activeDestination.title}</h3>
              <p className="lgc-link-dialog__description" id="lgc-category-confirm-description">
                {activeDestination.description}
              </p>

              <div className="lgc-link-dialog__destination">
                <span className="lgc-link-dialog__destination-icon">
                  <GlobeIcon />
                </span>
                <span className="lgc-link-dialog__destination-copy">
                  <span className="lgc-link-dialog__destination-label">You are going to</span>
                  <span className="lgc-link-dialog__destination-url">
                    {activeDestination.destinationLabel}
                  </span>
                </span>
              </div>

              <div className="lgc-category-confirm__actions">
                <button
                  type="button"
                  className="lgc-link-dialog__continue"
                  onClick={() => window.open(activeDestination.url, "_blank", "noopener,noreferrer")}
                >
                  <span>{activeDestination.action}</span>
                  <ActionArrowIcon />
                </button>
                <button
                  type="button"
                  className="lgc-link-dialog__cancel"
                  onClick={() => setActiveDestination(null)}
                >
                  Stay on Portfolio
                </button>
              </div>

              <p className="lgc-link-dialog__footnote">
                You’ll open this EMC division in a new tab. This project page will remain open.
              </p>
            </div>
          </div>
        )}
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

      {activeDestination?.kind === "homepage" && (
        <div
          className="lgc-link-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveDestination(null);
          }}
        >
          <div
            className="lgc-link-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lgc-link-dialog-title"
            aria-describedby="lgc-link-dialog-description"
          >
            <div className="lgc-link-dialog__top">
              <div className="lgc-link-dialog__brand">
                <span className="lgc-link-dialog__mark">
                  <ExternalBoxIcon />
                </span>
                <span className="lgc-link-dialog__brand-text">
                  Legit Creations · External<br />Link
                </span>
              </div>
              <button
                type="button"
                className="lgc-link-dialog__close"
                onClick={() => setActiveDestination(null)}
                aria-label="Close dialog"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="lgc-link-dialog__body">
              <p className="lgc-link-dialog__eyebrow">{activeDestination.eyebrow}</p>
              <h3 id="lgc-link-dialog-title">{activeDestination.title}</h3>
              <p className="lgc-link-dialog__description" id="lgc-link-dialog-description">
                {activeDestination.description}
              </p>

              <div className="lgc-link-dialog__destination">
                <span className="lgc-link-dialog__destination-icon">
                  <GlobeIcon />
                </span>
                <span className="lgc-link-dialog__destination-copy">
                  <span className="lgc-link-dialog__destination-label">You are going to</span>
                  <span className="lgc-link-dialog__destination-url">
                    {activeDestination.destinationLabel}
                  </span>
                </span>
              </div>

              <div className="lgc-link-dialog__actions">
                <button
                  type="button"
                  className="lgc-link-dialog__continue"
                  onClick={() => window.open(activeDestination.url, "_blank", "noopener,noreferrer")}
                >
                  <span>{activeDestination.action}</span>
                  <ActionArrowIcon />
                </button>
                <button
                  type="button"
                  className="lgc-link-dialog__cancel"
                  onClick={() => setActiveDestination(null)}
                >
                  Go Back to Project
                </button>
              </div>

              <p className="lgc-link-dialog__footnote">
                You’ll open the EMC website in a new tab. This project<br />page will remain open.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}