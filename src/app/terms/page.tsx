import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SITE_URL } from "@/config/branding";

const pageTitle = "Website Terms & Conditions";
const pageDescription =
  "Read the terms governing access to and use of the Legit Creations Ltd website.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: new URL("/terms", SITE_URL).toString(),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: new URL("/terms", SITE_URL).toString(),
    title: `${pageTitle} | ${BRAND.legalName}`,
    description: pageDescription,
  },
};

const sections = [
  {
    title: "1. About these terms",
    content: (
      <>
        <p>
          These Website Terms &amp; Conditions (the “Terms”) govern your access to
          and use of <a href="https://www.legitcreations.com.ng">www.legitcreations.com.ng</a>
          (the “Website”), operated by {BRAND.legalName} (“LGC”, “we”, “us” or
          “our”), a company registered in the Federal Republic of Nigeria.
        </p>
        <p>
          By accessing or using the Website, you agree to these Terms. If you do
          not agree, please do not use the Website. These Terms apply to Website
          visitors and people who submit enquiries through it.
        </p>
      </>
    ),
  },
  {
    title: "2. Website use only",
    content: (
      <p>
        These Terms cover the Website and communications initiated through it.
        They do not, by themselves, form a contract for software development,
        consultancy, implementation, support, subscriptions or any other paid
        service. Any work we agree to undertake for a client will be governed by
        a separate written proposal, statement of work, service agreement or
        other contract accepted by the relevant parties.
      </p>
    ),
  },
  {
    title: "3. Eligibility and acceptable use",
    content: (
      <>
        <p>
          You may use the Website only for lawful purposes. You agree not to:
        </p>
        <ul>
          <li>use the Website in breach of any applicable law or regulation;</li>
          <li>attempt to gain unauthorised access to the Website, its servers or connected systems;</li>
          <li>introduce malware, malicious code or material designed to disrupt the Website;</li>
          <li>probe, scan or test the security of the Website without our written permission;</li>
          <li>copy, scrape, harvest or collect Website content or personal information through unauthorised automated means;</li>
          <li>interfere with another person’s use of the Website; or</li>
          <li>submit information that is knowingly false, unlawful, abusive or misleading.</li>
        </ul>
        <p>
          We may restrict or suspend access where reasonably necessary to protect
          the Website, our users or our rights, or to comply with applicable law.
        </p>
      </>
    ),
  },
  {
    title: "4. Website information and services",
    content: (
      <p>
        The Website describes LGC, our areas of work, selected projects and
        ways to contact us. Information is provided for general information and
        discussion. It is not a binding offer, quotation, professional advice,
        guarantee of availability or promise that a particular service or
        feature will be delivered. Project scope, pricing, timelines,
        deliverables and responsibilities are confirmed only in a separate
        written agreement.
      </p>
    ),
  },
  {
    title: "5. Intellectual property",
    content: (
      <p>
        Unless otherwise stated, the Website and its content—including text,
        graphics, branding, logos, layouts, illustrations, photographs and
        original materials—are owned by or licensed to LGC and are protected by
        applicable intellectual property laws. You may view the Website and
        print or save reasonable extracts for your personal, non-commercial
        reference. You must not reproduce, adapt, distribute, publish, sell or
        commercially exploit Website content without our prior written
        permission, except where applicable law permits.
      </p>
    ),
  },
  {
    title: "6. Project references and third-party materials",
    content: (
      <p>
        Names, logos, trademarks, products and other materials belonging to
        clients or third parties remain the property of their respective
        owners. Their appearance on the Website is for identification,
        attribution or illustrative purposes and does not necessarily imply
        endorsement, sponsorship or affiliation. Any project descriptions are
        provided for portfolio and informational purposes and may omit
        confidential details.
      </p>
    ),
  },
  {
    title: "7. Enquiries and communications",
    content: (
      <p>
        If you contact us through the Website, you agree to provide information
        that is accurate to the best of your knowledge and that you are
        authorised to share. Submitting an enquiry does not create a client
        relationship, partnership, agency, employment relationship or
        obligation for LGC to accept a project. We may respond, request
        clarification or decline an enquiry at our discretion.
      </p>
    ),
  },
  {
    title: "8. Confidentiality and unsolicited submissions",
    content: (
      <p>
        Please do not send passwords, payment-card details, sensitive personal
        information, trade secrets or materials you are not authorised to
        disclose through a general Website enquiry. Unless we have agreed
        otherwise in writing, information sent through the Website will not be
        treated as confidential solely because it has been submitted to us.
        This does not remove any confidentiality or data-protection duties that
        apply by law or under a separate agreement.
      </p>
    ),
  },
  {
    title: "9. Third-party services and links",
    content: (
      <p>
        The Website may contain links to third-party websites, platforms or
        services. These are provided for convenience. LGC does not control and
        is not responsible for their content, availability, security, policies
        or practices. Your use of a third-party service is subject to that
        provider’s own terms and policies.
      </p>
    ),
  },
  {
    title: "10. Availability and changes to the Website",
    content: (
      <p>
        We aim to keep the Website available and accurate, but we do not
        guarantee uninterrupted, secure, error-free or continuous access.
        Content, features and availability may change, be suspended or be
        withdrawn without notice. We may correct errors or update information
        when appropriate.
      </p>
    ),
  },
  {
    title: "11. Disclaimers",
    content: (
      <p>
        To the fullest extent permitted by applicable law, the Website and its
        content are provided on an “as is” and “as available” basis. We make no
        warranty that the Website will meet every user’s requirements, that
        information will always be complete or current, or that the Website
        will be free from harmful components. Nothing in these Terms excludes a
        warranty, right or remedy that cannot lawfully be excluded.
      </p>
    ),
  },
  {
    title: "12. Limitation of liability",
    content: (
      <p>
        To the fullest extent permitted by applicable law, LGC will not be
        liable for indirect, incidental, special or consequential loss, loss of
        profits, revenue, business opportunity, goodwill, data or anticipated
        savings arising from or connected with use of, or inability to use, the
        Website. Nothing in these Terms limits or excludes liability for fraud,
        wilful misconduct, death or personal injury caused by negligence, or
        any other liability that cannot lawfully be limited or excluded.
      </p>
    ),
  },
  {
    title: "13. Privacy and personal data",
    content: (
      <p>
        Our handling of personal data is explained in our{" "}
        <Link href="/privacy">Privacy Policy</Link>. We process personal data in
        accordance with applicable data-protection laws, including the Nigeria
        Data Protection Act 2023 where it applies. Please review the Privacy
        Policy before submitting personal information through the Website.
      </p>
    ),
  },
  {
    title: "14. International visitors",
    content: (
      <p>
        The Website may be accessed from countries outside Nigeria. We make no
        representation that the Website or its content is appropriate or
        available in every location. If you access it from another jurisdiction,
        you are responsible for complying with local laws that apply to you.
        Where mandatory consumer, privacy or other protections in your country
        apply to you and cannot lawfully be waived, these Terms do not remove
        those protections.
      </p>
    ),
  },
  {
    title: "15. Governing law and disputes",
    content: (
      <p>
        These Terms are governed by the laws of the Federal Republic of
        Nigeria, without displacing any mandatory legal protections that apply
        to a visitor under the laws of another jurisdiction. The parties should
        first attempt in good faith to resolve a dispute through written
        communication. Subject to any mandatory rights to bring proceedings
        elsewhere, the courts of competent jurisdiction in Nigeria may hear
        disputes arising from these Terms or use of the Website.
      </p>
    ),
  },
  {
    title: "16. Changes to these Terms",
    content: (
      <p>
        We may update these Terms from time to time. The revised version will be
        published on this page with an updated “Last updated” date. Changes
        take effect when published unless a later effective date is stated.
        Your continued use of the Website after an update means you acknowledge
        the revised Terms, to the extent permitted by law.
      </p>
    ),
  },
  {
    title: "17. Severability and no waiver",
    content: (
      <p>
        If any provision of these Terms is found to be unlawful, invalid or
        unenforceable, the remaining provisions will continue in effect. A
        failure or delay by us to enforce a provision is not a waiver of our
        right to enforce it later.
      </p>
    ),
  },
  {
    title: "18. Entire agreement and contact",
    content: (
      <>
        <p>
          These Terms constitute the agreement between you and LGC concerning
          your use of the Website, replacing earlier discussions about that
          subject. They do not replace any separate written agreement for
          services.
        </p>
        <p>
          Questions about these Terms may be sent to{" "}
          <a href="mailto:operations@legitcreations.com.ng">
            operations@legitcreations.com.ng
          </a>
          .
        </p>
        <p>
          <strong>{BRAND.legalName}</strong>
          <br />
          Company Registration No. (RC): 9721319
          <br />
          Website: <a href="https://www.legitcreations.com.ng">www.legitcreations.com.ng</a>
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] px-5 py-12 text-[#201914] sm:px-8 sm:py-16">
      <article className="mx-auto w-full max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-[#6F6258]">
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page">Terms &amp; Conditions</span>
        </nav>

        <header className="mb-10 border-b border-[#2A1006]/15 pb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8A5A32]">
            Legit Creations Ltd
          </p>
          <h1 className="font-[var(--font-alata)] text-4xl font-normal leading-tight tracking-tight sm:text-5xl">
            Website Terms &amp; Conditions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#5E5148]">
            The terms that apply when you visit or use the LGC website.
          </p>
          <p className="mt-5 text-sm text-[#74685F]">
            <strong className="font-semibold text-[#201914]">Last updated:</strong>{" "}
            16 December 2026
          </p>
        </header>

        <div className="mb-10 rounded-sm border border-[#2A1006]/12 bg-[#F4EFE8] p-5 text-sm leading-7 text-[#5E5148]">
          These Terms apply to visitors and website enquiries only. Any services
          provided by LGC are subject to separate written client terms.
        </div>

        <div className="space-y-9 text-[0.96rem] leading-8 text-[#40362F]">
          {sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`terms-section-${index}`}>
              <h2
                id={`terms-section-${index}`}
                className="mb-3 font-[var(--font-alata)] text-xl font-normal leading-snug text-[#2A1006] sm:text-2xl"
              >
                {section.title}
              </h2>
              <div className="space-y-3 [&_a]:text-[#8A4E22] [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-14 border-t border-[#2A1006]/15 pt-6 text-sm leading-7 text-[#74685F]">
          <p>{BRAND.legalName} · “Efficiency is the product.”</p>
          <p className="mt-2">
            <Link href="/" className="text-[#8A4E22] underline underline-offset-4">
              Return to the LGC website
            </Link>
            <span aria-hidden="true" className="px-2">·</span>
            <Link href="/privacy" className="text-[#8A4E22] underline underline-offset-4">
              Privacy Policy
            </Link>
          </p>
        </footer>
      </article>
    </main>
  );
}
