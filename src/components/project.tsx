"use client";

import { useEffect, useRef, useState } from "react";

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

  /* Shared Google Material 3 dark sheet tokens */
  .lgc-link-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgba(8, 9, 12, 0.72);
    backdrop-filter: blur(14px) saturate(0.85);
    -webkit-backdrop-filter: blur(14px) saturate(0.85);
    animation: lgcBackdropIn 200ms cubic-bezier(0.2, 0, 0, 1) both;
  }

  .lgc-link-dialog {
    position: relative;
    width: min(100%, 380px);
    max-height: calc(100dvh - 32px);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 28px;
    background: #1e1f23;
    color: #e3e5ea;
    box-shadow:
      0 24px 64px rgba(0, 0, 0, 0.65),
      0 0 0 1px rgba(255, 255, 255, 0.03) inset;
    animation: lgcDialogIn 300ms cubic-bezier(0.05, 0.7, 0.1, 1) both;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
  }

  .lgc-link-dialog::before,
  .lgc-category-confirm::before {
    content: "";
    position: absolute;
    top: 10px;
    left: 50%;
    width: 36px;
    height: 4px;
    border-radius: 999px;
    transform: translateX(-50%);
    background: rgba(255, 255, 255, 0.24);
    pointer-events: none;
  }

  .lgc-link-dialog__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 24px 20px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .lgc-link-dialog__brand {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .lgc-link-dialog__mark {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: 0 0 34px;
    border-radius: 10px;
    color: #c4c7cf;
    background: #2a2c32;
  }

  .lgc-link-dialog__brand-text {
    color: #c4c7cf;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0.11em;
    text-transform: uppercase;
  }

  .lgc-link-dialog__close {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: 0 0 34px;
    border: 0;
    border-radius: 50%;
    color: #c4c7cf;
    background: #2a2c32;
    cursor: pointer;
    transition: background 160ms ease, color 160ms ease;
  }

  .lgc-link-dialog__close:hover {
    color: #ffffff;
    background: #353840;
  }

  .lgc-link-dialog__body {
    padding: 22px 22px 24px;
  }

  .lgc-link-dialog__eyebrow {
    margin: 0 0 8px;
    color: #93b3c4;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .lgc-link-dialog h3 {
    margin: 0 0 10px;
    font-family: var(--project-font), sans-serif;
    font-size: 23px;
    font-weight: 500;
    line-height: 1.24;
    letter-spacing: -0.02em;
    color: #f3f4f7;
  }

  .lgc-link-dialog__description {
    margin: 0;
    color: #b8bcc6;
    font-size: 13.5px;
    font-weight: 400;
    line-height: 1.56;
  }

  .lgc-link-dialog__destination {
    display: flex;
    align-items: center;
    gap: 13px;
    margin-top: 20px;
    padding: 13px 14px;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 16px;
    background: #26282e;
  }

  .lgc-link-dialog__destination-icon {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    flex: 0 0 38px;
    border-radius: 11px;
    color: #a8c7fa;
    background: rgba(168, 199, 250, 0.12);
  }

  .lgc-link-dialog__destination-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .lgc-link-dialog__destination-label {
    color: #8e939e;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.11em;
    text-transform: uppercase;
  }

  .lgc-link-dialog__destination-url {
    overflow-wrap: anywhere;
    color: #eef0f5;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.38;
  }

  .lgc-link-dialog__actions {
    display: grid;
    gap: 10px;
    margin-top: 22px;
  }

  .lgc-link-dialog__continue,
  .lgc-link-dialog__cancel {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 48px;
    padding: 0 20px;
    border-radius: 999px;
    font-family: var(--project-font), sans-serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.005em;
    cursor: pointer;
    transition: background 160ms ease, transform 160ms ease, box-shadow 160ms ease;
  }

  .lgc-link-dialog__continue {
    border: 0;
    color: #062e6f;
    background: #a8c7fa;
    box-shadow: 0 2px 10px rgba(168, 199, 250, 0.18);
  }

  .lgc-link-dialog__continue:hover {
    background: #b8d2fb;
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(168, 199, 250, 0.28);
  }

  .lgc-link-dialog__continue:active {
    transform: translateY(0);
  }

  .lgc-link-dialog__cancel {
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #e3e5ea;
    background: transparent;
  }

  .lgc-link-dialog__cancel:hover {
    background: rgba(255, 255, 255, 0.06);
  }

  .lgc-link-dialog__footnote {
    margin: 16px 0 0;
    color: #8e939e;
    font-size: 11px;
    line-height: 1.48;
    text-align: center;
  }

  /* Inline category confirmation — M3 dark sheet */
  .lgc-category-confirm {
    position: relative;
    width: min(100%, 440px);
    margin: 18px auto 6px;
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 28px;
    background: #1e1f23;
    color: #e3e5ea;
    box-shadow:
      0 20px 52px rgba(0, 0, 0, 0.52),
      0 0 0 1px rgba(255, 255, 255, 0.03) inset;
    animation: lgcCategoryIn 280ms cubic-bezier(0.05, 0.7, 0.1, 1) both;
  }

  .lgc-category-confirm .lgc-link-dialog__top {
    padding: 22px 20px 14px;
  }

  .lgc-category-confirm .lgc-link-dialog__body {
    padding: 20px 20px 22px;
  }

  .lgc-category-confirm h3 {
    margin: 0 0 8px;
    font-family: var(--project-font), sans-serif;
    font-size: 21px;
    font-weight: 500;
    line-height: 1.24;
    letter-spacing: -0.02em;
    color: #f3f4f7;
  }

  .lgc-category-confirm__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 20px;
  }

  .lgc-category-confirm__actions .lgc-link-dialog__continue,
  .lgc-category-confirm__actions .lgc-link-dialog__cancel {
    height: 44px;
    padding: 0 16px;
    font-size: 13px;
  }

  @keyframes lgcBackdropIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes lgcDialogIn { from { opacity: 0; transform: translateY(14px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
  @keyframes lgcCategoryIn { from { opacity: 0; transform: translateY(-8px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }

  @media (max-width: 480px) {
    .lgc-category-confirm__actions { grid-template-columns: 1fr; }
  }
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
    .lgc-category-card__bg, .lgc-category-card__arrow,
    .lgc-link-dialog, .lgc-link-backdrop, .lgc-category-confirm,
    .lgc-link-dialog__continue, .lgc-link-dialog__cancel {
      animation: none !important;
      transition: none !important;
    }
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
          href={destinations.homepage.url}
          className="projectEmc"
          aria-label="Open Eagles' Market Consults homepage"
          onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.homepage); }}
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
          <a href={destinations.automobiles.url} className="lgc-category-card"
            aria-label="Automobiles" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.automobiles); }}>
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8187.jpeg"
              alt="Explore the automobiles catalog at Eagles Market Consults, including sedans and SUVs."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Automobiles</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href={destinations.home.url} className="lgc-category-card"
            aria-label="Home Products" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.home); }}>
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8186.jpeg"
              alt="Discover furniture, decor, appliances, and accessories at Eagles Market Consults."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Home Products</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href={destinations.realestate.url} className="lgc-category-card"
            aria-label="Real Estates" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.realestate); }}>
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
}"use client";

import { useEffect, useRef, useState } from "react";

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

  /* Shared Google Material 3 dark sheet tokens */
  .lgc-link-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgba(8, 9, 12, 0.72);
    backdrop-filter: blur(14px) saturate(0.85);
    -webkit-backdrop-filter: blur(14px) saturate(0.85);
    animation: lgcBackdropIn 200ms cubic-bezier(0.2, 0, 0, 1) both;
  }

  .lgc-link-dialog {
    position: relative;
    width: min(100%, 380px);
    max-height: calc(100dvh - 32px);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 28px;
    background: #1e1f23;
    color: #e3e5ea;
    box-shadow:
      0 24px 64px rgba(0, 0, 0, 0.65),
      0 0 0 1px rgba(255, 255, 255, 0.03) inset;
    animation: lgcDialogIn 300ms cubic-bezier(0.05, 0.7, 0.1, 1) both;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
  }

  .lgc-link-dialog::before,
  .lgc-category-confirm::before {
    content: "";
    position: absolute;
    top: 10px;
    left: 50%;
    width: 36px;
    height: 4px;
    border-radius: 999px;
    transform: translateX(-50%);
    background: rgba(255, 255, 255, 0.24);
    pointer-events: none;
  }

  .lgc-link-dialog__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 24px 20px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .lgc-link-dialog__brand {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .lgc-link-dialog__mark {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: 0 0 34px;
    border-radius: 10px;
    color: #c4c7cf;
    background: #2a2c32;
  }

  .lgc-link-dialog__brand-text {
    color: #c4c7cf;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0.11em;
    text-transform: uppercase;
  }

  .lgc-link-dialog__close {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: 0 0 34px;
    border: 0;
    border-radius: 50%;
    color: #c4c7cf;
    background: #2a2c32;
    cursor: pointer;
    transition: background 160ms ease, color 160ms ease;
  }

  .lgc-link-dialog__close:hover {
    color: #ffffff;
    background: #353840;
  }

  .lgc-link-dialog__body {
    padding: 22px 22px 24px;
  }

  .lgc-link-dialog__eyebrow {
    margin: 0 0 8px;
    color: #93b3c4;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .lgc-link-dialog h3 {
    margin: 0 0 10px;
    font-family: var(--project-font), sans-serif;
    font-size: 23px;
    font-weight: 500;
    line-height: 1.24;
    letter-spacing: -0.02em;
    color: #f3f4f7;
  }

  .lgc-link-dialog__description {
    margin: 0;
    color: #b8bcc6;
    font-size: 13.5px;
    font-weight: 400;
    line-height: 1.56;
  }

  .lgc-link-dialog__destination {
    display: flex;
    align-items: center;
    gap: 13px;
    margin-top: 20px;
    padding: 13px 14px;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 16px;
    background: #26282e;
  }

  .lgc-link-dialog__destination-icon {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    flex: 0 0 38px;
    border-radius: 11px;
    color: #a8c7fa;
    background: rgba(168, 199, 250, 0.12);
  }

  .lgc-link-dialog__destination-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .lgc-link-dialog__destination-label {
    color: #8e939e;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.11em;
    text-transform: uppercase;
  }

  .lgc-link-dialog__destination-url {
    overflow-wrap: anywhere;
    color: #eef0f5;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.38;
  }

  .lgc-link-dialog__actions {
    display: grid;
    gap: 10px;
    margin-top: 22px;
  }

  .lgc-link-dialog__continue,
  .lgc-link-dialog__cancel {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 48px;
    padding: 0 20px;
    border-radius: 999px;
    font-family: var(--project-font), sans-serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.005em;
    cursor: pointer;
    transition: background 160ms ease, transform 160ms ease, box-shadow 160ms ease;
  }

  .lgc-link-dialog__continue {
    border: 0;
    color: #062e6f;
    background: #a8c7fa;
    box-shadow: 0 2px 10px rgba(168, 199, 250, 0.18);
  }

  .lgc-link-dialog__continue:hover {
    background: #b8d2fb;
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(168, 199, 250, 0.28);
  }

  .lgc-link-dialog__continue:active {
    transform: translateY(0);
  }

  .lgc-link-dialog__cancel {
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #e3e5ea;
    background: transparent;
  }

  .lgc-link-dialog__cancel:hover {
    background: rgba(255, 255, 255, 0.06);
  }

  .lgc-link-dialog__footnote {
    margin: 16px 0 0;
    color: #8e939e;
    font-size: 11px;
    line-height: 1.48;
    text-align: center;
  }

  /* Inline category confirmation — M3 dark sheet */
  .lgc-category-confirm {
    position: relative;
    width: min(100%, 440px);
    margin: 18px auto 6px;
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 28px;
    background: #1e1f23;
    color: #e3e5ea;
    box-shadow:
      0 20px 52px rgba(0, 0, 0, 0.52),
      0 0 0 1px rgba(255, 255, 255, 0.03) inset;
    animation: lgcCategoryIn 280ms cubic-bezier(0.05, 0.7, 0.1, 1) both;
  }

  .lgc-category-confirm .lgc-link-dialog__top {
    padding: 22px 20px 14px;
  }

  .lgc-category-confirm .lgc-link-dialog__body {
    padding: 20px 20px 22px;
  }

  .lgc-category-confirm h3 {
    margin: 0 0 8px;
    font-family: var(--project-font), sans-serif;
    font-size: 21px;
    font-weight: 500;
    line-height: 1.24;
    letter-spacing: -0.02em;
    color: #f3f4f7;
  }

  .lgc-category-confirm__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 20px;
  }

  .lgc-category-confirm__actions .lgc-link-dialog__continue,
  .lgc-category-confirm__actions .lgc-link-dialog__cancel {
    height: 44px;
    padding: 0 16px;
    font-size: 13px;
  }

  @keyframes lgcBackdropIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes lgcDialogIn { from { opacity: 0; transform: translateY(14px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
  @keyframes lgcCategoryIn { from { opacity: 0; transform: translateY(-8px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }

  @media (max-width: 480px) {
    .lgc-category-confirm__actions { grid-template-columns: 1fr; }
  }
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
    .lgc-category-card__bg, .lgc-category-card__arrow,
    .lgc-link-dialog, .lgc-link-backdrop, .lgc-category-confirm,
    .lgc-link-dialog__continue, .lgc-link-dialog__cancel {
      animation: none !important;
      transition: none !important;
    }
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const [activeDestination, setActiveDestination] = useState<ExternalDestination | null>(null);

  useEffect(() => {
    if (activeDestination?.kind !== "homepage") return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.body.style.overflow = "hidden";
    dialogCloseRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDestination(null);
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

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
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
          href={destinations.homepage.url}
          className="projectEmc"
          aria-label="Open Eagles' Market Consults homepage"
          onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.homepage); }}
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
          <a href={destinations.automobiles.url} className="lgc-category-card"
            aria-label="Automobiles" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.automobiles); }}>
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8187.jpeg"
              alt="Explore the automobiles catalog at Eagles Market Consults, including sedans and SUVs."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Automobiles</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href={destinations.home.url} className="lgc-category-card"
            aria-label="Home Products" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.home); }}>
            <img src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/IMG_8186.jpeg"
              alt="Discover furniture, decor, appliances, and accessories at Eagles Market Consults."
              className="lgc-category-card__bg" loading="lazy" decoding="async" />
            <div className="lgc-category-card__scrim" />
            <div className="lgc-category-card__content">
              <span className="lgc-category-card__label">Home Products</span>
              <ArrowDiagonal />
            </div>
          </a>

          <a href={destinations.realestate.url} className="lgc-category-card"
            aria-label="Real Estates" onClick={(event) => { event.preventDefault(); setActiveDestination(destinations.realestate); }}>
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
            ref={dialogRef}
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
                ref={dialogCloseRef}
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