"use client";

import { useEffect, useRef, useState } from "react";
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
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mqDesktop.matches);
    const onDesktop = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqDesktop.addEventListener("change", onDesktop);
    return () => mqDesktop.removeEventListener("change", onDesktop);
  }, []);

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
            y: 34,
            opacity: 0,
            duration: 0.72,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: panel,
              start: "top 86%",
              once: true,
            },
          });
        });

        // Recalculate trigger offsets after pinned Journey stage mounts above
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
              Real specimens documented across Midhula Farm Hut reels. Hover on
              desktop or scroll on mobile to watch live aquatic movement, and
              enquire directly on WhatsApp for current availability.
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {COLLECTION_CATEGORIES.map((category, idx) => {
            const spanClasses =
              idx === 0
                ? "md:col-span-7"
                : idx === 1
                ? "md:col-span-5 md:mt-12"
                : idx === 2
                ? "md:col-span-8"
                : idx === 3
                ? "md:col-span-4 md:-mt-6"
                : idx === 4
                ? "md:col-span-6"
                : "md:col-span-6 md:mt-8";

            const aspectClasses =
              category.layoutSpan === "tall"
                ? "aspect-[4/4.6] sm:aspect-[5/5.5]"
                : category.layoutSpan === "wide"
                ? "aspect-[16/10]"
                : "aspect-[4/3.3]";

            return (
              <article
                key={category.id}
                data-collection-panel
                className={`group surface-panel relative flex flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-500 ${
                  ACCENT_RING[category.accent]
                } ${spanClasses}`}
              >
                <div className="relative overflow-hidden">
                  {/* Desktop plays on hover; Mobile auto-plays smoothly whenever card is in viewport */}
                  <SmartVideo
                    media={category.media}
                    mode={isDesktop ? "hover" : "ambient"}
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className={aspectClasses}
                    mediaClassName="group-hover:scale-[1.04]"
                  />

                  <div
                    aria-hidden="true"
                    className="caustic-sheen pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-75"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141B20] via-[#141B20]/45 to-transparent" />
                </div>

                <div className="relative flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
                  <div>
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] uppercase ${
                        ACCENT_TEXT[category.accent]
                      }`}
                    >
                      {category.editorialTag}
                    </span>

                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F3F5F3] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {category.name}
                    </h3>

                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#9AA8A5]">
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

                  <div className="flex items-center justify-between border-t border-[#F3F5F3]/8 pt-4">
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

                    <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#9AA8A5] uppercase sm:inline">
                      Direct Enquiry
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
