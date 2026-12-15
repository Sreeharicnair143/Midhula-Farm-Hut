"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Pause, Play, Users, Volume2, VolumeX } from "lucide-react";
import { REELS_SHOWCASE } from "@/data/content";
import { SITE_CONFIG } from "@/config/site";
import { SmartVideo } from "@/components/media/SmartVideo";

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mqDesktop.matches);
    const onDesktop = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqDesktop.addEventListener("change", onDesktop);
    return () => mqDesktop.removeEventListener("change", onDesktop);
  }, []);

  // On mobile, auto-play the most centered visible Reel (strictly 1 Reel at a time)
  useEffect(() => {
    if (isDesktop) return;
    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(
      section.querySelectorAll<HTMLElement>("[data-reel-id]")
    );
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute("data-reel-id");
          if (id) setActiveReelId(id);
        }
      },
      {
        rootMargin: "-15% 0px -15% 0px",
        threshold: [0.35, 0.7],
      }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [isDesktop]);

  const handleToggleReel = (id: string) => {
    setActiveReelId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative z-10 border-t border-[#F3F5F3]/8 bg-[#090D10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header & Editable Instagram Community Stat */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D52F91] uppercase">
              Vertical Reels Showcase · {SITE_CONFIG.instagramHandle}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase sm:text-5xl lg:text-6xl">
              Our Community.
              <span className="block text-[#A9D84E]">Our Happiness.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <div className="surface-panel flex items-center gap-4 rounded-2xl px-5 py-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D52F91]/15 text-[#D52F91]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#F3F5F3] sm:text-2xl">
                  {SITE_CONFIG.instagramStats.followers}{" "}
                  <span className="text-sm font-medium text-[#9AA8A5]">
                    {SITE_CONFIG.instagramStats.label}
                  </span>
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#48CDD2] uppercase">
                  {SITE_CONFIG.instagramStats.posts} Posts Shared
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Single-Active Vertical 9:16 Reels Gallery */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {REELS_SHOWCASE.map((reel) => {
            const isPlaying = activeReelId === reel.id;

            return (
              <article
                key={reel.id}
                data-reel-id={reel.id}
                onMouseEnter={() => {
                  if (isDesktop) setActiveReelId(reel.id);
                }}
                onMouseLeave={() => {
                  if (isDesktop) {
                    setActiveReelId((prev) => (prev === reel.id ? null : prev));
                  }
                }}
                className={`group relative overflow-hidden rounded-2xl border bg-[#141B20] transition-colors duration-300 ${
                  isPlaying ? "border-[#D52F91]/65" : "border-[#F3F5F3]/10"
                }`}
              >
                <div className="relative aspect-[9/15]">
                  <SmartVideo
                    media={reel.media}
                    mode="controlled"
                    isActive={isPlaying}
                    muted={muted}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="h-full w-full"
                    mediaClassName="group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090D10]/95 via-[#090D10]/55 to-transparent" />

                  <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                    {isPlaying && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMuted((m) => !m);
                        }}
                        aria-label={muted ? "Unmute reel" : "Mute reel"}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3F5F3]/20 bg-[#090D10]/75 text-[#F3F5F3] backdrop-blur-md transition hover:border-[#48CDD2]"
                      >
                        {muted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleReel(reel.id)}
                      aria-label={
                        isPlaying
                          ? `Pause ${reel.title} reel`
                          : `Play ${reel.title} reel`
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3F5F3]/22 bg-[#090D10]/75 text-[#F3F5F3] backdrop-blur-md transition hover:border-[#D52F91]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 fill-current" />
                      )}
                    </button>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#48CDD2] uppercase">
                      {reel.category}
                    </span>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#F3F5F3] sm:text-lg">
                      {reel.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#9AA8A5]">
                      {reel.caption}
                    </p>
                    <a
                      href={reel.instagramPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#D52F91] uppercase hover:underline"
                    >
                      <span>View on IG</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center sm:justify-end">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[#D52F91]/55 bg-[#D52F91]/14 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F3F5F3] uppercase transition hover:bg-[#D52F91]"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow {SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
