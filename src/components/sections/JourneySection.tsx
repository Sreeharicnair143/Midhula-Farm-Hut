"use client";

import { useRef, useState } from "react";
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
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const sectionEl = sectionRef.current;
      const stageEl = pinStageRef.current;
      if (!sectionEl || !stageEl) return;

      const mm = gsap.matchMedia();

      // Desktop (>= 768px) with motion enabled: pinned ScrollTrigger dive synced to 3D camera
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const chapterEls = gsap.utils.toArray<HTMLElement>(
            "[data-dive-chapter]",
            stageEl
          );
          const visualEls = gsap.utils.toArray<HTMLElement>(
            "[data-dive-visual]",
            stageEl
          );

          chapterEls.forEach((el, idx) => {
            gsap.set(el, { autoAlpha: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 28 });
          });
          visualEls.forEach((el, idx) => {
            gsap.set(el, {
              autoAlpha: idx === 0 ? 1 : 0,
              scale: idx === 0 ? 1 : 1.06,
            });
          });

          let currentChapter = 0;

          const trigger = ScrollTrigger.create({
            trigger: sectionEl,
            start: "top top",
            end: "+=200%",
            pin: stageEl,
            scrub: 0.75,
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

              const nextChapter = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              if (nextChapter !== currentChapter) {
                const prevText = chapterEls[currentChapter];
                const nextText = chapterEls[nextChapter];
                const prevVisual = visualEls[currentChapter];
                const nextVisual = visualEls[nextChapter];

                if (prevText) {
                  gsap.to(prevText, {
                    autoAlpha: 0,
                    y: -22,
                    duration: 0.38,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                }
                if (nextText) {
                  gsap.fromTo(
                    nextText,
                    { autoAlpha: 0, y: 26 },
                    {
                      autoAlpha: 1,
                      y: 0,
                      duration: 0.48,
                      ease: "power3.out",
                      overwrite: "auto",
                    }
                  );
                }
                if (prevVisual) {
                  gsap.to(prevVisual, {
                    autoAlpha: 0,
                    scale: 0.96,
                    duration: 0.45,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                }
                if (nextVisual) {
                  gsap.fromTo(
                    nextVisual,
                    { autoAlpha: 0, scale: 1.06 },
                    {
                      autoAlpha: 1,
                      scale: 1,
                      duration: 0.55,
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
        }
      );

      // Mobile (< 768px): clean native scroll reveal cards (zero sticky jitter in Instagram WebView)
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from("[data-mobile-chapter]", {
            y: 26,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 82%",
              once: true,
            },
          });
        }
      );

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
      {/* Desktop Pinned Dive Stage */}
      <div
        ref={pinStageRef}
        className="relative hidden min-h-[100svh] w-full flex-col justify-between px-8 py-24 md:flex lg:px-12"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3F5F3]/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#48CDD2]" />
              <span className="font-mono text-xs tracking-[0.22em] text-[#F3F5F3]/80 uppercase">
                Freshwater Descent · Chapter {activeChapter.index} / 03
              </span>
            </div>

            <div className="flex items-center gap-2">
              {DIVE_CHAPTERS.map((chap, idx) => (
                <span
                  key={chap.index}
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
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

          {/* Center Crossfading Copy + Layered Real Visual + Depth Gauge */}
          <div className="relative my-auto grid items-center gap-8 py-8 lg:grid-cols-12">
            <div className="relative min-h-[290px] lg:col-span-6">
              {DIVE_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.index}
                  data-dive-chapter
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span
                    className={`inline-flex w-fit items-center rounded-full border px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] uppercase ${
                      ACCENT_CLASSES[chapter.accent]
                    }`}
                  >
                    {chapter.depthLabel}
                  </span>

                  <h2 className="mt-5 font-display text-5xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase lg:text-6xl">
                    {chapter.index} — {chapter.title}
                  </h2>

                  <p className="mt-3 font-display text-xl font-medium text-[#F3F5F3]/88">
                    {chapter.subtitle}
                  </p>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9AA8A5]">
                    {chapter.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Real Midhula Farm Hut visual plate shifting with depth */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] lg:col-span-4">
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
                      sizes="340px"
                      style={{
                        objectPosition: chapter.media.objectPosition ?? "50% 50%",
                      }}
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090D10]/90 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.18em] text-[#F3F5F3]/85 uppercase">
                      {chapter.depthLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Depth Progress Bar */}
            <div className="hidden flex-col items-end justify-center lg:col-span-2 lg:flex">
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

          <div className="flex items-center justify-between border-t border-[#F3F5F3]/10 pt-5 text-xs text-[#9AA8A5]">
            <span className="font-mono tracking-[0.16em] uppercase">
              Freshwater Surface → Ecosystem → Midhula Farm Hut
            </span>
            <a
              href="#collection"
              className="font-mono tracking-[0.16em] text-[#48CDD2] uppercase hover:underline"
            >
              Skip to Collection ↓
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Native-Scroll Chapters (Butter-smooth inside Instagram WebView) */}
      <div className="bg-[#090D10]/85 px-5 py-20 md:hidden">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.22em] text-[#48CDD2] uppercase">
            Freshwater Descent
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase">
            Beneath The Surface
          </h2>
        </div>

        <div className="space-y-6">
          {DIVE_CHAPTERS.map((chapter) => (
            <article
              key={chapter.index}
              data-mobile-chapter
              className="surface-panel overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={chapter.media.imageSrc}
                  alt={chapter.media.alt}
                  fill
                  sizes="100vw"
                  style={{
                    objectPosition: chapter.media.objectPosition ?? "50% 50%",
                  }}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141B20] via-transparent to-transparent" />
                <span
                  className={`absolute top-3 left-3 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase backdrop-blur-md ${
                    ACCENT_CLASSES[chapter.accent]
                  }`}
                >
                  {chapter.depthLabel}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl font-bold text-[#F3F5F3] uppercase">
                  {chapter.index} — {chapter.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A9D84E]">
                  {chapter.subtitle}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA8A5]">
                  {chapter.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
