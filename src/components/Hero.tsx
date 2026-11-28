'use client';

import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="hero"
      aria-label="Legit Creations introduction"
      className="relative isolate flex min-h-[calc(100svh-var(--lgc-header-height,113px))] w-full overflow-hidden bg-[#F1EEE9] pt-[calc(var(--lgc-header-height,113px)+18px)] text-[#290F05] sm:pt-[calc(var(--lgc-header-height,113px)+28px)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#D98A41]/[0.075] blur-[90px]" />
        <div className="absolute -bottom-64 -left-40 h-[34rem] w-[34rem] rounded-full bg-[#A76536]/[0.055] blur-[100px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[#290F05]/[0.08]" />
      </div>

      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-2 px-5 pb-7 sm:px-8 sm:pb-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-0 lg:px-12 xl:px-16">
        <div className="relative z-10 flex flex-col items-start pt-3 sm:pt-5 lg:py-12">
          <div className="mb-7 flex items-center gap-3 sm:mb-9">
            <span className="h-px w-8 bg-[#D98A41]" />
            <p className="m-0 font-[var(--font-inter)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#76513D] sm:text-[11px]">
              Independent digital studio
            </p>
          </div>

          <h1 className="mb-6 max-w-[700px] font-[var(--font-questrial)] text-[clamp(2.75rem,6.2vw,5.65rem)] leading-[0.99] font-normal tracking-[-0.055em] text-[#290F05]">
            Digital experiences,
            <span className="mt-1 block text-[#A76536]">engineered for what’s next.</span>
          </h1>

          <p className="mb-0 max-w-[570px] font-[var(--font-inter)] text-[clamp(0.94rem,1.35vw,1.08rem)] leading-[1.85] text-[#634B3F]">
            We turn business ideas into thoughtful digital products, commerce experiences and intelligent systems — designed to help businesses move forward.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <Link
              href="#services"
              className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-[#290F05] px-6 py-3 font-[var(--font-inter)] text-[13px] font-medium text-[#F8F4EF] transition-colors duration-200 hover:bg-[#4A281A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none"
            >
              Explore our services
              <span aria-hidden="true" className="text-base transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#290F05]/25 px-6 py-3 font-[var(--font-inter)] text-[13px] font-medium text-[#290F05] transition-colors duration-200 hover:border-[#A76536] hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41] motion-reduce:transition-none"
            >
              Start a conversation
              <span aria-hidden="true" className="text-base">↗</span>
            </Link>
          </div>

          <div className="mt-10 flex w-full max-w-[540px] flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#290F05]/15 pt-5 sm:mt-14 sm:pt-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-8 w-px bg-[#A76536]/70" />
              <div>
                <p className="m-0 font-[var(--font-inter)] text-[9px] font-medium uppercase tracking-[0.16em] text-[#8B7568]">Registered company</p>
                <p className="mt-1 mb-0 font-[var(--font-inter)] text-[12px] font-semibold tracking-[0.04em] text-[#44291D]">RC 9721319</p>
              </div>
            </div>

            <span aria-hidden="true" className="hidden h-8 w-px bg-[#290F05]/15 sm:block" />

            <nav aria-label="Social media" className="flex items-center gap-4 text-[#76513D]">
              <a href="https://whatsapp.com/channel/0029Va5ijkz2ER6oUVAaLv0e" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp channel" className="transition-colors hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[17px]"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.46h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.19-1.24-6.19-3.48-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.92-9.92a9.85 9.85 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.94 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>
              </a>
              <a href="https://x.com/legitcreations_?s=11" target="_blank" rel="noopener noreferrer" aria-label="X" className="transition-colors hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[16px]"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>
              </a>
              <a href="https://t.me/legitcreationsltd" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="transition-colors hover:text-[#A76536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D98A41]">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[17px]"><path d="m12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12c0-6.627-5.373-12-12-12zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/></svg>
              </a>
            </nav>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[680px] items-center justify-center lg:min-h-[min(76vh,760px)] lg:max-w-none">
          <div aria-hidden="true" className="pointer-events-none absolute inset-[10%] rounded-full bg-[#D8B99F]/20 blur-[70px]" />
          <Image
            src="https://6a8vioqz79gk6zhf.public.blob.vercel-storage.com/hero-abs-design.png"
            alt="Abstract 3D sculpture of interwoven copper and glass forms"
            width={1024}
            height={1024}
            sizes="(max-width: 1023px) min(92vw, 680px), 54vw"
            priority
            fetchPriority="high"
            draggable={false}
            className="relative z-[1] h-auto w-full max-w-[680px] object-contain drop-shadow-[0_24px_32px_rgba(74,40,26,0.07)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
