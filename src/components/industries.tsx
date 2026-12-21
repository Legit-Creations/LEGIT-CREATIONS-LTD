"use client";

import Image from "next/image";
import "./industries.module.css";

import { useEffect, useRef, useState } from "react";

const industries = [
  {
    number: "01",
    title: "Retail & E-commerce",
    description: "Helping retailers and commerce businesses establish stronger digital storefronts, manage product catalogues and improve online customer experiences.",
    capabilities: ["Online storefronts", "Product catalogues", "Commerce integration", "Customer experience"],
    featured: true,
  },
  {
    number: "02",
    title: "Financial Services",
    description: "Supporting financial businesses with digital experiences, connected systems and more efficient operational processes.",
    capabilities: ["Business websites", "Workflow integration", "Digital interfaces", "Process automation"],
  },
  {
    number: "03",
    title: "Logistics & Supply Chain",
    description: "Helping logistics and distribution businesses improve how information, operations and services connect.",
    capabilities: ["Operational systems", "Process automation", "System integration"],
  },
  {
    number: "04",
    title: "Healthcare & Wellness",
    description: "Developing digital experiences that make healthcare services and business operations more accessible and organized.",
    capabilities: ["Service platforms", "Digital experiences", "Workflow systems"],
  },
  {
    number: "05",
    title: "Real Estate & Property",
    description: "Helping property businesses present listings, attract enquiries and manage their digital customer journey.",
    capabilities: ["Property websites", "Listing catalogues", "Lead generation", "Enquiry integration"],
  },
  {
    number: "06",
    title: "Professional Services",
    description: "Enabling consultancies, agencies and service-based businesses to strengthen their digital presence and streamline client operations.",
    capabilities: ["Business websites", "Client portals", "Workflow automation", "Digital platforms"],
  },
];



export default function Industries() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const root = document.querySelector(".lgc-industries");
    if (!root) return;

    const revealElements = root.querySelectorAll<HTMLElement>("[data-industry-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -25px 0px" });

      revealElements.forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }
  }, []);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".industry-panel");
    if (!track || !firstCard) return;
    track.scrollBy({ left: direction * firstCard.getBoundingClientRect().width, behavior: "smooth" });
  };

  const updateActiveIndex = () => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".industry-panel");
    if (!track || !firstCard) return;
    const width = firstCard.getBoundingClientRect().width;
    if (width > 0) setActiveIndex(Math.min(industries.length, Math.max(1, Math.round(track.scrollLeft / width) + 1)));
  };

  return (
    <section id="industries" className="lgc-industries border-0 border-t border-[#E7DED4]" aria-label="Industries served by Legit Creations">
      
      <div className="industry-shell">
        <div className="industry-grid">
          <article className="industry-panel intro-panel" data-industry-reveal>
            <div className="intro-top">
              <span className="industry-eyebrow">Industries we serve</span>
              <h2 className="intro-title">
                Technology for
                <span className="second-line"><span className="industry-italic">real business</span> <span className="industry-accent">needs.</span></span>
              </h2>
              <p className="intro-description">
                Every industry has different operational demands, customer expectations and opportunities for growth.
                We apply digital engineering, commerce solutions and intelligent systems to help businesses address those needs.
              </p>
            </div>
            <div className="intro-bottom">
              <a href="#industry-coverage" className="industry-link"><span>Explore our industries</span><span aria-hidden="true">→</span></a>
              <span className="page-index">01 / 06</span>
            </div>
          </article>

          <div className="track-controls" aria-label="Industry slider controls">
            <span className="track-status">Sectors — <strong>{String(activeIndex).padStart(2, "0")}</strong> / 06</span>
            <div className="track-buttons">
              <button type="button" className="track-btn" onClick={() => scrollTrack(-1)} aria-label="Previous industry">←</button>
              <button type="button" className="track-btn" onClick={() => scrollTrack(1)} aria-label="Next industry">→</button>
            </div>
          </div>

          <div className="industry-track" id="industry-coverage" ref={trackRef} onScroll={updateActiveIndex} role="region" aria-label="Industries list">
            {industries.map((industry, index) => (
              <article
                className={`industry-panel industry-panel-card ${industry.featured ? "industry-featured" : `industry-${["","one","two","three","four","five","six"][index+1]}`}`}
                key={industry.number}
                data-industry-reveal
              >
                <div className="industry-top">
                  <span className="industry-number">{industry.number}</span>
                  <h3 className="industry-title">{industry.title}</h3>
                  <p className="industry-description">{industry.description}</p>
                  <div className="industry-capabilities">
                    <span className="capability-label">Relevant capabilities</span>
                    <div className="capability-tags">
                      {industry.capabilities.map((capability) => <span className="capability-tag" key={capability}>{capability}</span>)}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <figure className="industry-panel industry-image hero-image" data-industry-reveal>
            <Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85" alt="Contemporary retail product display" fill sizes="(max-width: 680px) 100vw, 50vw" priority />
            <figcaption>Commerce / Digital experiences</figcaption>
          </figure>
          <figure className="industry-panel industry-image support-image" data-industry-reveal>
            <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" alt="Contemporary architectural interior with natural materials" fill sizes="(max-width: 680px) 100vw, 50vw" />
            <figcaption>Business / Built environments</figcaption>
          </figure>

          <section id="capabilities" className="industry-panel capabilities-panel" data-industry-reveal>
            <div>
              <span className="industry-eyebrow">What we bring together</span>
              <h3 className="capabilities-title">From business challenges to <span className="industry-italic">digital impact.</span></h3>
              <p className="capabilities-description">
                We approach each industry through practical technology capabilities, connecting the right expertise to the needs and objectives of every business.
              </p>
            </div>
            <ul className="capability-list">
              <li><span>01 /</span>Digital Product Engineering</li>
              <li><span>02 /</span>Commerce Solutions</li>
              <li><span>03 /</span>Intelligent Systems &amp; Automation</li>
            </ul>
            <a href="/contact" className="industry-link"><span>Discuss your project</span><span aria-hidden="true">→</span></a>
          </section>
        </div>
      </div>

      <section className="closing-section">
        <div className="industry-shell closing-inner" data-industry-reveal>
          <div>
            <span className="industry-eyebrow">Let’s work together</span>
            <h3 className="closing-title">Your business deserves <span className="industry-italic">better technology.</span></h3>
            <p className="closing-description">
              Whether you’re modernizing an existing business or developing something new, let’s explore how the right digital solutions can support your next step.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
