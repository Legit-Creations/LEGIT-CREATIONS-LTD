import Link from "next/link";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";
import { SERVICES, SERVICE_CONTACT } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F3F0EB] text-[#24150F]">
      <section className="px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12 lg:px-12 lg:pt-16">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] bg-[#EAE2D8] px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[760px] lg:px-20 lg:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-52 h-[34rem] w-[34rem] rounded-full border border-[#B98255]/25 sm:h-[48rem] sm:w-[48rem]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-[25rem] left-[8%] h-[38rem] w-[38rem] rounded-full border border-[#B98255]/20" />
          <div aria-hidden="true" className="pointer-events-none absolute right-[12%] top-[18%] hidden h-24 w-24 rounded-full border border-[#B98255]/20 lg:block" />
          <div className="relative z-10 max-w-[940px]">
            <p className="mb-10 inline-flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#946C00] sm:text-xs"><span aria-hidden="true" className="h-px w-10 bg-current" />What we do at Legit Creations</p>
            <h1 className="max-w-[980px] font-brand text-[clamp(3.2rem,8vw,8.2rem)] font-normal leading-[0.98] tracking-[-0.075em] text-[#17100D]">
              Thoughtful technology.
              <span className="mt-1 block"><span className="font-[Georgia,Times_New_Roman,serif] font-medium italic tracking-[-0.08em]">Meaningful</span>{" "}<span className="font-brand text-[#D98A41]">outcomes.</span></span>
            </h1>
            <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <p className="max-w-[680px] text-base leading-[1.85] text-[#634B3F] sm:text-xl sm:leading-[1.8]">We turn business requirements into useful digital products, connected commerce experiences and intelligent systems — with practical thinking behind every build.</p>
              <Link href={SERVICE_CONTACT.href} className="group inline-flex min-h-14 w-fit items-center gap-7 rounded-full bg-[#290F05] px-7 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F3F0EB] transition-colors duration-300 hover:bg-[#543426] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]">Get a quote<ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" /></Link>
            </div>
          </div>
          <div className="relative z-10 mt-16 flex items-center justify-between border-t border-[#B98255]/25 pt-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8D6D5B] sm:mt-24">
            <span>Digital products / Commerce / Intelligent systems</span>
            <a href="#capabilities" className="hidden items-center gap-2 transition-colors hover:text-[#290F05] sm:inline-flex">Explore capabilities <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" /></a>
            <span className="sm:hidden">Scroll to explore ↓</span>
          </div>
        </div>
      </section>

      <section id="capabilities" aria-labelledby="services-list-heading" className="px-5 pb-20 pt-8 sm:px-8 sm:pb-28 lg:px-12 lg:pt-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 border-b border-[#D8CBBF] pb-10 md:grid-cols-[0.9fr_1.1fr] md:items-end lg:pb-14">
            <div><p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A76536] sm:text-xs">Our capabilities</p><h2 id="services-list-heading" className="max-w-2xl font-brand text-[clamp(2.5rem,5.5vw,5.2rem)] leading-[1.02] tracking-[-0.06em] text-[#290F05]">Explore our services<span className="text-[#D98A41]">.</span></h2></div>
            <p className="max-w-[560px] text-base leading-[1.8] text-[#765D50] sm:justify-self-end sm:text-lg">Three connected areas of work, each designed to solve a different part of your digital and operational challenges.</p>
          </div>
          <div className="divide-y divide-[#D8CBBF]">
            {SERVICES.map((service) => (
              <article key={service.slug} className="group grid gap-8 py-10 sm:py-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:py-20">
                <div className="flex flex-row items-start justify-between gap-6 lg:flex-col lg:justify-between">
                  <span className="font-brand text-[clamp(3.5rem,7vw,6.5rem)] leading-none tracking-[-0.08em] text-[#C7B6A8] transition-colors duration-500 group-hover:text-[#D98A41]">{service.number}</span>
                  <span className="mt-2 inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#9A7865] sm:text-[10px] lg:mt-0"><span className="h-px w-7 bg-[#B98255]" />{service.eyebrow}</span>
                </div>
                <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
                  <div>
                    <h3 className="max-w-[760px] font-brand text-[clamp(2rem,4.2vw,4rem)] leading-[1.04] tracking-[-0.05em] text-[#290F05]">{service.title}</h3>
                    <p className="mt-5 max-w-[720px] text-lg font-medium leading-[1.65] text-[#8A6048] sm:text-xl">{service.outcomeHeadline}</p>
                    <p className="mt-5 max-w-[760px] text-sm leading-[1.9] text-[#765D50] sm:text-base">{service.summary}</p>
                  </div>
                  <Link href={`/services/${service.slug}`} className="group/link inline-flex min-h-12 w-fit shrink-0 items-center gap-3 border-b border-[#B98255]/60 pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#44291D] transition-colors duration-300 hover:border-[#A76536] hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]" aria-label={`Explore ${service.title}`}>Explore service<MoveUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[1.75rem] bg-[#2A1006] px-6 py-12 text-[#F3F0EB] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-44 h-[30rem] w-[30rem] rounded-full border border-[#D98A41]/20 sm:h-[42rem] sm:w-[42rem]" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-[850px]"><p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D98A41] sm:text-xs">Start a conversation</p><h2 className="font-brand text-[clamp(2.4rem,5.2vw,5rem)] leading-[1.02] tracking-[-0.06em]">Have a challenge in mind?<span className="block font-[Georgia,Times_New_Roman,serif] font-medium italic text-[#D98A41]">Let’s make it work.</span></h2><p className="mt-6 max-w-2xl text-sm leading-[1.85] text-[#E4D5CB]/75 sm:text-base">Tell us what you are trying to achieve. We will help you identify a practical way forward.</p></div>
            <Link href={SERVICE_CONTACT.href} className="group inline-flex min-h-14 w-fit shrink-0 items-center gap-6 rounded-full bg-[#F3F0EB] px-7 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#290F05] transition-colors duration-300 hover:bg-[#D98A41] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3F0EB]">{SERVICE_CONTACT.href === "/contact" ? "Get a quote" : "Contact us"}<ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
