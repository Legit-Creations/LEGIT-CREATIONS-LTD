"use client";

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

const styles = `
.lgc-industries {
  --industry-canvas: #FDFBF7;
  --industry-surface: #F1EEE9;
  --industry-light: #F8F5EF;
  --industry-brown: #2A1006;
  --industry-soft: #514139;
  --industry-muted: #766A61;
  --industry-gold: #946C00;
  --industry-orange: #D98A41;
  --industry-line: #E7DED4;
  --industry-line-dark: #D8CABC;
  width: 100%; overflow: hidden; background: var(--industry-canvas);
  color: var(--industry-brown); font-family: var(--font-inter), Inter, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.lgc-industries *, .lgc-industries *::before, .lgc-industries *::after { box-sizing: border-box; }
.lgc-industries a { color: inherit; text-decoration: none; }
.lgc-industries button { font: inherit; cursor: pointer; }
.lgc-industries .industry-shell { width: min(100%, 1600px); margin-inline: auto; padding-inline: clamp(20px,4vw,64px); }
.lgc-industries .industry-grid { display: grid; grid-template-columns: 1.55fr .82fr .61fr .61fr; grid-template-rows: minmax(420px,auto) minmax(385px,auto) minmax(345px,auto); }
.lgc-industries .industry-panel { min-width: 0; min-height: 0; position: relative; overflow: hidden; border-bottom: 1px solid var(--industry-line); }
.lgc-industries .industry-track { display: contents; }
.lgc-industries .track-controls { display: none; }
.lgc-industries .industry-eyebrow { display: inline-flex; align-items: center; gap: 11px; color: var(--industry-gold); font-family: var(--font-alata), sans-serif; font-size: 12px; letter-spacing: .14em; line-height: 1.4; text-transform: uppercase; }
.lgc-industries .industry-eyebrow::before { content: ""; width: 22px; height: 1px; background: currentColor; }
.lgc-industries .industry-italic { font-family: Georgia, "Times New Roman", serif; font-weight: 500; font-style: italic; }
.lgc-industries .industry-accent { color: var(--industry-orange); }
.lgc-industries .intro-panel { grid-column: 1; grid-row: 1; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(28px,4.2vw,65px); background: radial-gradient(ellipse at 8% 10%,rgba(217,138,65,.055),transparent 50%),var(--industry-canvas); }
.lgc-industries .intro-top { max-width: 600px; }
.lgc-industries .intro-title { margin: 34px 0 22px; color: #000; font-family: var(--font-alata),sans-serif; font-size: var(--type-display); font-weight: 400; letter-spacing: -.06em; line-height: 1.04; }
.lgc-industries .intro-title .second-line { display: block; }
.lgc-industries .intro-description { max-width: 500px; margin: 0; color: var(--industry-soft); font-size: var(--type-body); line-height: 1.78; }
.lgc-industries .intro-bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-top: 46px; }
.lgc-industries .industry-link { width: fit-content; display: inline-flex; align-items: center; justify-content: space-between; gap: 28px; padding-bottom: 10px; border-bottom: 1px solid currentColor; color: var(--industry-brown); font-size: 14px; font-weight: 500; transition: gap .3s ease,color .3s ease; }
.lgc-industries .industry-link:hover { gap: 38px; color: var(--industry-gold); }
.lgc-industries .industry-link span:last-child { font-size: 19px; line-height: 1; }
.lgc-industries .page-index,.lgc-industries .industry-number { color: #9C7652; font-family: var(--font-alata),sans-serif; font-size: 13px; letter-spacing: .05em; }
.lgc-industries .industry-panel-card { display: flex; flex-direction: column; justify-content: space-between; padding: clamp(24px,2.7vw,44px); background: var(--industry-canvas); transition: background .35s ease; }
.lgc-industries .industry-featured { grid-column: 2; grid-row: 1; background: var(--industry-light); }
.lgc-industries .industry-two { grid-column: 2; grid-row: 2; }
.lgc-industries .industry-three { grid-column: 3; grid-row: 2; background: var(--industry-light); }
.lgc-industries .industry-four { grid-column: 4; grid-row: 2; }
.lgc-industries .industry-five { grid-column: 1; grid-row: 3; background: var(--industry-light); }
.lgc-industries .industry-six { grid-column: 2; grid-row: 3; }
.lgc-industries .industry-number { display: block; margin-bottom: clamp(20px,2.4vw,34px); }
.lgc-industries .industry-title { margin: 0 0 14px; color: #000; font-family: var(--font-alata),sans-serif; font-size: var(--type-card-title); font-weight: 400; letter-spacing: -.035em; line-height: 1.24; }
.lgc-industries .industry-description { max-width: 360px; margin: 0; color: var(--industry-soft); font-size: var(--type-body); line-height: 1.75; }
.lgc-industries .industry-capabilities { margin-top: 26px; padding-top: 16px; border-top: 1px solid var(--industry-line-dark); }
.lgc-industries .capability-label { display: block; margin-bottom: 12px; color: var(--industry-gold); font-size: 11px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.lgc-industries .capability-tags { display: flex; flex-wrap: wrap; gap: 8px 7px; }
.lgc-industries .capability-tag { display: inline-flex; align-items: center; padding: 7px 11px; border: 1px solid var(--industry-line-dark); border-radius: 3px; background: rgba(253,251,247,.65); color: var(--industry-soft); font-size: 12px; line-height: 1.35; }
.lgc-industries .industry-image { padding: 0; background: var(--industry-surface); }
.lgc-industries .industry-image img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .8s cubic-bezier(.2,.7,.2,1); }
.lgc-industries .industry-image:hover img { transform: scale(1.035); }
.lgc-industries .industry-image::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg,rgba(42,16,6,.02),transparent 40%,rgba(42,16,6,.10)); }
.lgc-industries .industry-image figcaption { position: absolute; z-index: 2; right: 20px; bottom: 20px; padding: 10px 14px; background: rgba(253,251,247,.92); color: var(--industry-brown); font-size: 11.5px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; backdrop-filter: blur(8px); }
.lgc-industries .hero-image { grid-column: 3 / 5; grid-row: 1; }
.lgc-industries .support-image { grid-column: 1; grid-row: 2; }
.lgc-industries .capabilities-panel { grid-column: 3 / 5; grid-row: 3; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(28px,3.5vw,50px); background: var(--industry-surface); }
.lgc-industries .capabilities-title { max-width: 430px; margin: 18px 0 14px; color: #000; font-family: var(--font-alata),sans-serif; font-size: var(--type-section); font-weight: 400; letter-spacing: -.045em; line-height: 1.2; }
.lgc-industries .capabilities-description { max-width: 470px; margin: 0; color: var(--industry-soft); font-size: var(--type-body); line-height: 1.75; }
.lgc-industries .capability-list { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 16px; margin: 28px 0; padding: 0; list-style: none; }
.lgc-industries .capability-list li { padding-top: 14px; border-top: 1px solid var(--industry-line-dark); color: var(--industry-brown); font-family: var(--font-alata),sans-serif; font-size: 14px; line-height: 1.45; }
.lgc-industries .capability-list li span { display: block; margin-bottom: 8px; color: var(--industry-gold); font-family: var(--font-inter),Inter,sans-serif; font-size: 12px; font-weight: 600; }
.lgc-industries .closing-section { padding-block: clamp(68px,9vw,118px); background: radial-gradient(ellipse at 12% 18%,rgba(217,138,65,.09),transparent 46%),#1B0C07; border-top: 1px solid #3B261D; border-bottom: 1px solid #3B261D; }
.lgc-industries .closing-section .industry-eyebrow { color: #D98A41; }
.lgc-industries .closing-section .industry-eyebrow::before { background: currentColor; }
.lgc-industries .closing-section .closing-title { color: #FDFBF7; }
.lgc-industries .closing-section .closing-description { color: #C9B9AC; }
.lgc-industries .closing-inner { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 32px; }
.lgc-industries .closing-title { max-width: 720px; margin: 20px 0 16px; color: #000; font-family: var(--font-alata),sans-serif; font-size: var(--type-display); font-weight: 400; letter-spacing: -.055em; line-height: 1.08; }
.lgc-industries .closing-description { max-width: 560px; margin: 0; color: var(--industry-soft); font-size: 16px; line-height: 1.78; }
.lgc-industries [data-industry-reveal] { opacity: 0; transform: translateY(15px); transition: opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1); }
.lgc-industries [data-industry-reveal].is-visible { opacity: 1; transform: translateY(0); }
.lgc-industries .reveal-delay-1 { transition-delay: .08s; }
.lgc-industries .reveal-delay-2 { transition-delay: .16s; }
.lgc-industries .reveal-delay-3 { transition-delay: .24s; }
@media (max-width: 1050px) {
  .lgc-industries .industry-grid { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto auto auto; }
  .lgc-industries .intro-panel { grid-column: 1 / -1; grid-row: 1; }
  .lgc-industries .track-controls { grid-column: 1 / -1; grid-row: 2; display: flex; align-items: center; justify-content: space-between; padding: 14px 24px; background: var(--industry-soft); border-bottom: 3px solid var(--industry-brown); }
  .lgc-industries .track-status { color: var(--industry-canvas); font-family: var(--font-alata),sans-serif; font-size: 12.5px; letter-spacing: .08em; text-transform: uppercase; }
  .lgc-industries .track-buttons { display: inline-flex; gap: 8px; }
  .lgc-industries .track-btn { width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--industry-line-dark); background: var(--industry-canvas); color: var(--industry-brown); font-size: 16px; transition: background .25s ease,color .25s ease; }
  .lgc-industries .track-btn:hover { background: var(--industry-brown); color: var(--industry-canvas); }
  .lgc-industries .industry-track { grid-column: 1 / -1; grid-row: 3; display: flex; flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scroll-behavior: smooth; -webkit-overflow-scrolling: touch; border-bottom: 1px solid var(--industry-line); scrollbar-width: thin; scrollbar-color: var(--industry-line-dark) var(--industry-light); }
  .lgc-industries .industry-track::-webkit-scrollbar { height: 5px; }
  .lgc-industries .industry-track::-webkit-scrollbar-thumb { background: var(--industry-line-dark); }
  .lgc-industries .industry-track .industry-panel { flex: 0 0 46%; min-width: 320px; scroll-snap-align: start; border-bottom: 0; }
  .lgc-industries .hero-image { grid-column: 1; grid-row: 4; min-height: 280px; }
  .lgc-industries .support-image { grid-column: 2; grid-row: 4; min-height: 280px; }
  .lgc-industries .capabilities-panel { grid-column: 1 / -1; grid-row: 5; }
}
@media (max-width: 680px) {
  .lgc-industries .industry-shell { padding-inline: 18px; }
  .lgc-industries .industry-grid { grid-template-columns: 1fr; }
  .lgc-industries .intro-panel { min-height: auto; padding: 32px 24px; }
  .lgc-industries .intro-title { margin-top: 26px; }
  .lgc-industries .intro-description { font-size: var(--type-body); }
  .lgc-industries .intro-bottom { margin-top: 38px; }
  .lgc-industries .track-controls { padding: 12px 20px; }
  .lgc-industries .industry-track .industry-panel { flex: 0 0 82vw; min-width: 270px; padding: 28px 22px; }
  .lgc-industries .industry-number { margin-bottom: 18px; font-size: 14px; }
  .lgc-industries .industry-title { font-size: var(--type-card-title); }
  .lgc-industries .industry-description { max-width: 100%; font-size: var(--type-body); line-height: 1.75; }
  .lgc-industries .industry-capabilities { margin-top: 22px; padding-top: 15px; }
  .lgc-industries .capability-tag { padding: 6px 10px; font-size: 11.5px; }
  .lgc-industries .hero-image,.lgc-industries .support-image { grid-column: 1; grid-row: auto; min-height: 240px; }
  .lgc-industries .capabilities-panel { grid-column: 1; grid-row: auto; min-height: auto; padding: 32px 24px; }
  .lgc-industries .capability-list { grid-template-columns: 1fr; gap: 14px; }
  .lgc-industries .closing-inner { grid-template-columns: 1fr; align-items: start; }
  .lgc-industries .closing-title { font-size: var(--type-display); }
}
@media (max-width: 380px) { .lgc-industries .industry-track .industry-panel { flex-basis: 86vw; padding: 24px 18px; } }
@media (prefers-reduced-motion: reduce) {
  .lgc-industries *, .lgc-industries *::before, .lgc-industries *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; }
  .lgc-industries [data-industry-reveal] { opacity: 1; transform: none; }
}
`;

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
    <section id="industries" className="lgc-industries" aria-label="Industries served by Legit Creations">
      <style>{styles}</style>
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
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85" alt="Contemporary retail product display" fetchPriority="high" />
            <figcaption>Commerce / Digital experiences</figcaption>
          </figure>
          <figure className="industry-panel industry-image support-image" data-industry-reveal>
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" alt="Contemporary architectural interior with natural materials" loading="lazy" />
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
