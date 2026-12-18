import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { BRAND, SITE_OG_IMAGE, SITE_URL, toSiteUrl } from "@/config/branding";
import {
  SERVICES,
  SERVICE_CONTACT,
  getServiceBySlug,
} from "@/data/services";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) return {};

  const canonicalUrl = toSiteUrl(`/services/${service.slug}`);

  return {
    title: { absolute: `${service.seo.title} | ${BRAND.legalName}` },
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: canonicalUrl },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      title: `${service.seo.title} | ${BRAND.legalName}`,
      description: service.seo.description,
      url: canonicalUrl,
      siteName: BRAND.legalName,
      images: [{ url: SITE_OG_IMAGE, alt: `${service.title} — ${BRAND.legalName}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seo.title} | ${BRAND.legalName}`,
      description: service.seo.description,
      images: [SITE_OG_IMAGE],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const isCommerce = service.slug === "commerce-solutions";
  const pageUrl = toSiteUrl(`/services/${service.slug}`);
  const titleWords = service.title.split(" ");
  const finalTitleWord = titleWords.pop() ?? service.title;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.eyebrow,
    description: service.summary,
    provider: {
      "@type": "Organization",
      "@id": toSiteUrl("#organization"),
      name: BRAND.legalName,
      url: SITE_URL,
    },
    url: pageUrl,
  };

  const safeJsonLd = JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c");

  if (service.slug === "intelligent-systems-automation") {
    return (
      <main className="min-h-screen overflow-hidden bg-white text-[#111318]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />

        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[1440px] items-center gap-2 px-5 py-5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111318]/50 sm:px-10 lg:px-16">
          <Link href="/services" className="transition-colors hover:text-[#244A91]">Services</Link>
          <ChevronRight aria-hidden="true" className="h-3 w-3" />
          <span aria-current="page" className="text-[#111318]">Intelligent Systems &amp; Automation</span>
        </nav>

        <section className="relative isolate overflow-hidden bg-[#0D1B3A] text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(70,117,205,0.28),transparent_42%),linear-gradient(135deg,transparent_45%,rgba(255,255,255,0.035)_45%,rgba(255,255,255,0.035)_46%,transparent_46%)]" />
          <div aria-hidden="true" className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full border border-white/[0.08] sm:h-[48rem] sm:w-[48rem]" />
          <div className="relative mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-10 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-28">
            <div className="max-w-3xl">
              <p className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9CCF2]"><span className="h-2 w-2 rounded-full bg-[#79A7F8]" />03 / Systems, intelligence &amp; integration</p>
              <h1 className="font-brand text-[clamp(3.2rem,7.7vw,7.8rem)] leading-[0.94] tracking-[-0.075em]">Make your systems <span className="block text-[#8FB5FF]">work together.</span></h1>
              <p className="mt-8 max-w-2xl text-lg leading-[1.75] text-white/75 sm:text-xl">{service.summary}</p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link href={`${SERVICE_CONTACT.href}?service=${service.slug}`} className="group inline-flex min-h-14 items-center gap-4 rounded-md bg-[#8FB5FF] px-6 text-sm font-semibold text-[#0D1B3A] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Discuss an automation project <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                <Link href="#systems-capabilities" className="text-sm font-semibold text-white/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white">Explore capabilities</Link>
              </div>
              <p className="mt-14 border-t border-white/15 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">{BRAND.legalName}<span className="mx-2 text-[#8FB5FF]">/</span>Efficiency is the product.</p>
            </div>

            <div className="relative mx-auto w-full max-w-[610px]">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-[#101F41] shadow-[0_35px_100px_rgba(0,0,0,0.35)]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#F07178]"/><span className="h-2.5 w-2.5 rounded-full bg-[#E5BD65]"/><span className="h-2.5 w-2.5 rounded-full bg-[#6FC69A]"/></div>
                  <span className="font-mono text-[10px] text-white/45">workflow.config</span>
                  <span className="rounded border border-[#6FC69A]/30 px-2 py-1 font-mono text-[9px] text-[#8FE0B2]">● READY</span>
                </div>
                <div className="grid grid-cols-[42px_1fr] font-mono text-[11px] leading-[2.1] sm:grid-cols-[52px_1fr] sm:text-xs">
                  <div className="select-none border-r border-white/10 px-3 py-5 text-right text-white/25 sm:px-4">{[1,2,3,4,5,6,7,8,9,10].map((n)=><div key={n}>{n}</div>)}</div>
                  <div className="overflow-hidden px-4 py-5 sm:px-6">
                    <p><span className="text-[#8FB5FF]">workflow</span> <span className="text-white/65">:</span> <span className="text-[#D5E2FF]">&quot;lead-intake&quot;</span></p>
                    <p><span className="text-[#8FB5FF]">trigger</span><span className="text-white/65">:</span> <span className="text-[#D5E2FF]">new_form_submission</span></p>
                    <p><span className="text-[#8FB5FF]">steps</span><span className="text-white/65">:</span></p>
                    <p className="pl-5 text-white/70">- validate_contact</p>
                    <p className="pl-5 text-white/70">- enrich_record</p>
                    <p className="pl-5 text-white/70">- classify_request</p>
                    <p className="pl-5 text-white/70">- <span className="text-[#8FE0B2]">route_to_team</span></p>
                    <p><span className="text-[#8FB5FF]">review</span><span className="text-white/65">:</span> <span className="text-[#E5BD65]">human_if_needed</span></p>
                    <p><span className="text-[#8FB5FF]">status</span><span className="text-white/65">:</span> <span className="text-[#8FE0B2]">&quot;configured&quot;</span></p>
                    <p className="mt-3 border-t border-white/10 pt-3 text-white/40"># A clearer route from input to action.</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 border-t border-white/10 bg-[#0A1630]">
                  {[["01","TRIGGER"],["02","PROCESS"],["03","OUTCOME"]].map(([n,label])=><div key={n} className="border-r border-white/10 px-3 py-4 last:border-0 sm:px-5"><p className="font-mono text-[10px] text-[#8FB5FF]">{n}</p><p className="mt-1 text-[9px] font-semibold tracking-[0.12em] text-white/55">{label}</p></div>)}
                </div>
              </div>
              <div className="absolute -bottom-6 -left-2 hidden rounded-md border border-[#D6E2F8] bg-white px-4 py-3 text-[#111318] shadow-xl sm:block sm:-left-7"><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#244A91]/60">Designed for your operations</p><p className="mt-1 text-sm font-semibold">Less repetition. Better flow.</p></div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#DCE2EC] bg-[#F6F8FB] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
            <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#315A9D]">01 / The operational gap</p><h2 className="mt-6 max-w-xl font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-6xl">Your tools should move work forward, not slow it down.</h2></div>
            <div><p className="max-w-2xl text-lg leading-[1.75] text-[#111318]/65">When information is scattered and routine work depends on manual hand-offs, good teams lose time to avoidable friction. We look at the whole workflow before deciding what should connect, change or become automated.</p><div className="mt-10 divide-y divide-[#111318]/15 border-y border-[#111318]/15">{service.painPoints.map((point,index)=><div key={point} className="grid gap-3 py-5 sm:grid-cols-[56px_1fr]"><span className="font-mono text-xs text-[#315A9D]">0{index+1}</span><p className="max-w-2xl text-base leading-[1.7] text-[#111318]/75">{point}</p></div>)}</div></div>
          </div>
        </section>

        <section id="systems-capabilities" className="bg-white px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"><div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#315A9D]">02 / What we connect</p><h2 className="mt-6 max-w-2xl font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-6xl">Practical intelligence. Built around real work.</h2></div><p className="max-w-xl text-base leading-[1.8] text-[#111318]/60 sm:text-lg">Not automation for its own sake. We identify the right intervention, connect the tools involved and keep the workflow understandable for the people who rely on it.</p></div>
            <div className="mt-14 divide-y divide-[#DCE2EC] border-y border-[#DCE2EC]">
              {service.deliverables.map((item,index)=><article key={item.title} className="group grid gap-5 py-8 transition-colors hover:bg-[#F6F8FB] sm:grid-cols-[76px_0.85fr_1.15fr] sm:gap-8 sm:py-10"><p className="font-mono text-sm text-[#315A9D]">0{index+1}</p><div><h3 className="font-brand text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">{item.title}</h3><p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#315A9D]/65">LGC capability</p></div><p className="max-w-2xl text-sm leading-[1.85] text-[#111318]/65 sm:text-base">{item.description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#0D1B3A] px-5 py-20 text-white sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9ABAF4]">03 / The workflow</p><h2 className="mt-6 max-w-xl font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-6xl">A connected path from trigger to outcome.</h2><p className="mt-6 max-w-md text-base leading-[1.8] text-white/60">Every workflow is scoped around the systems, permissions and review points that matter to your business.</p></div>
            <div className="relative">
              <div aria-hidden="true" className="absolute bottom-10 left-[19px] top-10 w-px bg-[#8FB5FF]/35 sm:left-[23px]" />
              <ol className="relative space-y-8">{service.processSteps.map((step,index)=><li key={step.title} className="grid grid-cols-[40px_1fr] gap-5 sm:grid-cols-[48px_1fr] sm:gap-7"><span className="z-10 grid h-10 w-10 place-items-center rounded-full border border-[#8FB5FF]/50 bg-[#0D1B3A] font-mono text-xs text-[#AFC8F6] sm:h-12 sm:w-12">0{index+1}</span><div className="border-b border-white/15 pb-8"><h3 className="font-brand text-2xl tracking-[-0.035em] sm:text-3xl">{step.title}</h3><p className="mt-3 max-w-2xl text-sm leading-[1.8] text-white/65 sm:text-base">{step.description}</p></div></li>)}</ol>
            </div>
          </div>
        </section>

        <section className="bg-[#F6F8FB] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#315A9D]">04 / Built with care</p><h2 className="mt-6 max-w-md font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-5xl">Useful automation needs clear boundaries.</h2></div>
            <div className="grid gap-px overflow-hidden border border-[#DCE2EC] bg-[#DCE2EC] sm:grid-cols-2">
              {[["Human oversight","Keep people involved where judgement, approval or sensitive decisions matter."],["Access & permissions","Connect only the systems and data required for the agreed workflow."],["Exception handling","Plan what happens when information is missing, a service is unavailable or a task needs review."],["Documentation","Make the delivered process understandable, testable and easier to maintain."]].map(([title,description])=><article key={title} className="bg-white p-6 sm:p-8"><h3 className="font-brand text-xl tracking-[-0.03em]">{title}</h3><p className="mt-3 text-sm leading-[1.75] text-[#111318]/60">{description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#315A9D]">05 / Common questions</p><h2 className="mt-6 max-w-lg font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-5xl">A few things worth knowing.</h2></div>
            <div className="divide-y divide-[#DCE2EC] border-y border-[#DCE2EC]">{service.faqs.map((faq)=><details key={faq.question} className="group py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold marker:content-none sm:text-lg"><span>{faq.question}</span><span aria-hidden="true" className="font-mono text-xl font-normal text-[#315A9D] transition-transform group-open:rotate-45">+</span></summary><p className="max-w-3xl pt-4 pr-8 text-sm leading-[1.85] text-[#111318]/65 sm:text-base">{faq.answer}</p></details>)}</div>
          </div>
        </section>

        <section className="bg-[#DCE7F8] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244A91]">{BRAND.legalName} / Intelligent Systems &amp; Automation</p>
            <h2 className="mt-7 max-w-5xl font-brand text-[clamp(3rem,7.5vw,7.2rem)] leading-[0.94] tracking-[-0.07em]">Ready to make everyday work flow better?</h2>
            <div className="mt-10 flex flex-wrap items-center gap-6"><Link href={`${SERVICE_CONTACT.href}?service=${service.slug}`} className="group inline-flex min-h-14 items-center gap-4 rounded-md bg-[#0D1B3A] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#244A91]">Plan your workflow <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link><a href={`mailto:${SERVICE_CONTACT.email}`} className="text-sm font-medium text-[#0D1B3A] underline decoration-[#0D1B3A]/30 underline-offset-4 hover:decoration-[#0D1B3A]">{SERVICE_CONTACT.email}</a></div>
          </div>
        </section>
      </main>
    );
  }

  if (service.slug === "digital-product-engineering") {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
        <main className="overflow-hidden bg-white text-[#202124]">
          <nav aria-label="Breadcrumb" className="mx-auto flex w-full max-w-[1440px] items-center gap-2 px-6 pb-6 pt-8 text-xs font-medium text-[#5F6368] sm:px-10 lg:px-16">
            <Link href="/services" className="transition-colors hover:text-[#1A73E8]">Services</Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <span aria-current="page" className="text-[#202124]">Digital Product Engineering</span>
          </nav>

          <section className="border-b border-[#DADCE0] bg-white">
            <div className="mx-auto grid min-h-[680px] w-full max-w-[1440px] items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-28">
              <div className="max-w-3xl">
                <p className="mb-8 flex items-center gap-3 text-xs font-semibold tracking-[0.08em] text-[#5F6368]"><span className="h-2 w-2 rounded-full bg-[#1A73E8]" />01 / Design, engineering &amp; delivery</p>
                <h1 className="font-brand text-[clamp(3.4rem,8vw,7.8rem)] leading-[0.96] tracking-[-0.075em]">Ideas into <span className="text-[#1A73E8]">digital products.</span></h1>
                <p className="mt-8 max-w-2xl font-brand text-xl leading-snug text-[#3C4043] sm:text-2xl">{service.outcomeHeadline}</p>
                <p className="mt-6 max-w-2xl text-base leading-[1.85] text-[#5F6368] sm:text-lg">{service.summary}</p>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Link href={SERVICE_CONTACT.href + "?service=" + service.slug} className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#1A73E8] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1558B0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A73E8]">Build with us <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                  <span className="text-sm font-medium text-[#5F6368]">Thoughtful design. Dependable engineering.</span>
                </div>
                <p className="mt-16 text-xs font-medium text-[#80868B]">{BRAND.legalName}<span className="mx-2 text-[#1A73E8]">/</span>Efficiency is the product.</p>
              </div>

              <div className="relative mx-auto w-full max-w-[590px]">
                <div className="overflow-hidden rounded-2xl border border-[#DADCE0] bg-white shadow-[0_18px_55px_rgba(60,64,67,0.12)]">
                  <div className="flex items-center gap-2 border-b border-[#E8EAED] bg-[#F8F9FA] px-5 py-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04]" /><span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
                    <div className="ml-4 flex-1 rounded-md border border-[#E8EAED] bg-white px-3 py-1.5 text-center font-mono text-[10px] text-[#80868B]">your-product / workspace</div>
                  </div>
                  <div className="grid min-h-[340px] grid-cols-[64px_1fr] sm:grid-cols-[76px_1fr]">
                    <div className="flex flex-col items-center gap-6 border-r border-[#E8EAED] bg-[#F8F9FA] py-7">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#1A73E8] text-xs font-bold text-white">L</span>
                      <span className="h-5 w-5 rounded-md bg-[#D2E3FC]" /><span className="h-5 w-5 rounded-md bg-[#E8EAED]" /><span className="h-5 w-5 rounded-md bg-[#E8EAED]" /><span className="h-5 w-5 rounded-md bg-[#E8EAED]" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#80868B]">Product overview</p><p className="mt-2 font-brand text-2xl tracking-[-0.04em] text-[#202124]">A clearer way forward.</p></div><span className="rounded-full bg-[#E6F4EA] px-3 py-1 text-[10px] font-semibold text-[#188038]">In progress</span></div>
                      <div className="mt-8 grid grid-cols-2 gap-3"><div className="rounded-xl border border-[#E8EAED] p-4"><p className="text-[10px] text-[#80868B]">Experience</p><p className="mt-2 text-sm font-semibold text-[#202124]">User-first</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#E8EAED]"><div className="h-full w-[82%] rounded-full bg-[#1A73E8]" /></div></div><div className="rounded-xl border border-[#E8EAED] p-4"><p className="text-[10px] text-[#80868B]">Engineering</p><p className="mt-2 text-sm font-semibold text-[#202124]">Built to scale</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#E8EAED]"><div className="h-full w-[68%] rounded-full bg-[#34A853]" /></div></div></div>
                      <div className="mt-4 rounded-xl border border-[#E8EAED] p-4"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-[#3C4043]">Delivery roadmap</p><span className="text-[10px] text-[#80868B]">01 — 04</span></div><div className="mt-5 flex items-center">{["#1A73E8","#1A73E8","#DADCE0","#DADCE0"].map((color,index)=><div key={index} className="flex flex-1 items-center"><span className="h-3 w-3 rounded-full" style={{backgroundColor:color}} />{index<3&&<span className="h-px flex-1 bg-[#DADCE0]" />}</div>)}</div><div className="mt-3 grid grid-cols-4 gap-1 text-[9px] text-[#80868B]"><span>Discover</span><span>Design</span><span>Build</span><span>Launch</span></div></div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-5 -left-2 hidden rounded-xl border border-[#DADCE0] bg-white px-5 py-4 shadow-[0_8px_28px_rgba(60,64,67,0.12)] sm:block sm:-left-8"><p className="text-[10px] font-semibold text-[#5F6368]">LEGIT CREATIONS</p><p className="mt-1 text-sm font-semibold text-[#202124]">From concept to launch.</p></div>
              </div>
            </div>
          </section>

          <section className="bg-[#F8F9FA] py-24 sm:py-32 lg:py-36">
            <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16">
              <div><p className="mb-6 text-xs font-semibold tracking-[0.08em] text-[#1A73E8]">02 / The opportunity</p><h2 className="font-brand text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.02] tracking-[-0.065em]">Good ideas deserve <span className="text-[#1A73E8]">better execution.</span></h2></div>
              <div className="flex flex-col justify-end"><p className="max-w-2xl text-xl leading-[1.6] tracking-[-0.02em] text-[#3C4043] sm:text-2xl">A digital product should make something easier, clearer or more useful. We bring the thinking and the engineering together to turn business requirements into dependable digital experiences.</p>
                <ul className="mt-12 divide-y divide-[#DADCE0] border-y border-[#DADCE0]">{service.painPoints.map((point,index)=><li key={point} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5 text-sm leading-[1.8] text-[#5F6368] sm:text-base"><span className="font-semibold tabular-nums text-[#1A73E8]">0{index+1}</span><span>{point}</span></li>)}</ul>
              </div>
            </div>
          </section>

          <section className="bg-white py-24 sm:py-32 lg:py-36">
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
              <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end"><div><p className="mb-6 text-xs font-semibold tracking-[0.08em] text-[#1A73E8]">03 / What we engineer</p><h2 className="max-w-3xl font-brand text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.02] tracking-[-0.065em]">From first sketch to <span className="text-[#1A73E8]">real-world release.</span></h2></div><p className="max-w-xl text-base leading-[1.85] text-[#5F6368] sm:text-lg">A connected process, not disconnected hand-offs. Each stage gives the next one a clearer direction.</p></div>
              <div className="border-t border-[#DADCE0]">{service.deliverables.map((item,index)=><article key={item.title} className="grid gap-5 border-b border-[#DADCE0] py-8 transition-colors hover:bg-[#F8F9FA] sm:py-10 md:grid-cols-[5rem_0.8fr_1.2fr] md:gap-8"><p className="font-mono text-sm text-[#1A73E8]">0{index+1}</p><h3 className="max-w-md font-brand text-2xl leading-tight tracking-[-0.04em] text-[#202124] sm:text-3xl">{item.title}</h3><p className="max-w-2xl text-sm leading-[1.85] text-[#5F6368] sm:text-base">{item.description}</p></article>)}</div>
            </div>
          </section>

          <section className="bg-[#F8F9FA] py-24 sm:py-32 lg:py-36">
            <div className="mx-auto grid w-full max-w-[1440px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16">
              <div><p className="mb-6 text-xs font-semibold tracking-[0.08em] text-[#1A73E8]">04 / How we work</p><h2 className="font-brand text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.02] tracking-[-0.065em]">Clarity at every <span className="text-[#1A73E8]">stage.</span></h2><p className="mt-6 max-w-md text-base leading-[1.8] text-[#5F6368]">A thoughtful process keeps decisions visible and delivery moving in the right direction.</p></div>
              <ol className="border-t border-[#DADCE0]">{service.processSteps.map((step,index)=><li key={step.title} className="grid gap-3 border-b border-[#DADCE0] py-7 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:py-8"><span className="text-sm font-semibold tabular-nums text-[#1A73E8]">0{index+1}</span><div><h3 className="font-brand text-2xl tracking-[-0.035em] text-[#202124] sm:text-3xl">{step.title}</h3><p className="mt-3 max-w-2xl text-sm leading-[1.85] text-[#5F6368] sm:text-base">{step.description}</p></div></li>)}</ol>
            </div>
          </section>

          <section className="bg-white py-24 sm:py-32 lg:py-36">
            <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-16">
              <div><p className="mb-6 text-xs font-semibold tracking-[0.08em] text-[#1A73E8]">05 / Useful to know</p><h2 className="font-brand text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.065em]">Questions, <span className="text-[#1A73E8]">answered.</span></h2></div>
              <div className="border-t border-[#DADCE0]">{service.faqs.map(faq=><details key={faq.question} className="group border-b border-[#DADCE0] py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-brand text-lg leading-snug tracking-[-0.02em] text-[#202124] sm:text-xl"><span>{faq.question}</span><span aria-hidden="true" className="text-2xl font-light text-[#1A73E8] transition-transform duration-300 group-open:rotate-45">+</span></summary><p className="max-w-3xl pt-5 pr-8 text-sm leading-[1.85] text-[#5F6368] sm:text-base">{faq.answer}</p></details>)}</div>
            </div>
          </section>

          <section className="border-t border-[#DADCE0] bg-[#F8F9FA] py-24 sm:py-32 lg:py-36">
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16"><p className="mb-8 text-xs font-semibold tracking-[0.08em] text-[#1A73E8]">06 / Start a conversation</p><h2 className="max-w-5xl font-brand text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.96] tracking-[-0.07em] text-[#202124]">Let’s make your next idea <span className="text-[#1A73E8]">work.</span></h2>
              <div className="mt-14 flex flex-col gap-8 border-t border-[#DADCE0] pt-8 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-semibold text-[#5F6368]">{BRAND.legalName}</p><a href={"mailto:" + SERVICE_CONTACT.email} className="mt-3 inline-block text-sm text-[#5F6368] transition-colors hover:text-[#1A73E8]">{SERVICE_CONTACT.email}</a></div><Link href={SERVICE_CONTACT.href + "?service=" + service.slug} className="group inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#1A73E8] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#1558B0]">Discuss your project <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div>
            </div>
          </section>
        </main>
      </>
    );
  }

  if (isCommerce) {
    return (
      <main className="commerce-page min-h-screen overflow-hidden bg-[#F5F6F8] text-[#111318]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[1440px] items-center gap-2 px-5 py-5 text-[11px] uppercase tracking-[0.14em] text-[#111318]/55 sm:px-10">
          <Link href="/services" className="hover:text-[#111318]">Services</Link>
          <ChevronRight aria-hidden="true" className="h-3 w-3" />
          <span aria-current="page">Commerce Solutions</span>
        </nav>

        <section className="relative isolate min-h-[690px] overflow-hidden bg-[#F5F6F8] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:min-h-[760px] lg:px-16">
          <div aria-hidden="true" className="absolute -right-40 top-0 -z-10 h-[620px] w-[620px] rounded-full bg-[#DCE7FF] blur-[2px]" />
          <div aria-hidden="true" className="absolute right-[9%] top-[16%] -z-10 h-[420px] w-[420px] rounded-full border border-[#111318]/10" />
          <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative z-10 max-w-2xl">
              <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111318]/60">LGC / Commerce infrastructure</p>
              <h1 className="font-brand text-[clamp(3.4rem,7.8vw,7.8rem)] leading-[0.92] tracking-[-0.075em]">Commerce that <span className="block">moves <span className="underline decoration-[#DCE7FF] decoration-[0.18em] underline-offset-[0.12em]">business.</span></span></h1>
              <p className="mt-8 max-w-xl text-lg leading-[1.7] text-[#111318]/70 sm:text-xl">{service.summary}</p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link href={`${SERVICE_CONTACT.href}?service=${service.slug}`} className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-[#111318] px-7 text-sm font-semibold text-[#F5F6F8] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111318]">Build your commerce system <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                <Link href="#commerce-capabilities" className="text-sm font-semibold underline decoration-[#111318]/30 underline-offset-4 hover:decoration-[#111318]">Explore capabilities</Link>
              </div>
              <p className="mt-12 text-xs uppercase tracking-[0.16em] text-[#111318]/45">Strategy · Storefront · Conversion · Operations</p>
            </div>

            <div className="relative mx-auto w-full max-w-[720px]">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#DCE7FF] p-3 shadow-[0_40px_100px_rgba(17,19,24,0.16)] sm:p-5">
                <div className="overflow-hidden rounded-[1.4rem] bg-[#F5F6F8]">
                  <div className="flex items-center justify-between border-b border-[#111318]/10 px-5 py-4">
                    <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#111318]"/><span className="text-xs font-bold tracking-tight">MERCHANT / OVERVIEW</span></div>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#111318]/45">Live workspace</span>
                  </div>
                  <div className="grid grid-cols-[1fr_auto] gap-4 p-5 sm:p-7">
                    <div><p className="text-xs text-[#111318]/55">Total sales</p><p className="mt-2 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">₦8.42m</p><p className="mt-2 text-xs text-[#111318]/55">Illustrative storefront dashboard</p></div>
                    <div className="self-start rounded-full bg-[#DCE7FF] px-3 py-2 text-[10px] font-semibold">+18.6%</div>
                  </div>
                  <div className="px-5 pb-6 sm:px-7">
                    <div className="flex h-36 items-end gap-2 border-b border-[#111318]/10 pb-2 sm:h-48">{[34,48,42,62,55,78,66,92,73,100,83,96].map((h,i)=><div key={i} className="flex-1 rounded-t-md bg-[#111318]" style={{height:`${h}%`,opacity:0.28+(i/12)*0.65}} />)}</div>
                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div><p className="text-[10px] uppercase text-[#111318]/45">Orders</p><p className="mt-1 text-xl font-semibold">1,284</p></div>
                      <div><p className="text-[10px] uppercase text-[#111318]/45">Conversion</p><p className="mt-1 text-xl font-semibold">3.8%</p></div>
                      <div><p className="text-[10px] uppercase text-[#111318]/45">AOV</p><p className="mt-1 text-xl font-semibold">₦6.5k</p></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-7 -left-3 rounded-2xl bg-[#111318] px-5 py-4 text-[#F5F6F8] shadow-xl sm:-left-8"><p className="text-[10px] uppercase tracking-[0.14em] text-[#F5F6F8]/55">Designed around</p><p className="mt-1 text-lg font-semibold">More than a storefront.</p></div>
            </div>
          </div>
        </section>

        <section className="bg-[#111318] px-5 py-20 text-[#F5F6F8] sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div><p className="text-[11px] uppercase tracking-[0.2em] text-[#DCE7FF]/65">Commerce, connected</p><h2 className="mt-6 max-w-xl font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-6xl">Your store is only one part of the system.</h2></div>
            <div className="grid gap-8 sm:grid-cols-2">
              {service.painPoints.slice(0,4).map((point,i)=><div key={point} className="border-t border-[#F5F6F8]/20 pt-5"><p className="text-xs text-[#DCE7FF]/60">0{i+1}</p><p className="mt-4 text-lg leading-relaxed text-[#F5F6F8]/85">{point}</p></div>)}
            </div>
          </div>
        </section>

        <section id="commerce-capabilities" className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111318]/50">The commerce stack</p>
            <h2 className="mt-5 max-w-3xl font-brand text-4xl leading-[1.04] tracking-[-0.055em] sm:text-6xl">Everything your customers touch. Everything your team runs.</h2>
            <div className="mt-16 divide-y divide-[#111318]/15 border-y border-[#111318]/15">
              {service.deliverables.map((item,index)=><article key={item.title} className="grid gap-4 py-8 sm:grid-cols-[100px_0.8fr_1.2fr] sm:items-start sm:py-10"><p className="text-sm text-[#111318]/40">0{index+1} /</p><h3 className="font-brand text-2xl leading-tight tracking-[-0.035em] sm:text-3xl">{item.title}</h3><p className="max-w-2xl text-base leading-[1.75] text-[#111318]/65">{item.description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#DCE7FF] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111318]/55">Built to convert</p><h2 className="mt-5 max-w-2xl font-brand text-4xl leading-[1.02] tracking-[-0.055em] sm:text-6xl">A smoother path from discovery to checkout.</h2><p className="mt-7 max-w-xl text-lg leading-[1.7] text-[#111318]/70">We shape the shopping journey around clarity, speed and trust—so customers can find what they need and complete their purchase without friction.</p></div>
            <div className="relative border-y border-[#111318]/20 py-7">
              {["Discover products","Understand the offer","Choose with confidence","Checkout and return"].map((item,i)=><div key={item} className="flex items-center justify-between gap-4 border-b border-[#111318]/15 py-5 last:border-0"><div className="flex items-center gap-5"><span className="text-xs text-[#111318]/45">0{i+1}</span><span className="text-lg font-medium sm:text-xl">{item}</span></div><ArrowRight className="h-5 w-5" /></div>)}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-[11px] uppercase tracking-[0.2em] text-[#111318]/50">How we work</p><h2 className="mt-5 font-brand text-4xl leading-tight tracking-[-0.05em] sm:text-5xl">From business need to a better way to sell.</h2></div><div className="divide-y divide-[#111318]/15 border-y border-[#111318]/15">{service.processSteps.map((step,i)=><div key={step.title} className="grid gap-3 py-6 sm:grid-cols-[70px_0.7fr_1.3fr]"><span className="text-xs text-[#111318]/45">0{i+1}</span><h3 className="text-lg font-semibold">{step.title}</h3><p className="leading-relaxed text-[#111318]/65">{step.description}</p></div>)}</div></div>
          </div>
        </section>

        <section className="bg-[#111318] px-5 py-20 text-[#F5F6F8] sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_0.8fr]">
            <div><p className="text-[11px] uppercase tracking-[0.2em] text-[#DCE7FF]/60">Questions, answered</p><h2 className="mt-5 font-brand text-4xl leading-tight tracking-[-0.05em] sm:text-5xl">Before we build your next commerce system.</h2></div>
            <div className="divide-y divide-[#F5F6F8]/20 border-y border-[#F5F6F8]/20">{service.faqs.map((faq)=><details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium marker:content-none">{faq.question}<span className="text-2xl font-light text-[#DCE7FF] transition-transform group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-4 leading-[1.75] text-[#F5F6F8]/65">{faq.answer}</p></details>)}</div>
          </div>
        </section>

        <section className="bg-[#DCE7FF] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1440px]"><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111318]/55">{BRAND.legalName} / Commerce Solutions</p><h2 className="mt-7 max-w-5xl font-brand text-[clamp(3rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.07em]">Ready to make commerce work harder?</h2><div className="mt-10 flex flex-wrap items-center gap-6"><Link href={`${SERVICE_CONTACT.href}?service=${service.slug}`} className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-[#111318] px-7 text-sm font-semibold text-[#F5F6F8] transition-transform hover:-translate-y-1">Talk to our team <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link><a href={`mailto:${SERVICE_CONTACT.email}`} className="text-sm font-medium underline underline-offset-4">{SERVICE_CONTACT.email}</a></div></div>
        </section>
      </main>
    );
  }

  return (
    <main className={isCommerce ? "commerce-page min-h-screen bg-[#F5F6F8] text-[#111318]" : "min-h-screen bg-[#F1EEE9] text-[#290F05]"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-8 sm:px-8 sm:pb-28 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#947B6D]">
          <Link href="/services" className="transition-colors hover:text-[#A76536]">
            Services
          </Link>
          <ChevronRight aria-hidden="true" className="h-3 w-3" />
          <span aria-current="page" className="text-[#634B3F]">{service.title}</span>
        </nav>

        <header className={`relative overflow-hidden rounded-[1.5rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20 ${isCommerce ? "bg-white shadow-[0_24px_60px_rgba(0,0,0,0.10)]" : "bg-[#EAE3DB]"}`}>
          <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#B98255]/20 sm:h-96 sm:w-96" />
          <div className="relative max-w-4xl">
            <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#946C00] sm:text-xs">
              <span aria-hidden="true" className="h-px w-7 bg-current" />
              {service.number} / {service.eyebrow}
            </p>
            <h1 className="max-w-4xl font-brand text-[clamp(2.8rem,7vw,6.5rem)] font-normal leading-[1.04] tracking-[-0.055em] text-[#17100D]">
              {titleWords.join(" ")}{" "}
              <span className="font-[Georgia,Times_New_Roman,serif] font-medium italic text-[#D98A41]">
                {finalTitleWord}
              </span>
            </h1>
            <p className="mt-7 max-w-3xl font-brand text-xl leading-snug text-[#8A6048] sm:text-2xl lg:text-3xl">
              {service.outcomeHeadline}
            </p>
            <p className="mt-5 max-w-2xl text-[length:var(--type-body)] leading-[1.75] text-[#634B3F]">
              {service.summary}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`${SERVICE_CONTACT.href}?service=${service.slug}`}
                className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] ${isCommerce ? "border border-[#111318]/20 bg-[#DCE7FF] shadow-[0_12px_30px_rgba(17,19,24,0.12)] hover:bg-[#F5F6F8]" : "bg-[#290F05] text-[#F1EEE9] hover:bg-[#543426]"}`}
              >
                Discuss your project
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#D8CBBF] bg-[#F1EEE9]/70 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#44291D] transition-colors hover:border-[#A76536] hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]"
              >
                Explore all services
              </Link>
            </div>
          </div>
        </header>

        <section aria-labelledby="challenge-heading" className="border-b border-[#D8CBBF] py-16 sm:py-20">
          <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">01 / The challenge</p>
              <h2 id="challenge-heading" className="max-w-sm font-brand text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
                Where progress gets held back.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.painPoints.map((point) => (
                <li key={point} className={`flex gap-3 rounded-xl border border-[#E0D6CC] p-5 text-[length:var(--type-body)] leading-[1.65] ${isCommerce ? "bg-white shadow-[0_18px_45px_rgba(0,0,0,0.09)]" : "bg-[#F7F4F0]"}`}>
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#E9DED2] text-[#A76536]">
                    <Check aria-hidden="true" className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="deliverables-heading" className="border-b border-[#D8CBBF] py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">02 / What we deliver</p>
            <h2 id="deliverables-heading" className="font-brand text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Practical work, shaped around the outcome.
            </h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {service.deliverables.map((item, index) => (
              <article key={item.title} className={`rounded-xl border border-[#E0D6CC] p-6 sm:p-7 ${isCommerce ? "bg-white shadow-[0_18px_45px_rgba(0,0,0,0.09)] transition-shadow hover:shadow-[0_26px_60px_rgba(0,0,0,0.14)]" : "bg-[#F7F4F0]"}`}>
                <p className="text-[10px] font-semibold tabular-nums tracking-[0.15em] text-[#A76536]">0{index + 1}</p>
                <h3 className="mt-5 font-brand text-xl leading-snug text-[#290F05]">{item.title}</h3>
                <p className="mt-3 text-[length:var(--type-body)] leading-[1.75] text-[#765D50]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-heading" className="border-b border-[#D8CBBF] py-16 sm:py-20">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">03 / Our approach</p>
          <h2 id="process-heading" className="max-w-xl font-brand text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
            A clear path from first conversation to handover.
          </h2>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, index) => (
              <li key={step.title} className={`rounded-xl border border-[#E0D6CC] p-5 sm:p-6 ${isCommerce ? "bg-white shadow-[0_18px_45px_rgba(0,0,0,0.09)]" : "bg-[#EAE3DB]"}`}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A76536]">Step 0{index + 1}</p>
                <h3 className="mt-5 font-brand text-lg leading-snug text-[#290F05]">{step.title}</h3>
                <p className="mt-3 text-[length:var(--type-body)] leading-[1.65] text-[#765D50]">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Company information" className="border-b border-[#D8CBBF] py-8">
          <div className={`flex flex-col gap-3 rounded-xl border border-[#D8CBBF] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${isCommerce ? "bg-white shadow-[0_18px_45px_rgba(0,0,0,0.09)]" : "bg-[#EAE3DB]"}`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#44291D]">{SERVICE_CONTACT.companyName}</p>
              {SERVICE_CONTACT.registrationNumber ? (
                <p className="mt-1 text-xs text-[#765D50]">RC {SERVICE_CONTACT.registrationNumber}</p>
              ) : null}
            </div>
            <a href={`mailto:${SERVICE_CONTACT.email}`} className="text-sm font-medium text-[#8A6048] underline decoration-[#B98255]/50 underline-offset-4 hover:text-[#290F05]">
              {SERVICE_CONTACT.email}
            </a>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A76536]">04 / Helpful details</p>
            <h2 id="faq-heading" className="font-brand text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Common questions.
            </h2>
          </div>
          <div className="mt-8 divide-y divide-[#D8CBBF] border-y border-[#D8CBBF]">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-sm font-semibold text-[#44291D] marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]">
                  {faq.question}
                  <span aria-hidden="true" className="font-light text-xl text-[#A76536] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pt-4 pr-8 text-[length:var(--type-body)] leading-[1.75] text-[#765D50]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="service-cta-heading" className="pt-16 sm:pt-20">
          <div className="max-w-4xl py-5 sm:py-8">
            <p className="mb-8 flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[#8A6D5C] sm:mb-10">
              <span>{BRAND.legalName}</span>
              <span aria-hidden="true" className="flex items-center gap-2 text-[#B99A85]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B99A85]" />
                <span className="h-px w-8 bg-[#B99A85] sm:w-10" />
              </span>
            </p>

            <h2
              id="service-cta-heading"
              className="max-w-4xl font-brand text-[clamp(2.65rem,7.2vw,5.6rem)] leading-[0.99] tracking-[-0.06em] text-[#290F05]"
            >
              Have something in mind? Let’s make it work.
            </h2>

            <div className="mt-12 sm:mt-14">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#44291D]">
                Get a quote
              </p>
              <Link
                href={`${SERVICE_CONTACT.href}?service=${service.slug}`}
                className="group inline-flex w-fit items-center gap-2 border-b border-[#44291D] pb-1 text-[1.65rem] leading-tight tracking-[-0.04em] text-[#290F05] transition-colors hover:border-[#A76536] hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] sm:text-[2rem]"
              >
                Get a quote
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-6 sm:w-6"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
