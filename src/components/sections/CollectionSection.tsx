"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { COLLECTION_CATEGORIES } from "@/data/collections";
import { SmartVideo } from "@/components/media/SmartVideo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ACCENT_RING: Record<string, string> = {
  magenta: "group-hover:border-[#D52F91]/55",
  lime: "group-hover:border-[#A9D84E]/55",
  cyan: "group-hover:border-[#48CDD2]/55",
};

const ACCENT_TEXT: Record<string, string> = {
  magenta: "text-[#D52F91]",
  lime: "text-[#A9D84E]",
  cyan: "text-[#48CDD2]",
};

export function CollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(
          "[data-collection-panel]",
          sectionRef.current
        );

        panels.forEach((panel, i) => {
          gsap.from(panel, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            delay: (i % 3) * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: panel,
              start: "top 86%",
              once: true,
            },
          });
        });

        const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
        return () => window.clearTimeout(refreshId);
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative z-10 border-t border-[#F3F5F3]/8 bg-[#090D10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 border-b border-[#F3F5F3]/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.22em] text-[#48CDD2] uppercase">
              Curated Categories · Freshwater Collection
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase sm:text-5xl lg:text-6xl">
              Discover Our Aquatic Collection
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#9AA8A5] sm:text-base">
              Real specimens documented across Midhula Farm Hut reels—playing
              live as you scroll across desktop and mobile. Enquire directly on
              WhatsApp for current availability.
            </p>
          </div>
        </div>

        {/* Perfectly Aligned Editorial Collection Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {COLLECTION_CATEGORIES.map((category) => (
            <article
              key={category.id}
              data-collection-panel
              className={`group surface-panel relative flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-500 ${
                ACCENT_RING[category.accent]
              }`}
            >
              <div className="relative overflow-hidden">
                <SmartVideo
                  media={category.media}
                  mode="ambient"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[4/3.6]"
                  mediaClassName="group-hover:scale-[1.04]"
                />

                <div
                  aria-hidden="true"
                  className="caustic-sheen pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-500 group-hover:opacity-75"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141B20] via-[#141B20]/45 to-transparent" />
              </div>

              <div className="relative flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                <div>
                  <span
                    className={`font-mono text-[11px] tracking-[0.2em] uppercase ${
                      ACCENT_TEXT[category.accent]
                    }`}
                  >
                    {category.editorialTag}
                  </span>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F3F5F3] transition-transform duration-300 group-hover:translate-x-1">
                    {category.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9AA8A5]">
                    {category.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.verifiedVarieties.map((variety) => (
                      <span
                        key={variety}
                        className="rounded-full border border-[#F3F5F3]/12 bg-[#090D10]/55 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[#F3F5F3]/80"
                      >
                        {variety}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-[#F3F5F3]/8 pt-4">
                  <a
                    href={category.whatsappMessage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#F3F5F3] uppercase transition-colors hover:text-[#A9D84E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A9D84E]" />
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </a>

                  <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#9AA8A5] uppercase xl:inline">
                    Direct Enquiry
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
