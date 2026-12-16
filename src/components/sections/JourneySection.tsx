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
  const depthCounterRef = useRef<HTMLSpanElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleJumpToChapter = (chapterIndex: number) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const chapterTargets = [0.08, 0.45, 0.84];
    const targetProgress = chapterTargets[chapterIndex] ?? 0;
    const targetY =
      trigger.start + (trigger.end - trigger.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const sectionEl = sectionRef.current;
      const stageEl = pinStageRef.current;
      if (!sectionEl || !stageEl) return;

      const mm = gsap.matchMedia();

      // Unified scrubbed ScrollTrigger dive across both desktop and mobile
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chapterEls = gsap.utils.toArray<HTMLElement>(
          "[data-dive-chapter]",
          stageEl
        );
        const visualEls = gsap.utils.toArray<HTMLElement>(
          "[data-dive-visual]",
          stageEl
        );
        const mediaInnerEls = gsap.utils.toArray<HTMLElement>(
          "[data-dive-media-inner]",
          stageEl
        );

        chapterEls.forEach((el, idx) => {
          gsap.set(el, {
            autoAlpha: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 48,
          });
        });
        visualEls.forEach((el, idx) => {
          gsap.set(el, {
            autoAlpha: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 56,
            scale: idx === 0 ? 1 : 0.94,
          });
        });
        mediaInnerEls.forEach((el, idx) => {
          gsap.set(el, {
            scale: idx === 0 ? 1 : 1.08,
            yPercent: idx === 0 ? -3 : 4,
          });
        });

        let currentChapter = 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: () => (window.innerWidth >= 768 ? "+=320%" : "+=240%"),
            pin: stageEl,
            scrub: 1.15,
            anticipatePin: 1,
            invalidateOnRefresh: true,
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
              if (depthCounterRef.current) {
                const depth = Math.round(2 + p * 13);
                depthCounterRef.current.textContent = `-${String(depth).padStart(
                  2,
                  "0"
                )}M`;
              }
              if (ambientGlowRef.current) {
                ambientGlowRef.current.style.transform = `translate3d(0, ${
                  (p - 0.5) * -55
                }px, 0) scale(${1 + p * 0.14})`;
              }

              const nextChapter = p < 0.28 ? 0 : p < 0.62 ? 1 : 2;
              if (nextChapter !== currentChapter) {
                currentChapter = nextChapter;
                aquaticScrollState.activeChapter = nextChapter;
                setActiveIndex(nextChapter);
              }
            },
          },
        });

        triggerRef.current = tl.scrollTrigger ?? null;

        // Chapter 01 linger + slow underwater drift (0.00 -> 0.22)
        if (mediaInnerEls[0]) {
          tl.to(
            mediaInnerEls[0],
            { scale: 1.07, yPercent: 3, duration: 0.22, ease: "none" },
            0
          );
        }

        // Smooth scrubbed dive transition: Chapter 01 -> Chapter 02 (0.22 -> 0.35)
        if (chapterEls[0] && chapterEls[1]) {
          tl.to(
            chapterEls[0],
            { autoAlpha: 0, y: -44, duration: 0.1, ease: "power2.in" },
            0.22
          ).to(
            chapterEls[1],
            { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" },
            0.25
          );
        }
        if (visualEls[0] && visualEls[1]) {
          tl.to(
            visualEls[0],
            {
              autoAlpha: 0,
              y: -48,
              scale: 0.93,
              duration: 0.11,
              ease: "power2.in",
            },
            0.22
          ).to(
            visualEls[1],
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.13,
              ease: "power2.out",
            },
            0.24
          );
        }

        // Chapter 02 linger + underwater parallax (0.35 -> 0.56)
        if (mediaInnerEls[1]) {
          tl.to(
            mediaInnerEls[1],
            { scale: 1.0, yPercent: -3, duration: 0.24, ease: "none" },
            0.34
          );
        }

        // Smooth scrubbed dive transition: Chapter 02 -> Chapter 03 (0.56 -> 0.69)
        if (chapterEls[1] && chapterEls[2]) {
          tl.to(
            chapterEls[1],
            { autoAlpha: 0, y: -44, duration: 0.1, ease: "power2.in" },
            0.56
          ).to(
            chapterEls[2],
            { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" },
            0.59
          );
        }
        if (visualEls[1] && visualEls[2]) {
          tl.to(
            visualEls[1],
            {
              autoAlpha: 0,
              y: -48,
              scale: 0.93,
              duration: 0.11,
              ease: "power2.in",
            },
            0.56
          ).to(
            visualEls[2],
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.13,
              ease: "power2.out",
            },
            0.58
          );
        }

        // Chapter 03 linger + final depth settle (0.69 -> 1.00)
        if (mediaInnerEls[2]) {
          tl.to(
            mediaInnerEls[2],
            { scale: 1.0, yPercent: -3, duration: 0.31, ease: "none" },
            0.69
          );
        } else {
          tl.to({}, { duration: 0.31 }, 0.69);
        }

        return () => {
          triggerRef.current = null;
          tl.scrollTrigger?.kill();
          tl.kill();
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
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pt-20 pb-8 sm:px-8 sm:py-24 lg:px-12"
      >
        {/* Continuous scrubbed underwater depth aura */}
        <div
          ref={ambientGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(72,205,210,0.12)_0%,rgba(169,216,78,0.06)_45%,transparent_72%)] blur-2xl will-change-transform sm:h-[760px] sm:w-[760px]"
        />

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-4">
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F5F3]/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#48CDD2]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#F3F5F3]/80 uppercase sm:text-xs">
                Freshwater Descent · {activeChapter.index} / 03 ·{" "}
                <span ref={depthCounterRef} className="text-[#48CDD2]">
                  -02M
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {DIVE_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.index}
                  type="button"
                  onClick={() => handleJumpToChapter(idx)}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase transition-all duration-300 sm:px-3 sm:text-[10px] ${
                    idx === activeIndex
                      ? ACCENT_CLASSES[chap.accent]
                      : "border-[#F3F5F3]/12 text-[#F3F5F3]/45 hover:border-[#F3F5F3]/30 hover:text-[#F3F5F3]/80"
                  }`}
                >
                  {chap.index} · {chap.title}
                </button>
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
                      : "absolute inset-0 flex flex-col justify-center will-change-transform"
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
                    className="surface-glass absolute inset-0 overflow-hidden rounded-2xl p-2 shadow-2xl will-change-transform"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <div
                        data-dive-media-inner
                        className="relative h-full w-full will-change-transform"
                      >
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
                      </div>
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
                    style={{ transform: "scaleY(0.06)" }}
                  />
                </div>
                <div className="flex flex-col justify-between gap-5 font-mono text-[10px] tracking-[0.16em] uppercase">
                  {DIVE_CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.index}
                      type="button"
                      onClick={() => handleJumpToChapter(idx)}
                      className={`cursor-pointer text-left transition-colors duration-300 ${
                        idx === activeIndex
                          ? "text-[#F3F5F3]"
                          : "text-[#F3F5F3]/35 hover:text-[#F3F5F3]/75"
                      }`}
                    >
                      <div>{chap.title}</div>
                      <div className="text-[#48CDD2]/80">
                        -{chap.depthMeters}M
                      </div>
                    </button>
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
                style={{ transform: "scaleX(0.06)" }}
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase sm:text-xs">
                {activeIndex < 2
                  ? "Scroll slowly to descend · Surface → Midwater → Farm"
                  : "Arrived at Farm Habitat · Continue to Collection"}
              </span>
              <a
                href="#collection"
                className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#48CDD2] uppercase hover:underline sm:text-xs"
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
