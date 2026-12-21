'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import './FooterPage.module.css';

export default function FooterPage() {
  const [consultationStatus, setConsultationStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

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

  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get('email') ?? '').trim();

    if (!email) return;
    setNewsletterStatus('submitting');

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          website: String(formData.get('website') ?? ''),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to subscribe');

      setNewsletterStatus('success');
      form.reset();
    } catch {
      setNewsletterStatus('error');
    }
  };

  return (
    <div id="lgc" className="lc-footer-page border-0 border-t border-[#E7DED4]">
      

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
            <form className="consultation-form" onSubmit={handleConsultationSubmit}>
              <div className="field">
                <label htmlFor="consultation-name">Full name</label>
                <input id="consultation-name" name="name" type="text" autoComplete="name" maxLength={100} required placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="consultation-email">Email address</label>
                <input id="consultation-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com" />
              </div>
              <div className="field">
                <label htmlFor="consultation-details">Tell us about your project</label>
                <textarea id="consultation-details" name="details" minLength={10} maxLength={2000} rows={4} required placeholder="What would you like to build or improve?" />
              </div>
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="consultation-website">Leave this field empty</label>
                <input id="consultation-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <button className="submit-btn" type="submit" disabled={consultationStatus === 'submitting'}>
                {consultationStatus === 'submitting' ? 'Sending...' : 'Send project enquiry'}
              </button>
              <p className="newsletter-status" role="status" aria-live="polite">
                {consultationStatus === 'success'
                  ? 'Thank you. Your enquiry has been sent to our team.'
                  : consultationStatus === 'error'
                    ? 'We could not send your enquiry. Please try again or email operations@legitcreations.com.ng.'
                    : 'Your details will be sent securely to the LGC team.'}
              </p>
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
                <li><Link href="/#projects">Projects</Link></li>
                <li><Link href="/#industries">Industries We Serve</Link></li>
                <li><Link href="/contact">Contacts</Link></li>
                <li><Link href="/terms">Terms and Conditions</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </nav>

            <div className="newsletter-col">
              <p className="newsletter-title">Get product &amp; tech updates</p>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <label
                  htmlFor="newsletter-email"
                  className="sr-only"
                >
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="Your email address"
                  required
                  disabled={newsletterStatus === 'submitting'}
                />
                <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                  <label htmlFor="newsletter-website">Leave this field empty</label>
                  <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <button type="submit" disabled={newsletterStatus === 'submitting'}>
                  {newsletterStatus === 'submitting' ? 'Joining...' : 'Subscribe'}
                </button>
              </form>
              <p className="newsletter-status" aria-live="polite">
                {newsletterStatus === 'success'
                  ? 'Check your inbox to confirm your subscription.'
                  : newsletterStatus === 'error'
                    ? 'We could not process your subscription. Please try again.'
                    : 'By subscribing, you agree to receive LGC product and technology updates. Unsubscribe anytime.'}
              </p>
              <div className="footer-contact-lines">
                <a className="footer-phone" href="tel:+2348152337246">
                  +234 (0) 815 233 7246
                </a>
                <a className="footer-email" href="mailto:operations@legitcreations.com.ng">
                  legitcre@legitcreations.com.ng
                </a>
              </div>
            </div>

            <div className="office-col">
              <p className="office-address">
                LEGIT CREATIONS LTD (RC 9721319)
                <br />
                Kiagbodo, Delta State, Nigeria
              </p>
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