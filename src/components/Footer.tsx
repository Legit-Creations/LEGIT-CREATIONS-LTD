'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

export default function FooterPage() {
  const [consultationStatus, setConsultationStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleConsultationSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setConsultationStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(formData.get('name') ?? ''),
          email: String(formData.get('email') ?? ''),
          organization: '',
          inquiry: 'general-inquiry',
          message: String(formData.get('details') ?? ''),
          website: String(formData.get('website') ?? ''),
        }),
      });
      if (!response.ok) throw new Error('Unable to submit enquiry');
      setConsultationStatus('success');
      form.reset();
    } catch {
      setConsultationStatus('error');
    }
  };

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const consent = formData.get('consent') === 'on';
    const website = String(formData.get('website') ?? '');

    if (!name || !email || !consent || website) return;

    setNewsletterStatus('submitting');
    setNewsletterMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, consent, website }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'We could not complete your subscription.');
      }

      setNewsletterStatus('success');
      setNewsletterMessage(result.message || 'You’re subscribed. Thank you for joining LGC updates.');
      form.reset();
    } catch (error) {
      setNewsletterStatus('error');
      setNewsletterMessage(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      );
    }
  };

  return (
    <div id="lgc" className="lc-footer-page">
      <style>{`
        .lc-footer-page {
          --canvas: #FDFBF7;
          --surface: #FFFFFF;
          --surface-soft: #F4EFE8;
          --ink: #201914;
          --ink-soft: #5E5148;
          --muted: #887C72;
          --line: rgba(42, 16, 6, 0.14);
          --line-light: rgba(255, 255, 255, 0.16);
          --brown: #2A1006;
          --brown-deep: #1B0C07;
          --bronze: #D98A41;
          --bronze-light: #E8B47D;
          --font-display: var(--font-alata), sans-serif;
          --font-body: var(--font-inter), sans-serif;
          --ease: cubic-bezier(0.22, 1, 0.36, 1);

          color-scheme: light;
          color: var(--ink);
          background: var(--canvas);
          font-family: var(--font-body);
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        .lc-footer-page *,
        .lc-footer-page *::before,
        .lc-footer-page *::after {
          box-sizing: border-box;
        }

        .lc-footer-page a {
          color: inherit;
        }

        .lc-footer-page button,
        .lc-footer-page input,
        .lc-footer-page textarea {
          font: inherit;
        }

        .lc-footer-page ::selection {
          color: var(--brown);
          background: rgba(217, 138, 65, 0.28);
        }

        /* Project consultation */
        .consultation-band {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(64px, 8vw, 112px) 24px clamp(58px, 7vw, 92px);
          background:
            radial-gradient(ellipse at 8% 12%, rgba(217, 138, 65, 0.1), transparent 34%),
            linear-gradient(180deg, #FDFBF7 0%, #F4EFE8 100%);
        }
        .consultation-band::before {
          content: '';
          position: absolute;
          z-index: -1;
          width: min(52vw, 680px);
          aspect-ratio: 1;
          right: -24%;
          top: -58%;
          border: 1px solid rgba(42, 16, 6, 0.08);
          border-radius: 50%;
          box-shadow:
            0 0 0 42px rgba(42, 16, 6, 0.018),
            0 0 0 84px rgba(42, 16, 6, 0.014),
            0 0 0 126px rgba(42, 16, 6, 0.01);
          pointer-events: none;
        }
        .consultation-card {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
          width: min(100%, 1040px);
          min-height: 540px;
          margin: 0 auto;
          overflow: hidden;
          background: var(--surface);
          border: 1px solid rgba(42, 16, 6, 0.09);
          box-shadow:
            0 34px 90px rgba(42, 16, 6, 0.12),
            0 4px 16px rgba(42, 16, 6, 0.045);
        }
        .consultation-visual {
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100%;
          padding: clamp(32px, 4.5vw, 58px);
          overflow: hidden;
          color: #FDFBF7;
          background:
            radial-gradient(ellipse at 78% 78%, rgba(217, 138, 65, 0.22), transparent 35%),
            linear-gradient(145deg, #35180C 0%, #2A1006 54%, #1B0C07 100%);
        }
        .consultation-visual::before,
        .consultation-visual::after {
          content: '';
          position: absolute;
          z-index: -1;
          border: 1px solid rgba(232, 180, 125, 0.25);
          border-radius: 50%;
          pointer-events: none;
        }
        .consultation-visual::before {
          width: 440px;
          height: 440px;
          right: -190px;
          bottom: -145px;
          box-shadow:
            0 0 0 26px rgba(232, 180, 125, 0.035),
            0 0 0 58px rgba(232, 180, 125, 0.025),
            0 0 0 92px rgba(232, 180, 125, 0.018);
        }
        .consultation-visual::after {
          width: 230px;
          height: 230px;
          right: -84px;
          bottom: -42px;
          border-color: rgba(232, 180, 125, 0.36);
        }
        .visual-index {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(253, 251, 247, 0.64);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .visual-index::before {
          content: '';
          width: 28px;
          height: 1px;
          background: var(--bronze);
        }
        .consultation-visual h1 {
          max-width: 10ch;
          margin: auto 0;
          padding: 54px 0;
          color: #FDFBF7;
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 4.8vw, 4.25rem);
          font-weight: 400;
          letter-spacing: -0.045em;
          line-height: 1.04;
          text-wrap: balance;
        }
        .visual-rule {
          width: 54px;
          height: 2px;
          background: var(--bronze);
        }
        .consultation-form-wrap {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(34px, 5vw, 66px);
          background: var(--surface);
        }        .form-intro {
          max-width: 34ch;
          margin: 0 0 34px;
          color: var(--ink-soft);
          font-size: 0.96rem;
          line-height: 1.7;
        }
        .field {
          margin-bottom: 22px;
        }
        .field label {
          display: block;
          margin-bottom: 8px;
          color: var(--ink);
          font-size: 0.73rem;
          font-weight: 600;
          letter-spacing: 0.015em;
        }
        .field input,
        .field textarea {
          display: block;
          width: 100%;
          min-height: 42px;
          padding: 8px 0 11px;
          color: var(--ink);
          background: transparent;
          border: 0;
          border-bottom: 1px solid var(--line);
          border-radius: 0;
          outline: none;
          font-size: 0.86rem;
          transition: border-color 0.25s var(--ease), box-shadow 0.25s var(--ease);
        }
        .field input::placeholder,
        .field textarea::placeholder {
          color: #A69B91;
          opacity: 1;
        }
        .field input:focus,
        .field textarea:focus {
          border-bottom-color: var(--bronze);
          box-shadow: 0 1px 0 var(--bronze);
        }
        .field textarea {
          min-height: 72px;
          resize: vertical;
        }
        .submit-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          width: 100%;
          min-height: 54px;
          margin-top: 8px;
          padding: 0 20px;
          color: #fff;
          background: var(--brown);
          border: 1px solid var(--brown);
          cursor: pointer;
          font-size: 0.82rem;
          font-weight: 600;
          transition:
            color 0.3s var(--ease),
            background 0.3s var(--ease),
            border-color 0.3s var(--ease),
            transform 0.3s var(--ease);
        }
        .submit-btn::after {
          content: '↗';
          color: var(--bronze-light);
          font-size: 1.1rem;
          transition: transform 0.3s var(--ease);
        }
        .submit-btn:hover:not(:disabled) {
          color: var(--brown);
          background: var(--bronze-light);
          border-color: var(--bronze-light);
          transform: translateY(-2px);
        }
        .submit-btn:hover:not(:disabled)::after {
          color: var(--brown);
          transform: translate(2px, -2px);
        }
        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .form-status {
          margin-top: 14px;
          color: var(--brown);
          font-size: 0.8rem;
          font-weight: 500;
        }

        /* Identity Section */
        .identity {
          padding: clamp(72px, 9vw, 125px) clamp(24px, 8vw, 140px);
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: clamp(32px, 8vw, 110px);
          align-items: start;
          background: var(--surface-soft);
          border-top: 1px solid rgba(42, 16, 6, 0.06);
        }
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--muted);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .eyebrow::before {
          content: '';
          width: 24px;
          height: 1px;
          background: var(--bronze);
        }
        .identity h2.display {
          margin: 22px 0 0;
          color: var(--ink);
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 4.5vw, 4.1rem);
          font-weight: 400;
          letter-spacing: -0.04em;
          line-height: 1.06;
          max-width: 11ch;
          text-wrap: balance;
        }
        .identity-copy p {
          max-width: 62ch;
          margin: 0 0 20px;
          color: var(--ink-soft);
          font-size: 0.92rem;
          line-height: 1.85;
        }
        .identity-copy p.lead {
          font-size: clamp(1.08rem, 1.5vw, 1.24rem);
          line-height: 1.65;
          color: var(--ink);
          font-weight: 500;
          margin-bottom: 24px;
        }
        .identity-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 44px;
          padding-top: 24px;
          border-top: 1px solid var(--line);
        }
        .identity-stats strong {
          display: block;
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 400;
          color: var(--brown);
          line-height: 1.4;
        }
        .identity-stats span {
          display: block;
          margin-top: 4px;
          font-size: 0.72rem;
          line-height: 1.5;
          color: var(--muted);
        }

        /* Brand statement */
        .statement-band {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: grid;
          place-items: center;
          min-height: clamp(230px, 27vw, 350px);
          padding: 48px 24px;
          text-align: center;
          background:
            radial-gradient(ellipse at 50% 115%, rgba(217, 138, 65, 0.19), transparent 52%),
            linear-gradient(135deg, #35180C, #2A1006 58%, #1B0C07);
        }
        .statement-band::before,
        .statement-band::after {
          content: '';
          position: absolute;
          z-index: -1;
          width: 520px;
          aspect-ratio: 1;
          border: 1px solid rgba(232, 180, 125, 0.12);
          border-radius: 50%;
          pointer-events: none;
        }
        .statement-band::before {
          left: -360px;
          top: -300px;
          box-shadow:
            0 0 0 36px rgba(232, 180, 125, 0.025),
            0 0 0 72px rgba(232, 180, 125, 0.018);
        }
        .statement-band::after {
          right: -380px;
          bottom: -390px;
        }
        .statement-heading {
          max-width: 1050px;
          margin: 0;
          color: #FDFBF7;
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 6.2vw, 5.7rem);
          font-weight: 400;
          letter-spacing: -0.045em;
          line-height: 1.08;
          text-wrap: balance;
        }
        .statement-heading em {
          color: var(--bronze-light);          font-family: Georgia, 'Times New Roman', serif;
          font-weight: 400;
          letter-spacing: -0.055em;
        }

        /* Footer */
        .site-footer {
          position: relative;
          padding: 76px 28px 26px;
          color: #FDFBF7;
          background: #160B07;
        }
        .footer-inner {
          width: min(100%, 1180px);
          margin: 0 auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.35fr 0.9fr;
          gap: clamp(28px, 5vw, 76px);
          align-items: start;
          padding-bottom: 62px;
        }
        .footer-nav {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .footer-nav a {
          display: inline-block;
          width: fit-content;
          color: rgba(253, 251, 247, 0.78);
          text-decoration: none;
          font-size: 0.82rem;
          transition: color 0.25s var(--ease), transform 0.25s var(--ease);
        }
        .footer-nav a:hover {
          color: var(--bronze-light);
          transform: translateX(3px);
        }
        .newsletter-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .newsletter-title {
          margin: 0 0 18px;
          color: #FDFBF7;
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 400;
          letter-spacing: -0.02em;
        }
        .newsletter-fields {
          display: grid;
          gap: 9px;
          width: min(100%, 360px);
        }
        .newsletter-name {
          width: 100%;
          min-height: 48px;
          padding: 0 15px;
          color: var(--ink);
          background: #FDFBF7;
          border: 1px solid rgba(232, 180, 125, 0.38);
          outline: none;
          font-size: 0.78rem;
        }
        .newsletter-name:focus,
        .newsletter-form input:focus {
          box-shadow: inset 0 0 0 1px var(--bronze);
        }
        .newsletter-form {
          display: flex;
          width: 100%;
          min-height: 52px;
          overflow: hidden;
          border: 1px solid rgba(232, 180, 125, 0.38);
          background: #FDFBF7;
        }
        .newsletter-form input {
          flex: 1;
          width: 0;
          min-width: 0;
          padding: 0 15px;
          color: var(--ink);
          background: transparent;
          border: 0;
          outline: none;
          font-size: 0.78rem;
        }
        .newsletter-consent {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          width: min(100%, 360px);
          margin-top: 10px;
          color: rgba(253, 251, 247, 0.62);
          text-align: left;
          font-size: 0.68rem;
          line-height: 1.5;
        }
        .newsletter-consent input {
          flex: 0 0 auto;
          width: 14px;
          height: 14px;
          margin: 2px 0 0;
          accent-color: var(--bronze);
        }
        .newsletter-consent a {
          color: var(--bronze-light);
          text-underline-offset: 3px;
        }
        .newsletter-honeypot {
          position: absolute;
          left: -10000px;
          width: 1px;
          height: 1px;
          overflow: hidden;
        }
        .newsletter-form input::placeholder {
          color: #8F847A;
          opacity: 1;
        }
        .newsletter-form button {
          flex: 0 0 auto;
          padding: 0 17px;
          color: #FDFBF7;
          background: var(--brown);
          border: 0;
          border-left: 1px solid rgba(42, 16, 6, 0.18);
          cursor: pointer;
          font-size: 0.76rem;
          font-weight: 600;
          transition: color 0.25s var(--ease), background 0.25s var(--ease);
        }
        .newsletter-form button:hover:not(:disabled) {
          color: var(--brown);
          background: var(--bronze-light);
        }
        .newsletter-status {
          margin-top: 10px;
          color: var(--bronze-light);
          font-size: 0.75rem;
        }
        .footer-contact-lines {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          margin-top: 30px;
        }
        .footer-phone {
          color: #FDFBF7;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: -0.015em;
        }
        .footer-email {
          color: rgba(253, 251, 247, 0.58);
          text-decoration: none;
          font-size: 0.78rem;
          border-bottom: 1px solid rgba(232, 180, 125, 0.32);
          padding-bottom: 3px;
          transition: color 0.25s var(--ease);
        }
        .footer-email:hover {
          color: var(--bronze-light);
        }
        .office-col {
          color: rgba(253, 251, 247, 0.58);
          text-align: right;
          font-size: 0.78rem;
        }
        .office-address {
          margin: 0 0 13px;
          color: rgba(253, 251, 247, 0.9);
          line-height: 1.7;
        }
        .office-hours {
          margin: 0 0 24px;
          font-size: 0.74rem;
        }
        .social-row {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
        }
        .social-row a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: rgba(253, 251, 247, 0.82);
          border: 1px solid rgba(253, 251, 247, 0.22);
          border-radius: 50%;
          text-decoration: none;
          transition:
            color 0.25s var(--ease),
            background 0.25s var(--ease),
            border-color 0.25s var(--ease),
            transform 0.25s var(--ease);
        }
        .social-row a svg {
          width: 17px;
          height: 17px;
          display: block;
          fill: currentColor;
        }
        .social-row a:hover {
          color: var(--brown);
          background: var(--bronze-light);
          border-color: var(--bronze-light);
          transform: translateY(-3px);
        }
        .social-row a:focus-visible {
          outline: 2px solid var(--bronze-light);
          outline-offset: 4px;
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          padding-top: 20px;
          border-top: 1px solid rgba(253, 251, 247, 0.14);
          color: rgba(253, 251, 247, 0.48);
          font-size: 0.7rem;
        }
        .footer-brand-mark {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          color: rgba(253, 251, 247, 0.76);
          font-weight: 500;
        }
        .footer-brand-mark span:first-child {
          color: #FDFBF7;
          font-family: var(--font-display);
          font-size: 0.9rem;
        }
        .footer-bottom > div:last-child {
          color: var(--bronze-light);
          letter-spacing: 0.025em;
        }

        @media (max-width: 760px) {
          .consultation-band {
            padding: 42px 16px 54px;
          }
          .consultation-card {
            grid-template-columns: 1fr;
          }
          .consultation-visual {
            min-height: 270px;
            padding: 30px;
          }
          .consultation-visual h1 {
            max-width: 12ch;            margin: 46px 0 36px;
            padding: 0;
            font-size: clamp(2.6rem, 11vw, 3.7rem);
          }
          .consultation-form-wrap {
            padding: 34px 28px 38px;
          }
          .form-intro {
            margin-bottom: 28px;
          }
          .field {
            margin-bottom: 19px;
          }

          .identity {
            grid-template-columns: 1fr;
            gap: 28px;
            padding: 64px 24px;
          }
          .identity-stats {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .statement-band {
            min-height: 220px;
          }
          .site-footer {
            padding: 54px 24px 24px;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 42px;
            padding-bottom: 42px;
          }
          .footer-nav {
            align-items: center;
            text-align: center;
          }
          .newsletter-col {
            order: -1;
          }
          .office-col {
            text-align: center;
          }
          .social-row {
            justify-content: center;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
            gap: 10px;
          }
          .footer-brand-mark {
            justify-content: center;
          }
        }
        @media (max-width: 380px) {
          .consultation-form-wrap {
            padding-inline: 22px;
          }
          .newsletter-form button {
            padding-inline: 12px;
          }
          .footer-brand-mark {
            flex-direction: column;
            gap: 4px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="consultation-band" aria-label="Project Inquiry">
        <div className="consultation-card">
          <div className="consultation-visual">
            <div className="visual-index" aria-hidden="true">
              LEGIT CREATIONS LTD
            </div>
            <h1>Tell us about your project &amp; systems</h1>
            <div className="visual-rule" aria-hidden="true" />
          </div>

          <div className="consultation-form-wrap">
            <p className="form-intro">
              Share what you’re building, and we’ll guide you to the best options.
            </p>
            <form onSubmit={handleConsultationSubmit}>
              <div className="field">
                <label htmlFor="client-name">Your Name</label>
                <input
                  id="client-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  placeholder="Adaobi Okafor"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="client-email">Work Email</label>
                <input
                  id="client-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="adaobi@company.com"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="project-details">Project Scope &amp; Goals</label>
                <textarea
                  id="project-details"
                  name="details"
                  minLength={10}
                  maxLength={2000}
                  rows={3}
                  placeholder="Briefly describe your product, system, or timeline..."
                  required
                />
              </div>
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <button className="submit-btn" type="submit" disabled={consultationStatus === 'submitting'}>
                {consultationStatus === 'submitting' ? 'Sending...' : 'Request Consultation'}
              </button>
              {consultationStatus === 'success' && (
                <p role="status" className="form-intro">Thank you. Your project enquiry has been received.</p>
              )}
              {consultationStatus === 'error' && (
                <p role="alert" className="form-intro">We could not send your enquiry. Please try again or contact us directly.</p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className="identity" aria-label="Company identity">
        <div>
          <div className="eyebrow">01 — The company</div>
          <h2 className="display">We are Legit Creations.</h2>
        </div>
        <div className="identity-copy">
          <p className="lead">
            A technology company working at the intersection of digital products, commerce and
            intelligent business systems.
          </p>
          <p>
            Legit Creations Ltd. helps businesses translate ideas and operational requirements into
            useful digital experiences. Our work brings together product engineering, digital
            commerce and practical systems integration — with a focus on clarity, usefulness and
            dependable execution.
          </p>
          <p>
            Operating from Nigeria, we bring a West African perspective to the way businesses adopt
            and use technology. We believe good technology should solve a real problem, fit the way
            people work and create room for progress.
          </p>
          <div className="identity-stats">
            <div>
              <strong>Nigeria</strong>
              <span>Our operating base</span>
            </div>
            <div>
              <strong>West Africa</strong>
              <span>Our regional perspective</span>
            </div>
            <div>
              <strong>Technology</strong>
              <span>Our field of work</span>
            </div>
          </div>
        </div>
      </section>

      <section className="statement-band" aria-label="Brand Statement">
        <h2 className="statement-heading">
          Let’s build your <em>digital</em> infrastructure
        </h2>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <nav aria-label="Footer Navigation">
              <ul className="footer-nav">
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/projects">Projects</Link></li>
                <li><Link href="/industries">Industries We Serve</Link></li>
                <li><Link href="/contact">Contacts</Link></li>
                <li><Link href="/terms">Terms and Conditions</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </nav>

            <div className="newsletter-col">
              <p className="newsletter-title">Get product &amp; tech updates</p>
              <form onSubmit={handleNewsletterSubmit} aria-label="LGC newsletter subscription">
                <div className="newsletter-fields">
                  <label htmlFor="newsletter-name" className="sr-only">Your name</label>
                  <input
                    className="newsletter-name"
                    id="newsletter-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Your name"
                    required
                  />
                  <div className="newsletter-form">
                    <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="Email address"
                      required
                    />
                    <button type="submit" disabled={newsletterStatus === 'submitting'}>
                      {newsletterStatus === 'submitting' ? 'Joining...' : 'Subscribe'}
                    </button>
                  </div>
                </div>
                <label className="newsletter-consent">
                  <input type="checkbox" name="consent" required />
                  <span>I agree to receive product, technology and company updates from Legit Creations. I can unsubscribe at any time.</span>
                </label>
                <div className="newsletter-honeypot" aria-hidden="true">
                  <label htmlFor="newsletter-website">Leave this field empty</label>
                  <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                {newsletterMessage && (
                  <p className="newsletter-status" role={newsletterStatus === 'error' ? 'alert' : 'status'}>
                    {newsletterMessage}
                  </p>
                )}
              </form>
              <div className="footer-contact-lines">
                <a className="footer-phone" href="tel:+2348152337246">
                  +234 (0) 815 233 7246
                </a>
                <a className="footer-email" href="mailto:legitcre@legitcreations.com.ng">
                  legitcre@legitcreations.com.ng
                </a>
              </div>
            </div>

            <div className="office-col">
              <p className="office-address">
                LEGIT CREATIONS LTD (RC 9721319)
                <br />
                Kiagbodo, Delta State, Nigeria              </p>
              <p className="office-hours">Mon–Fri · 9:00 AM–6:00 PM WAT</p>

              <div className="social-row" aria-label="Social Links">
                <a
                  href="https://github.com/Legit-Creations"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@legitcreationsltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 1 1 2.9-2.9c0-.16-.01-.32-.04-.48V11.7a6.3 6.3 0 1 0 3.49 5.64V10.4a8.2 8.2 0 0 0 4.8 1.55V8.5a4.85 4.85 0 0 1-1.03-.11Z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/legitcreations_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.38L5.6 22H2.48l7.25-8.29L1.8 2h6.4l4.43 6.75L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com/@legitcreationsltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.4.51A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.51 9.4.51 9.4.51s7.55 0 9.4-.51a3 3 0 0 0 2.1-2.12A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.55 15.6V8.4L15.8 12l-6.25 3.6Z" />
                  </svg>
                </a>
                <a
                  href="https://whatsapp.com/channel/0029Va5ijkz2ER6oUVAaLv0e"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Channel"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.46h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.19-1.24-6.19-3.48-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.92-9.92a9.85 9.85 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.94 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
                  </svg>
                </a>
                <a
                  href="https://t.me/legitcreationsltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12c0-6.627-5.373-12-12-12zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-brand-mark">
              <span>Legit Creations</span>
              <span>&copy; 2026 LEGIT CREATIONS LTD. All rights reserved.</span>
            </div>
            <div>Performance is the Product</div>
          </div>
        </div>
      </footer>
    </div>
  );
}