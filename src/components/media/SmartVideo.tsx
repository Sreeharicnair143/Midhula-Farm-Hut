"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { MediaAsset } from "@/types/aquatic";
import { cn } from "@/lib/cn";

interface SmartVideoProps {
  media: MediaAsset;
  sizes?: string;
  className?: string;
  mediaClassName?: string;
  priority?: boolean;
  /**
   * "ambient": auto-plays muted when visible in viewport (pauses when offscreen or reduced-motion).
   * "hover": shows crisp .webp poster; loads & plays compressed clip only on desktop hover.
   * "controlled": plays only when `isActive` is true (used for single-active vertical Reels).
   */
  mode?: "ambient" | "hover" | "controlled";
  isActive?: boolean;
  muted?: boolean;
}

export function SmartVideo({
  media,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
  mediaClassName,
  priority = false,
  mode = "ambient",
  isActive = false,
  muted = true,
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVisibleRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    setReducedMotion(mqMotion.matches);
    setIsDesktop(mqDesktop.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onDesktop = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqMotion.addEventListener("change", onMotion);
    mqDesktop.addEventListener("change", onDesktop);
    return () => {
      mqMotion.removeEventListener("change", onMotion);
      mqDesktop.removeEventListener("change", onDesktop);
    };
  }, []);

  // Ambient IntersectionObserver auto-play / pause
  useEffect(() => {
    if (mode !== "ambient" || reducedMotion || !media.videoSrc) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            void video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [mode, reducedMotion, media.videoSrc]);

  // Hover or controlled playback
  const shouldPlayControlled =
    mode === "controlled" && isActive && !reducedMotion;
  const shouldPlayHover =
    mode === "hover" && isHovered && isDesktop && !reducedMotion;

  useEffect(() => {
    if (mode === "ambient" || !media.videoSrc) return;
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlayControlled || shouldPlayHover) {
      void video.play().catch(() => {});
    } else {
      video.pause();
      if (mode === "controlled" && !isActive) {
        setVideoReady(false);
      }
    }
  }, [mode, shouldPlayControlled, shouldPlayHover, isActive, media.videoSrc]);

  const showVideoElement =
    Boolean(media.videoSrc) &&
    !reducedMotion &&
    (mode === "ambient" ||
      (mode === "hover" && isDesktop) ||
      (mode === "controlled" && isActive));

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => mode === "hover" && setIsHovered(true)}
      onMouseLeave={() => mode === "hover" && setIsHovered(false)}
      className={cn("relative overflow-hidden bg-[#141B20]", className)}
    >
      {/* Always render crisp .webp poster so there is zero black box before playback */}
      <Image
        src={media.imageSrc}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: media.objectPosition ?? "50% 50%" }}
        className={cn(
          "h-full w-full object-cover transition-transform duration-700 ease-out",
          mediaClassName
        )}
      />

      {showVideoElement && media.videoSrc && (
        <video
          ref={videoRef}
          src={media.videoSrc}
          poster={media.posterSrc ?? media.imageSrc}
          autoPlay={mode !== "ambient"}
          muted={muted}
          playsInline
          loop
          disablePictureInPicture
          preload={mode === "hover" ? "none" : mode === "ambient" ? "metadata" : "auto"}
          onCanPlay={() => {
            setVideoReady(true);
            if (
              (mode === "ambient" && isVisibleRef.current) ||
              shouldPlayControlled ||
              shouldPlayHover
            ) {
              void videoRef.current?.play().catch(() => {});
            }
          }}
          style={{ objectPosition: media.objectPosition ?? "50% 50%" }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            mode === "ambient"
              ? videoReady
                ? "opacity-100"
                : "opacity-0"
              : (shouldPlayControlled || shouldPlayHover) && videoReady
              ? "opacity-100"
              : "opacity-0",
            mediaClassName
          )}
        />
      )}
    </div>
  );
}
