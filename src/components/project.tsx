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

  /* External-link interstitials */
  .lgc-link-backdrop {
    position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center;
    padding: 22px; background: rgba(5,5,6,.76); backdrop-filter: blur(13px);
    -webkit-backdrop-filter: blur(13px); animation: lgcBackdropIn 220ms ease both;
  }
  .lgc-link-dialog {
    position: relative; width: min(100%, 460px); overflow: hidden;
    border: 1px solid rgba(255,255,255,.15); border-radius: 22px;
    background: linear-gradient(145deg, #292725 0%, #1b1a19 58%, #171615 100%);
    color: #fcfcfc; box-shadow: 0 28px 90px rgba(0,0,0,.62), 0 0 0 1px rgba(196,154,112,.08);
    animation: lgcDialogIn 360ms cubic-bezier(.18,.82,.22,1) both;
  }
  .lgc-link-dialog::before {
    content: ""; position: absolute; inset: 0 0 auto; height: 2px;
    background: linear-gradient(90deg, transparent, #c99a5b 22%, #f0d09a 50%, #c99a5b 78%, transparent);
  }
  .lgc-link-dialog__top {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 23px 25px 18px; border-bottom: 1px solid rgba(255,255,255,.09);
  }
  .lgc-link-dialog__brand {
    display: flex; align-items: center; gap: 10px; color: #d8b27d;
    font-size: 10px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase;
  }
  .lgc-link-dialog__mark {
    display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px;
    border: 1px solid rgba(216,178,125,.3); background: rgba(216,178,125,.1);
  }
  .lgc-link-dialog__close {
    display: grid; place-items: center; width: 34px; height: 34px; border: 1px solid rgba(255,255,255,.12);
    border-radius: 50%; color: rgba(255,255,255,.72); background: rgba(255,255,255,.045);
    cursor: pointer; transition: background 180ms ease, color 180ms ease, transform 180ms ease;
  }
  .lgc-link-dialog__close:hover { color: #fff; background: rgba(255,255,255,.12); transform: rotate(90deg); }
  .lgc-link-dialog__body { padding: 25px 26px 26px; }
  .lgc-link-dialog__eyebrow {
    margin: 0 0 10px; color: #c9a779; font-size: 9px; font-weight: 700;
    letter-spacing: .16em; text-transform: uppercase;
  }
  .lgc-link-dialog h3 {
    margin: 0 0 10px; font-family: var(--project-heading); font-size: clamp(25px,5vw,32px);
    font-weight: 400; line-height: 1.12; letter-spacing: -.025em; color: #fff;
  }
  .lgc-link-dialog__description {
    margin: 0; max-width: 370px; color: rgba(255,255,255,.72);
    font-size: 13px; line-height: 1.65;
  }
  .lgc-link-dialog__destination {
    display: flex; align-items: center; gap: 12px; margin-top: 21px; padding: 13px 14px;
    border: 1px solid rgba(216,178,125,.2); border-radius: 12px;
    background: linear-gradient(110deg, rgba(216,178,125,.11), rgba(255,255,255,.035));
  }
  .lgc-link-dialog__destination-icon {
    display: grid; place-items: center; flex: 0 0 36px; height: 36px; border-radius: 10px;
    color: #e4bd82; background: rgba(216,178,125,.13);
  }
  .lgc-link-dialog__destination-copy { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
  .lgc-link-dialog__destination-label {
    color: rgba(255,255,255,.48); font-size: 9px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase;
  }
  .lgc-link-dialog__destination-url {
    overflow-wrap: anywhere; color: #f4dfc0; font-size: 12px; font-weight: 600;
  }
  .lgc-link-dialog__actions { display: grid; gap: 9px; margin-top: 22px; }
  .lgc-link-dialog__continue, .lgc-link-dialog__cancel {
    display: flex; justify-content: center; align-items: center; gap: 9px; width: 100%;
    min-height: 47px; border-radius: 10px; font: 600 13px var(--project-font); cursor: pointer;
    transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease;
  }
  .lgc-link-dialog__continue {
    border: 1px solid #e5bd7e; color: #20170d;
    background: linear-gradient(105deg, #d3a45f, #f0ce94 52%, #d7aa68);
    box-shadow: 0 7px 22px rgba(190,139,67,.2);
  }
  .lgc-link-dialog__continue:hover { transform: translateY(-2px); box-shadow: 0 11px 27px rgba(190,139,67,.3); }
  .lgc-link-dialog__cancel {
    border: 1px solid rgba(255,255,255,.16); color: rgba(255,255,255,.88); background: rgba(255,255,255,.035);
  }
  .lgc-link-dialog__cancel:hover { background: rgba(255,255,255,.09); }
  .lgc-link-dialog__footnote {
    margin: 15px 0 0; color: rgba(255,255,255,.38); font-size: 10px; line-height: 1.5; text-align: center;
  }
  .lgc-category-confirm {
    width: min(100% - 12px, 540px); margin: 18px auto 4px; position: relative;
    border: 1px solid rgba(255,255,255,.15); border-radius: 18px; overflow: hidden;
    background: linear-gradient(145deg, #292725, #1a1918 72%);
    box-shadow: 0 18px 48px rgba(0,0,0,.38), 0 0 28px rgba(196,154,112,.07);
    animation: lgcCategoryIn 300ms cubic-bezier(.18,.82,.22,1) both;
  }
  .lgc-category-confirm::before {
    content: ""; position: absolute; inset: 0 0 auto; height: 2px;
    background: linear-gradient(90deg, transparent, #c99a5b 25%, #f0d09a 50%, #c99a5b 75%, transparent);
  }
  .lgc-category-confirm__inner { padding: 20px 21px 19px; }
  .lgc-category-confirm__top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .lgc-category-confirm__tag {
    color: #d8b27d; font-size: 9px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase;
  }
  .lgc-category-confirm__close {
    border: 0; padding: 5px 8px; color: rgba(255,255,255,.55); background: transparent;
    font: 500 11px var(--project-font); cursor: pointer;
  }
  .lgc-category-confirm h3 {
    margin: 9px 0 7px; color: #fff; font: 400 clamp(21px,4vw,27px)/1.16 var(--project-heading);
  }
  .lgc-category-confirm__description { margin: 0; color: rgba(255,255,255,.7); font-size: 12px; line-height: 1.6; }
   .lgc-category-confirm__destination-label {
    display: block; margin-top: 15px; margin-bottom: 5px; color: rgba(255,255,255,.48);
    font-size: 9px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase;
  }
  .lgc-category-confirm__url {
    display: block; color: #f0d09a; font-size: 11px; font-weight: 600; overflow-wrap: anywhere;
  }
  .lgc-category-confirm__actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 19px; }
   .lgc-category-confirm__actions button {
    min-height: 46px; border-radius: 9px; padding: 10px 13px; font: 600 12px var(--project-font); cursor: pointer;
    transition: transform 180ms ease, background 180ms ease;
  }
  .lgc-category-confirm__go {
    border: 1px solid #e5bd7e; color: #20170d;
    background: linear-gradient(105deg, #d3a45f, #f0ce94 52%, #d7aa68);
  }
  .lgc-category-confirm__back {
    border: 1px solid rgba(255,255,255,.16); color: #fff; background: rgba(255,255,255,.04);
  }
  .lgc-category-confirm__actions button:hover { transform: translateY(-1px); }
  @media (max-width: 480px) {
    .lgc-category-confirm { width: 100%; margin-top: 14px; }
    .lgc-category-confirm__inner { padding: 18px 17px; }
    .lgc-category-confirm__actions { grid-template-columns: 1fr; }
  }
  @keyframes lgcBackdropIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes lgcDialogIn { from { opacity: 0; transform: translateY(16px) scale(.965); } to { opacity: 1; transform: translateY(0) scale(1); } }
  @keyframes lgcCategoryIn { from { opacity: 0; transform: translateY(-9px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }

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
    .lgc-link-dialog, .lgc-link-backdrop, .lgc-category-confirm { animation: none; transition: none; }
  }

    /* External-link interstitial — native-sheet inspired visual refresh */
    .lgc-link-backdrop {
      padding: 18px;
      background: rgba(5, 5, 7, .78);
      backdrop-filter: blur(18px) saturate(.78);
      -webkit-backdrop-filter: blur(18px) saturate(.78);
    }
    .lgc-link-dialog {
      width: min(100%, 600px);
      max-height: calc(100dvh - 36px);
      overflow-y: auto;
      overscroll-behavior: contain;
      border: 1px solid rgba(190,190,205,.28);
      border-radius: 34px;
      background: linear-gradient(155deg, rgba(37,37,42,.985), rgba(25,25,30,.99) 62%, rgba(22,22,27,.995));
      box-shadow: 0 32px 100px rgba(0,0,0,.68), inset 0 1px 0 rgba(255,255,255,.07);
      animation: lgcDialogIn 420ms cubic-bezier(.2,.78,.2,1) both;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,.2) transparent;
    }
    .lgc-link-dialog::before {
      content: "";
      position: absolute;
      z-index: 2;
      top: 13px;
      left: 50%;
      width: 58px;
      height: 6px;
      border-radius: 99px;
      transform: translateX(-50%);
      background: rgba(180,180,190,.42);
      box-shadow: none;
    }
    .lgc-link-dialog__top {
      align-items: center;
      min-height: 112px;
      padding: 42px 30px 24px;
      border-bottom: 1px solid rgba(255,255,255,.12);
    }
    .lgc-link-dialog__brand {
      gap: 16px;
      color: rgba(237,237,243,.78);
      font-size: clamp(11px, 2.3vw, 16px);
      line-height: 1.55;
      letter-spacing: .14em;
    }
    .lgc-link-dialog__mark {
      width: 48px;
      height: 48px;
      flex: 0 0 48px;
      border: 0;
      border-radius: 13px;
      color: #e4e8f2;
      background: rgba(255,255,255,.09);
      font-size: 23px;
    }
    .lgc-link-dialog__close {
      width: 52px;
      height: 52px;
      flex: 0 0 52px;
      border: 0;
      color: rgba(245,245,250,.76);
      background: rgba(255,255,255,.085);
      font-size: 25px;
    }
    .lgc-link-dialog__body {
      padding: clamp(28px, 6vw, 48px);
    }
    .lgc-link-dialog__eyebrow {
      margin-bottom: 20px;
      color: #a9c9d0;
      font-size: clamp(10px, 1.8vw, 13px);
      letter-spacing: .16em;
    }
    .lgc-link-dialog h3 {
      max-width: 520px;
      margin-bottom: 17px;
      font-family: var(--project-font), Arial, sans-serif;
      font-size: clamp(29px, 6.2vw, 43px);
      font-weight: 500;
      line-height: 1.17;
      letter-spacing: -.035em;
    }
    .lgc-link-dialog__description {
      max-width: 510px;
      color: rgba(245,245,249,.88);
      font-size: clamp(15px, 3.2vw, 23px);
      line-height: 1.62;
    }
    .lgc-link-dialog__destination {
      gap: 18px;
      margin-top: 32px;
      padding: 22px 24px;
      min-height: 112px;
      border: 1px solid rgba(220,220,232,.22);
      border-radius: 23px;
      background: linear-gradient(135deg, rgba(255,255,255,.075), rgba(255,255,255,.035));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.035);
    }
    .lgc-link-dialog__destination-icon {
      width: 62px;
      height: 62px;
      flex: 0 0 62px;
      border-radius: 17px;
      color: #9dc0ff;
      background: rgba(142,174,230,.14);
      font-size: 28px;
    }
    .lgc-link-dialog__destination-copy { gap: 7px; }
    .lgc-link-dialog__destination-label {
      color: rgba(230,230,239,.58);
      font-size: 11px;
      letter-spacing: .15em;
    }
    .lgc-link-dialog__destination-url {
      color: #f0f1f7;
      font-size: clamp(14px, 2.8vw, 20px);
      font-weight: 500;
      line-height: 1.4;
    }
    .lgc-link-dialog__actions {
      gap: 14px;
      margin-top: 34px;
    }
    .lgc-link-dialog__continue, .lgc-link-dialog__cancel {
      min-height: 68px;
      border-radius: 999px;
      font-size: clamp(14px, 2.6vw, 19px);
      font-weight: 600;
    }
    .lgc-link-dialog__continue {
      border: 1px solid rgba(190,215,255,.72);
      color: #101b31;
      background: linear-gradient(110deg, #82aefb, #a8c7ff 52%, #82aefb);
      box-shadow: 0 8px 28px rgba(105,151,235,.22);
    }
    .lgc-link-dialog__continue:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 34px rgba(105,151,235,.32);
    }
    .lgc-link-dialog__cancel {
      min-height: 64px;
      border: 1px solid rgba(220,220,232,.28);
      color: rgba(250,250,253,.94);
      background: rgba(255,255,255,.015);
    }
    .lgc-link-dialog__cancel:hover { background: rgba(255,255,255,.075); }
    .lgc-link-dialog__footnote {
      margin-top: 25px;
      color: rgba(230,230,239,.54);
      font-size: clamp(11px, 2vw, 14px);
      line-height: 1.55;
    }
  
    /* Category confirmation keeps its below-card placement, using the same sheet language. */
    .lgc-category-confirm {
      width: min(100%, 600px);
      margin: 20px auto 4px;
      border: 1px solid rgba(190,190,205,.24);
      border-radius: 26px;
      background: linear-gradient(155deg, #29292e, #1a1a1f 72%);
      box-shadow: 0 20px 58px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.05);
    }
    .lgc-category-confirm::before {
      height: 5px;
      width: 58px;
      left: 50%;
      right: auto;
      transform: translateX(-50%);
      top: 13px;
      border-radius: 99px;
      background: rgba(180,180,190,.38);
    }
    .lgc-category-confirm__inner { padding: 34px clamp(20px,4.5vw,34px) 28px; }
    .lgc-category-confirm__top { margin-bottom: 22px; }
    .lgc-category-confirm__tag {
      color: #a9c9d0;
      font-size: 10px;
      letter-spacing: .15em;
    }
    .lgc-category-confirm__close {
      padding: 8px 12px;
      border: 1px solid rgba(255,255,255,.16);
      border-radius: 999px;
      color: rgba(255,255,255,.76);
      background: rgba(255,255,255,.055);
    }
    .lgc-category-confirm h3 {
      margin-bottom: 12px;
      font-family: var(--project-font), Arial, sans-serif;
      font-size: clamp(25px,4.5vw,34px);
      font-weight: 500;
      letter-spacing: -.03em;
    }
    .lgc-category-confirm__description {
      color: rgba(245,245,249,.82);
      font-size: clamp(13px,2.4vw,16px);
      line-height: 1.65;
    }
    .lgc-category-confirm__destination-label {
      margin-top: 22px;
      color: rgba(230,230,239,.52);
      letter-spacing: .14em;
    }
    .lgc-category-confirm__url {
      color: #dce7ff;
      font-size: clamp(12px,2.3vw,15px);
      font-weight: 600;
    }
    .lgc-category-confirm__actions { gap: 11px; margin-top: 24px; }
    .lgc-category-confirm__actions button {
      min-height: 54px;
      border-radius: 999px;
      font-size: 12px;
    }
    .lgc-category-confirm__go {
      border-color: rgba(190,215,255,.72);
      color: #101b31;
      background: linear-gradient(110deg, #82aefb, #a8c7ff 52%, #82aefb);
    }
    .lgc-category-confirm__back {
      border-color: rgba(220,220,232,.25);
      background: rgba(255,255,255,.025);
    }
    @media (max-width: 600px) {
      .lgc-link-backdrop { padding: 14px; }
      .lgc-link-dialog { width: 100%; max-height: calc(100dvh - 28px); border-radius: 30px; }
      .lgc-link-dialog__top { min-height: 96px; padding: 38px 20px 20px; gap: 10px; }
      .lgc-link-dialog__brand { gap: 12px; font-size: 10px; letter-spacing: .12em; }
      .lgc-link-dialog__mark { width: 42px; height: 42px; flex-basis: 42px; }
      .lgc-link-dialog__close { width: 44px; height: 44px; flex-basis: 44px; }
      .lgc-link-dialog__body { padding: 28px 22px 25px; }
      .lgc-link-dialog__destination { min-height: 94px; padding: 17px; gap: 13px; border-radius: 19px; }
      .lgc-link-dialog__destination-icon { width: 52px; height: 52px; flex-basis: 52px; }
      .lgc-link-dialog__actions { margin-top: 26px; }
      .lgc-link-dialog__continue, .lgc-link-dialog__cancel { min-height: 58px; }
      .lgc-link-dialog__footnote { margin-top: 20px; }
      .lgc-category-confirm__actions { grid-template-columns: 1fr; }
    }
    @media (prefers-reduced-motion: reduce) {
      .lgc-link-dialog, .lgc-link-backdrop, .lgc-category-confirm { animation: none !important; }
      .lgc-link-dialog__continue, .lgc-link-dialog__cancel, .lgc-category-confirm__actions button { transition: none !important; }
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

type ExternalDestination = {
  title: string;
  eyebrow: string;
  description: string;
  url: string;
  action: string;
  kind: "homepage" | "category";
};

const destinations: Record<string, ExternalDestination> = {
  homepage: {
    title: "Opening Eagles’ Market Consults",
    eyebrow: "Destination · Main platform",
    description: "You’re leaving the Legit Creations project showcase to visit the live Eagles’ Market Consults homepage. You can return to this portfolio at any time.",
    url: "https://65dcea70b89a9.site123.me/",
    action: "Continue to Homepage",
    kind: "homepage",
  },
  automobiles: {
    title: "Opening EMC: Automobiles",
    eyebrow: "Destination · Category page",
    description: "You’re heading to the Automobiles division on Eagles’ Market Consults to explore its vehicle listings and catalogue.",
    url: "https://65dcea70b89a9.site123.me/retai/autos",
    action: "Continue to Automobiles",
    kind: "category",
  },
  home: {
    title: "Opening EMC: Home Products",
    eyebrow: "Destination · Category page",
    description: "You’re heading to the Home Products division on Eagles’ Market Consults to explore its home, furniture and lifestyle catalogue.",
    url: "https://65dcea70b89a9.site123.me/retai/home-products",
    action: "Continue to Home Products",
    kind: "category",
  },
  realestate: {
    title: "Opening EMC: Real Estates",
    eyebrow: "Destination · Category page",
    description: "You’re heading to the Real Estates division on Eagles’ Market Consults to view property listings and real-estate services.",
    url: "https://65dcea70b89a9.site123.me/our-services/real-estate-portfolio",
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
          <div className="lgc-category-confirm" role="dialog" aria-modal="false" aria-labelledby="lgc-category-confirm-title">
            <div className="lgc-category-confirm__inner">
              <div className="lgc-category-confirm__top">
                <span className="lgc-category-confirm__tag">{activeDestination.eyebrow}</span>
                <button type="button" className="lgc-category-confirm__close" onClick={() => setActiveDestination(null)} aria-label="Close destination confirmation">Close ✕</button>
              </div>
              <h3 id="lgc-category-confirm-title">{activeDestination.title}</h3>
              <p className="lgc-category-confirm__description">{activeDestination.description}</p>
              <span className="lgc-category-confirm__destination-label">You are going to</span>
              <span className="lgc-category-confirm__url">{activeDestination.url.replace("https://", "")}</span>
              <div className="lgc-category-confirm__actions">
                <button type="button" className="lgc-category-confirm__go" onClick={() => window.open(activeDestination.url, "_blank", "noopener,noreferrer")}>
                  {activeDestination.action} ↗
                </button>
                <button type="button" className="lgc-category-confirm__back" onClick={() => setActiveDestination(null)}>
                  Stay on Portfolio
                </button>
              </div>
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
        <div className="lgc-link-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveDestination(null);
        }}>
          <div className="lgc-link-dialog" role="dialog" aria-modal="true" aria-labelledby="lgc-link-dialog-title" aria-describedby="lgc-link-dialog-description">
            <div className="lgc-link-dialog__top">
              <div className="lgc-link-dialog__brand">
                <span className="lgc-link-dialog__mark" aria-hidden="true">↗</span>
                <span>Legit Creations · External link</span>
              </div>
              <button type="button" className="lgc-link-dialog__close" onClick={() => setActiveDestination(null)} aria-label="Close dialog">✕</button>
            </div>
            <div className="lgc-link-dialog__body">
              <p className="lgc-link-dialog__eyebrow">{activeDestination.eyebrow}</p>
              <h3 id="lgc-link-dialog-title">{activeDestination.title}</h3>
              <p className="lgc-link-dialog__description" id="lgc-link-dialog-description">{activeDestination.description}</p>
              <div className="lgc-link-dialog__destination">
                <span className="lgc-link-dialog__destination-icon" aria-hidden="true">◎</span>
                <span className="lgc-link-dialog__destination-copy">
                  <span className="lgc-link-dialog__destination-label">You are going to</span>
                  <span className="lgc-link-dialog__destination-url">65dcea70b89a9.site123.me · Main homepage</span>
                </span>
              </div>
              <div className="lgc-link-dialog__actions">
                <button type="button" className="lgc-link-dialog__continue" onClick={() => window.open(activeDestination.url, "_blank", "noopener,noreferrer")}>
                  {activeDestination.action} <span aria-hidden="true">↗</span>
                </button>
                <button type="button" className="lgc-link-dialog__cancel" onClick={() => setActiveDestination(null)}>Go Back to Project</button>
              </div>
              <p className="lgc-link-dialog__footnote">You’ll open the EMC website in a new tab. This project page will remain open.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
