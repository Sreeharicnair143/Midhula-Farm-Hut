"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DIVE_CHAPTERS } from "@/data/content";
import { aquaticScrollState } from "@/lib/scroll-state";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ACCENT_CLASSES: Record<string, string> = {
  cyan: "text-[#48CDD2] border-[#48CDD2]/45 bg-[#48CDD2]/10",
  lime: "text-[#A9D84E] border-[#A9D84E]/45 bg-[#A9D84E]/10",
  magenta: "text-[#D52F91] border-[#D52F91]/45 bg-[#D52F91]/10",
};

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const sectionEl = sectionRef.current;
      const stageEl = pinStageRef.current;
      if (!sectionEl || !stageEl) return;

      const mm = gsap.matchMedia();

      // Unified pinned ScrollTrigger dive across both desktop and mobile
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chapterEls = gsap.utils.toArray<HTMLElement>(
          "[data-dive-chapter]",
          stageEl
        );
        const visualEls = gsap.utils.toArray<HTMLElement>(
          "[data-dive-visual]",
          stageEl
        );

        chapterEls.forEach((el, idx) => {
          gsap.set(el, { autoAlpha: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 24 });
        });
        visualEls.forEach((el, idx) => {
          gsap.set(el, {
            autoAlpha: idx === 0 ? 1 : 0,
            scale: idx === 0 ? 1 : 1.05,
          });
        });

        let currentChapter = 0;

        const trigger = ScrollTrigger.create({
          trigger: sectionEl,
          start: "top top",
          end: "+=140%",
          pin: stageEl,
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            aquaticScrollState.diveProgress = p;

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${Math.max(
                0.06,
                p
              )})`;
            }
            if (mobileBarRef.current) {
              mobileBarRef.current.style.transform = `scaleX(${Math.max(
                0.06,
                p
              )})`;
            }

            const nextChapter = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            if (nextChapter !== currentChapter) {
              const prevText = chapterEls[currentChapter];
              const nextText = chapterEls[nextChapter];
              const prevVisual = visualEls[currentChapter];
              const nextVisual = visualEls[nextChapter];

              if (prevText) {
                gsap.to(prevText, {
                  autoAlpha: 0,
                  y: -18,
                  duration: 0.35,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (nextText) {
                gsap.fromTo(
                  nextText,
                  { autoAlpha: 0, y: 22 },
                  {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.45,
                    ease: "power3.out",
                    overwrite: "auto",
                  }
                );
              }
              if (prevVisual) {
                gsap.to(prevVisual, {
                  autoAlpha: 0,
                  scale: 0.96,
                  duration: 0.4,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (nextVisual) {
                gsap.fromTo(
                  nextVisual,
                  { autoAlpha: 0, scale: 1.05 },
                  {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 0.5,
                    ease: "power3.out",
                    overwrite: "auto",
                  }
                );
              }

              currentChapter = nextChapter;
              aquaticScrollState.activeChapter = nextChapter;
              setActiveIndex(nextChapter);
            }
          },
        });

        return () => {
          trigger.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const activeChapter = DIVE_CHAPTERS[activeIndex] ?? DIVE_CHAPTERS[0];

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-label="Scroll-driven freshwater journey"
      className="relative z-10"
    >
      <div
        ref={pinStageRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between px-5 pt-20 pb-8 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-4">
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F5F3]/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#48CDD2]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#F3F5F3]/80 uppercase sm:text-xs">
                Freshwater Descent · {activeChapter.index} / 03
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {DIVE_CHAPTERS.map((chap, idx) => (
                <span
                  key={chap.index}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase transition-all duration-300 sm:px-3 sm:text-[10px] ${
                    idx === activeIndex
                      ? ACCENT_CLASSES[chap.accent]
                      : "border-[#F3F5F3]/12 text-[#F3F5F3]/45"
                  }`}
                >
                  {chap.index} · {chap.title}
                </span>
              ))}
            </div>
          </div>

          {/* Center Crossfading Copy + Real Visual Plate + Depth Gauge */}
          <div
            className={
              reducedMotion
                ? "grid gap-8 py-6"
                : "relative my-auto grid items-center gap-6 py-2 md:grid-cols-12 md:gap-8 md:py-6"
            }
          >
            <div
              className={
                reducedMotion
                  ? "space-y-6"
                  : "relative min-h-[205px] sm:min-h-[240px] md:col-span-6 md:min-h-[290px]"
              }
            >
              {DIVE_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.index}
                  data-dive-chapter
                  className={
                    reducedMotion
                      ? "surface-panel rounded-2xl p-5"
                      : "absolute inset-0 flex flex-col justify-center"
                  }
                >
                  <span
                    className={`inline-flex w-fit items-center rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase sm:px-3.5 sm:text-[11px] ${
                      ACCENT_CLASSES[chapter.accent]
                    }`}
                  >
                    {chapter.depthLabel}
                  </span>

                  <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase sm:mt-4 sm:text-5xl lg:text-6xl">
                    {chapter.index} — {chapter.title}
                  </h2>

                  <p className="mt-2 font-display text-base font-medium text-[#F3F5F3]/88 sm:mt-3 sm:text-xl">
                    {chapter.subtitle}
                  </p>

                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#9AA8A5] sm:mt-3.5 sm:text-base">
                    {chapter.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Real Midhula Farm Hut visual plate shifting with depth */}
            {!reducedMotion && (
              <div className="relative mx-auto aspect-[16/11] w-full max-w-[330px] md:col-span-4 md:aspect-[4/5] md:max-w-[340px]">
                {DIVE_CHAPTERS.map((chapter) => (
                  <div
                    key={chapter.index}
                    data-dive-visual
                    className="surface-glass absolute inset-0 overflow-hidden rounded-2xl p-2 shadow-2xl"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image
                        src={chapter.media.imageSrc}
                        alt={chapter.media.alt}
                        fill
                        sizes="(max-width: 768px) 330px, 340px"
                        style={{
                          objectPosition:
                            chapter.media.objectPosition ?? "50% 50%",
                        }}
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090D10]/90 to-transparent" />
                      <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.18em] text-[#F3F5F3]/85 uppercase">
                        {chapter.depthLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Desktop Vertical Depth Progress Bar */}
            <div className="hidden flex-col items-end justify-center md:col-span-2 md:flex">
              <div className="surface-glass flex items-center gap-4 rounded-2xl px-4 py-5">
                <div className="relative h-44 w-1 overflow-hidden rounded-full bg-[#F3F5F3]/12">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#48CDD2] via-[#A9D84E] to-[#D52F91]"
                    style={{ transform: "scaleY(0.08)" }}
                  />
                </div>
                <div className="flex flex-col justify-between gap-5 font-mono text-[10px] tracking-[0.16em] uppercase">
                  {DIVE_CHAPTERS.map((chap, idx) => (
                    <div
                      key={chap.index}
                      className={`transition-colors duration-300 ${
                        idx === activeIndex
                          ? "text-[#F3F5F3]"
                          : "text-[#F3F5F3]/35"
                      }`}
                    >
                      <div>{chap.title}</div>
                      <div className="text-[#48CDD2]/80">
                        -{chap.depthMeters}M
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Progress & Skip */}
          <div className="space-y-3 border-t border-[#F3F5F3]/10 pt-4 text-xs text-[#9AA8A5]">
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#F3F5F3]/10 md:hidden">
              <div
                ref={mobileBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#48CDD2] via-[#A9D84E] to-[#D52F91]"
                style={{ transform: "scaleX(0.08)" }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase sm:text-xs">
                Surface → Midwater → Farm
              </span>
              <a
                href="#collection"
                className="font-mono text-[10px] tracking-[0.16em] text-[#48CDD2] uppercase hover:underline sm:text-xs"
              >
                Skip to Collection ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
