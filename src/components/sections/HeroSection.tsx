"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { HERO_MEDIA } from "@/data/content";
import { SITE_CONFIG } from "@/config/site";
import { SmartVideo } from "@/components/media/SmartVideo";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-stagger]", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-28 sm:pb-12"
    >
      {/* Real Midhula Farm Hut aquatic loop blended cleanly behind WebGL & typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <SmartVideo
          media={HERO_MEDIA.primaryLoop}
          mode="ambient"
          priority
          sizes="100vw"
          className="h-full w-full opacity-80"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_42%,rgba(9,13,16,0.12)_0%,rgba(9,13,16,0.52)_62%,#090D10_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090D10]/55 via-[#090D10]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090D10]/55 via-transparent to-[#090D10]" />
      </div>

      {/* Top verified location badge */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-hero-stagger
          className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#F3F5F3]/14 bg-[#090D10]/65 px-2.5 py-1 backdrop-blur-md sm:gap-2.5 sm:px-3.5 sm:py-1.5"
        >
          <Sparkles className="h-3 w-3 shrink-0 text-[#A9D84E] sm:h-3.5 sm:w-3.5" />
          <span className="truncate font-mono text-[8.5px] tracking-[0.04em] text-[#F3F5F3]/88 uppercase min-[390px]:text-[9.5px] min-[390px]:tracking-[0.08em] sm:text-[11px] sm:tracking-[0.2em]">
            {SITE_CONFIG.location} · Ornamental Fish Farm
          </span>
        </div>
      </div>

      {/* Main Editorial Display Content */}
      <div className="mx-auto my-auto w-full max-w-[1440px] px-5 py-4 sm:px-8 sm:py-10 lg:px-12">
        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1
              data-hero-stagger
              className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase sm:text-6xl md:text-7xl lg:text-[5.4rem] lg:leading-[0.94]"
            >
              BEYOND THE
              <span className="block bg-gradient-to-r from-[#F3F5F3] via-[#48CDD2] to-[#A9D84E] bg-clip-text text-transparent">
                SURFACE.
              </span>
            </h1>

            <p
              data-hero-stagger
              className="mt-4 font-display text-xl font-medium tracking-[-0.01em] text-[#F3F5F3]/92 sm:mt-5 sm:text-3xl"
            >
              A WORLD OF AQUATIC LIFE.
            </p>

            <p
              data-hero-stagger
              className="mt-4 max-w-xl text-base leading-relaxed text-[#F3F5F3]/76 sm:text-lg"
            >
              Discover vibrant freshwater guppies, platies, cichlids, crayfish,
              and ornamental shrimp raised at Midhula Farm Hut.
            </p>

            <div
              data-hero-stagger
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#journey"
                className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#D52F91] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F3F5F3] uppercase shadow-[0_10px_35px_rgba(213,47,145,0.34)] transition hover:bg-[#e1409f]"
              >
                <span>Explore Our World</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="surface-glass group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F3F5F3] uppercase transition hover:border-[#48CDD2]/60 hover:text-[#48CDD2]"
              >
                <span>Connect With Us</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Framed dark-water live fish window (visible on mobile and desktop) */}
          <div
            data-hero-stagger
            className="flex justify-center pt-1 lg:col-span-4 lg:justify-end lg:pt-0"
          >
            <div className="surface-glass w-full max-w-[230px] overflow-hidden rounded-2xl p-2 shadow-2xl sm:max-w-[300px] sm:p-2.5">
              <SmartVideo
                media={HERO_MEDIA.diveLoop}
                mode="ambient"
                priority
                sizes="(max-width: 1024px) 230px, 300px"
                className="aspect-[9/10] rounded-xl lg:aspect-[9/12]"
              />
              <div className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-[10px] tracking-[0.16em] text-[#9AA8A5] uppercase">
                <span>Midhula Farm Hut</span>
                <span className="text-[#48CDD2]">Live Habitat</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue + Editable Instagram Audience Snapshot */}
      <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#journey"
          data-hero-stagger
          className="group inline-flex min-h-[44px] items-center text-xs tracking-[0.2em] text-[#F3F5F3]/72 uppercase transition-colors hover:text-[#48CDD2]"
        >
          <span className="font-mono text-[11px]">Scroll to dive</span>
        </a>

        <div
          data-hero-stagger
          className="hidden items-center gap-6 border-l border-[#F3F5F3]/14 pl-6 sm:flex"
        >
          <div>
            <p className="font-display text-lg font-semibold text-[#F3F5F3]">
              {SITE_CONFIG.instagramStats.followers}
            </p>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#9AA8A5] uppercase">
              Instagram Followers
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-[#A9D84E]">
              {SITE_CONFIG.instagramStats.posts}
            </p>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#9AA8A5] uppercase">
              Farm Posts
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
