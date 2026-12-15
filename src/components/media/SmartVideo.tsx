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
   * "ambient": mounts near viewport, auto-plays muted when visible, pauses offscreen.
   * "hover": plays compressed clip on desktop hover.
   * "controlled": plays only when `isActive` is true (single-active Reels).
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
  const [isNearViewport, setIsNearViewport] = useState(priority);
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mqDesktop.matches);
    const onDesktop = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqDesktop.addEventListener("change", onDesktop);
    return () => mqDesktop.removeEventListener("change", onDesktop);
  }, []);

  // Near-viewport pre-mount so offscreen ambient videos don't waste mobile memory
  useEffect(() => {
    if (mode !== "ambient" || !media.videoSrc || isNearViewport) return;
    const container = containerRef.current;
    if (!container) return;

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsNearViewport(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    nearObserver.observe(container);
    return () => nearObserver.disconnect();
  }, [mode, media.videoSrc, isNearViewport]);

  // Ambient IntersectionObserver play / pause + mobile touch/scroll unlock fallback
  useEffect(() => {
    if (mode !== "ambient" || !media.videoSrc || !isNearViewport) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Ensure WebKit/Android attributes are explicitly set on DOM element
    video.muted = muted;
    video.defaultMuted = muted;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      if (isVisibleRef.current && video.paused) {
        void video.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(container);

    // Unlock playback on first user touch/scroll if mobile WebView blocked initial autoplay
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("scroll", tryPlay, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("scroll", tryPlay);
    };
  }, [mode, media.videoSrc, isNearViewport, muted]);

  // Hover or controlled playback
  const shouldPlayControlled = mode === "controlled" && isActive;
  const shouldPlayHover = mode === "hover" && isHovered && isDesktop;

  useEffect(() => {
    if (mode === "ambient" || !media.videoSrc) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = muted;
    video.defaultMuted = muted;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    if (shouldPlayControlled || shouldPlayHover) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [mode, shouldPlayControlled, shouldPlayHover, isActive, media.videoSrc, muted]);

  const showVideoElement =
    Boolean(media.videoSrc) &&
    ((mode === "ambient" && isNearViewport) ||
      (mode === "hover" && isDesktop) ||
      (mode === "controlled" && isActive));

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => mode === "hover" && setIsHovered(true)}
      onMouseLeave={() => mode === "hover" && setIsHovered(false)}
      onClick={() => {
        const video = videoRef.current;
        if (mode === "ambient" && video && video.paused) {
          void video.play().catch(() => {});
        }
      }}
      className={cn("relative overflow-hidden bg-[#141B20]", className)}
    >
      {/* Crisp .webp base layer */}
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

      {/* Video renders at opacity-100 with native poster so mobile WebViews never stall at opacity-0 */}
      {showVideoElement && media.videoSrc && (
        <video
          ref={videoRef}
          src={media.videoSrc}
          poster={media.posterSrc ?? media.imageSrc}
          autoPlay
          muted={muted}
          playsInline
          loop
          disablePictureInPicture
          preload={mode === "hover" ? "none" : "auto"}
          onLoadedData={() => {
            const video = videoRef.current;
            if (!video) return;
            if (
              (mode === "ambient" && isVisibleRef.current) ||
              shouldPlayControlled ||
              shouldPlayHover
            ) {
              void video.play().catch(() => {});
            }
          }}
          style={{ objectPosition: media.objectPosition ?? "50% 50%" }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
            mode === "hover"
              ? shouldPlayHover
                ? "opacity-100"
                : "opacity-0"
              : "opacity-100",
            mediaClassName
          )}
        />
      )}
    </div>
  );
}
