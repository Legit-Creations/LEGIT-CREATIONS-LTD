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

  const safeJsonLd = JSON.stringify(serviceJsonLd).replace(/</g, "\\\\u003c");

  if (service.slug === "digital-product-engineering") {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
        <main className="overflow-hidden bg-[#F7F8FC] text-[#101321]">
          <nav aria-label="Breadcrumb" className="mx-auto flex w-full max-w-[1440px] items-center gap-2 px-6 pb-7 pt-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/50 sm:px-10 lg:px-16">
            <Link href="/services" className="hover:text-[#E32636]">Services</Link><ChevronRight aria-hidden="true" className="h-3 w-3" /><span aria-current="page" className="text-black">Digital Product Engineering</span>
          </nav>
          <section className="relative isolate flex min-h-[690px] w-full items-center overflow-hidden bg-[linear-gradient(118deg,#10172E_0%,#172D61_43%,#39245D_72%,#171322_100%)] text-white sm:min-h-[760px]">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(255,67,100,0.52),transparent_38%),radial-gradient(ellipse_at_82%_12%,rgba(61,130,255,0.58),transparent_40%),radial-gradient(ellipse_at_58%_68%,rgba(133,91,255,0.24),transparent_42%)]" />
            <div aria-hidden="true" className="absolute -right-32 top-12 h-[34rem] w-[34rem] rounded-full border border-white/10 motion-safe:animate-[spin_70s_linear_infinite] sm:h-[48rem] sm:w-[48rem]" />
            <div aria-hidden="true" className="absolute -right-16 top-28 h-[27rem] w-[27rem] rounded-full border border-[#E32636]/30 motion-safe:animate-[spin_55s_linear_infinite_reverse] sm:h-[39rem] sm:w-[39rem]" />
            <div aria-hidden="true" className="absolute right-[12%] top-[24%] h-40 w-40 rounded-full bg-[#235BDC]/30 blur-3xl sm:h-64 sm:w-64" />
            <div aria-hidden="true" className="absolute bottom-[10%] left-[22%] h-36 w-36 rounded-full bg-[#E32636]/25 blur-3xl sm:h-56 sm:w-56" />
            <div className="relative mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
              <p className="mb-9 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/65 sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#E32636]" />01 / Design, engineering & delivery</p>
              <h1 className="max-w-6xl font-brand text-[clamp(3.6rem,10.5vw,10rem)] leading-[0.88] tracking-[-0.075em]">Ideas into<span className="block text-[#F5F7FA]"><span className="text-[#E32636]"> digital</span> products.</span></h1>
              <p className="mt-7 max-w-3xl font-brand text-xl leading-snug text-white/85 sm:text-2xl">{service.outcomeHeadline}</p>
              <div className="mt-12 grid gap-8 border-t border-white/20 pt-7 md:grid-cols-[1fr_auto] md:items-end">
                <p className="max-w-2xl text-base leading-[1.8] text-white/70 sm:text-lg">{service.summary}</p>
                <Link href={SERVICE_CONTACT.href + "?service=" + service.slug} className="group inline-flex w-fit items-center gap-4 border-b border-[#E32636] pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#E32636]">Build with us<ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </div>
              <p className="mt-20 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{BRAND.legalName}<span className="mx-2 text-[#E32636]">/</span>Efficiency is the product.</p>
            </div>
          </section>
          <section className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#FBFCFF_0%,#F1F4FB_52%,#FFF5F6_100%)] py-24 sm:py-32 lg:py-40">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#FF6F8D]/14 blur-[100px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#6C83F6]/16 blur-[110px]" />
            <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16">
              <div><p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#E32636]">02 / The opportunity</p><h2 className="font-brand text-[clamp(2.8rem,6vw,6.2rem)] leading-[0.96] tracking-[-0.065em]">Good ideas deserve <span className="bg-gradient-to-r from-[#315FE8] via-[#7658D6] to-[#E24C78] bg-clip-text text-transparent">better execution.</span></h2></div>
              <div className="flex flex-col justify-end"><p className="max-w-2xl text-xl leading-[1.55] tracking-[-0.025em] text-black/75 sm:text-2xl">A digital product should make something easier, clearer or more useful. We bring the thinking and the engineering together to turn business requirements into dependable digital experiences.</p>
                <ul className="mt-12 space-y-7">{service.painPoints.map((point, index) => <li key={point} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-black/15 pt-5 text-sm leading-[1.75] text-black/70 sm:text-base"><span className="font-semibold tabular-nums text-[#235BDC]">0{index + 1}</span><span>{point}</span></li>)}</ul>
              </div>
            </div>
          </section>
          <section className="relative w-full overflow-hidden bg-[linear-gradient(125deg,#E9EFFB_0%,#F3F0FA_48%,#FCEEF1_100%)] py-24 sm:py-32 lg:py-40">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#8D7CF6]/20 blur-[100px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-[#FF7891]/20 blur-[100px]" />
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
              <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end"><div><p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#235BDC]">03 / What we engineer</p><h2 className="max-w-3xl font-brand text-[clamp(2.8rem,6vw,6rem)] leading-[0.96] tracking-[-0.065em]">From first sketch to <span className="text-[#E32636]">real-world release.</span></h2></div><p className="max-w-xl text-base leading-[1.8] text-black/65 sm:text-lg">A connected process, not disconnected hand-offs. Each stage gives the next one a clearer direction.</p></div>
              <div className="border-t border-black/20">{service.deliverables.map((item, index) => <article key={item.title} className="group grid gap-5 border-b border-black/20 py-8 transition-all duration-500 hover:bg-white/45 sm:py-10 md:grid-cols-[5rem_0.8fr_1.2fr] md:gap-8"><p className="font-brand text-2xl tracking-[-0.05em] text-[#235BDC]">0{index + 1}</p><h3 className="max-w-md font-brand text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">{item.title}</h3><p className="max-w-2xl text-sm leading-[1.8] text-black/65 sm:text-base">{item.description}</p></article>)}</div>
            </div>
          </section>
          <section className="relative w-full overflow-hidden bg-[linear-gradient(112deg,#244BC7_0%,#4257D5_38%,#7047C8_70%,#B43C83_100%)] py-24 text-white sm:py-32 lg:py-40">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(102,220,255,0.22),transparent_38%),radial-gradient(ellipse_at_88%_10%,rgba(255,127,171,0.28),transparent_42%)]" />
            <div aria-hidden="true" className="absolute -right-24 -top-36 h-[34rem] w-[34rem] rounded-full border border-white/25 shadow-[0_0_100px_rgba(190,180,255,0.2)] sm:h-[48rem] sm:w-[48rem]" />
            <div className="relative mx-auto grid w-full max-w-[1440px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16">
              <div><p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">04 / How we work</p><h2 className="font-brand text-[clamp(2.8rem,6vw,6rem)] leading-[0.96] tracking-[-0.065em]">Clarity at every <span className="bg-gradient-to-r from-[#C6D6FF] via-[#E6C9FF] to-[#FFC5D0] bg-clip-text text-transparent">stage.</span></h2></div>
              <ol className="border-t border-white/30">{service.processSteps.map((step, index) => <li key={step.title} className="grid gap-3 border-b border-white/30 py-7 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:py-8"><span className="text-sm font-semibold tabular-nums text-white/60">0{index + 1}</span><div><h3 className="font-brand text-2xl tracking-[-0.035em] sm:text-3xl">{step.title}</h3><p className="mt-3 max-w-2xl text-sm leading-[1.8] text-white/75 sm:text-base">{step.description}</p></div></li>)}</ol>
            </div>
          </section>
          <section className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#FBFCFF_0%,#F0F4FB_58%,#FFF5F6_100%)] py-24 sm:py-32 lg:py-36">
            <div aria-hidden="true" className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-[#7A8FF5]/15 blur-[90px]" />
            <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-16">
              <div><p className="mb-6 text-[10px] font-bold uppercase tracking-[0.22em] text-[#E32636]">05 / Useful to know</p><h2 className="font-brand text-[clamp(2.8rem,5vw,5rem)] leading-[0.96] tracking-[-0.065em]">Questions, <span className="text-[#235BDC]">answered.</span></h2></div>
              <div className="border-t border-black/20">{service.faqs.map((faq) => <details key={faq.question} className="group border-b border-black/20 py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-brand text-lg leading-snug tracking-[-0.02em] sm:text-xl"><span>{faq.question}</span><span aria-hidden="true" className="text-2xl font-light text-[#E32636] transition-transform duration-300 group-open:rotate-45">+</span></summary><p className="max-w-3xl pt-5 pr-8 text-sm leading-[1.85] text-black/65 sm:text-base">{faq.answer}</p></details>)}</div>
            </div>
          </section>
          <section className="relative w-full overflow-hidden bg-[linear-gradient(120deg,#10162C_0%,#171B38_48%,#27172F_100%)] py-24 text-white sm:py-32 lg:py-40">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_100%,rgba(69,119,255,0.48),transparent_44%),radial-gradient(ellipse_at_0%_0%,rgba(255,77,117,0.38),transparent_42%),radial-gradient(ellipse_at_52%_45%,rgba(139,91,231,0.16),transparent_50%)]" />
            <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16"><p className="mb-8 text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">06 / Start a conversation</p><h2 className="max-w-5xl font-brand text-[clamp(3.2rem,8vw,8rem)] leading-[0.9] tracking-[-0.07em]">Let’s make your next idea <span className="text-[#E32636]">work.</span></h2>
              <div className="mt-14 flex flex-col gap-8 border-t border-white/20 pt-8 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/55">{BRAND.legalName}</p><a href={"mailto:" + SERVICE_CONTACT.email} className="mt-3 inline-block text-sm text-white/75 transition-colors hover:text-white">{SERVICE_CONTACT.email}</a></div><Link href={SERVICE_CONTACT.href + "?service=" + service.slug} className="group inline-flex w-fit items-center gap-4 border-b border-[#E32636] pb-3 text-sm font-semibold uppercase tracking-[0.15em] transition-colors hover:text-[#F4B7BE]">Discuss your project<ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" /></Link></div>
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
