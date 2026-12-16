"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DISPATCH_STAGES, FARM_STORY_BLOCKS } from "@/data/content";
import { SITE_CONFIG } from "@/config/site";
import { SmartVideo } from "@/components/media/SmartVideo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FarmSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const blocks = gsap.utils.toArray<HTMLElement>(
          "[data-farm-story]",
          sectionRef.current
        );
        blocks.forEach((block, idx) => {
          gsap.to(block, {
            y: idx % 2 === 0 ? -20 : 18,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-dispatch-stage]", {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-dispatch-grid]",
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="farm"
      ref={sectionRef}
      className="relative z-10 border-t border-[#F3F5F3]/8 bg-[#0D1317] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.22em] text-[#A9D84E] uppercase">
              Inside Midhula Farm Hut · {SITE_CONFIG.location}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase sm:text-5xl lg:text-6xl">
              More Than Just Aquatic Beauty.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#9AA8A5] sm:text-base">
              Real footage from our Thrissur breeding tubs, spawning observations,
              and Tuesday &amp; Thursday live fish dispatch preparation.
            </p>
          </div>
        </div>

        {/* Staggered Farm Video Loops */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {FARM_STORY_BLOCKS.map((block, idx) => (
            <article
              key={block.id}
              data-farm-story
              className={`surface-panel overflow-hidden rounded-2xl ${
                idx === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-14"
              }`}
            >
              <SmartVideo
                media={block.media}
                mode="ambient"
                sizes="(max-width: 768px) 100vw, 55vw"
                className={idx === 0 ? "aspect-[16/11]" : "aspect-[4/4.4]"}
              />
              <div className="p-6 sm:p-8">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#48CDD2] uppercase">
                  {block.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F3F5F3]">
                  {block.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA8A5]">
                  {block.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* 3-Stage Customer Journey: Discover -> Enquire -> Packing & Dispatch */}
        <div className="mt-20 border-t border-[#F3F5F3]/10 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-[#48CDD2] uppercase">
                From Our Farm To Your Home
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#F3F5F3] uppercase sm:text-4xl">
                Three-Stage Journey
              </h3>
            </div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#9AA8A5] uppercase">
              Live Fish Courier Updates · Tuesday &amp; Thursday
            </p>
          </div>

          <div
            data-dispatch-grid
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8"
          >
            {DISPATCH_STAGES.map((stage, idx) => (
              <article
                key={stage.step}
                data-dispatch-stage
                className="group surface-panel flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={stage.media.imageSrc}
                    alt={stage.media.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    style={{
                      objectPosition: stage.media.objectPosition ?? "50% 50%",
                    }}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#F3F5F3]/20 bg-[#090D10]/80 px-3 py-1 font-mono text-xs tracking-[0.18em] text-[#A9D84E]">
                    {stage.step}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-[#48CDD2] uppercase">
                      Stage {stage.step} / 03
                    </p>
                    <h4 className="mt-2 font-display text-xl font-semibold text-[#F3F5F3]">
                      {stage.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#A9D84E]">
                      {stage.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9AA8A5]">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 pt-3">
                    <div className="h-[2px] flex-1 bg-[#F3F5F3]/10">
                      <div
                        className="h-full bg-gradient-to-r from-[#48CDD2] to-[#D52F91]"
                        style={{ width: `${((idx + 1) / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
