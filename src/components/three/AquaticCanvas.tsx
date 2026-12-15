"use client";

import { Component, type ReactNode, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { aquaticScrollState } from "@/lib/scroll-state";
import { AquaticScene } from "./AquaticScene";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function StaticCausticFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(72,205,210,0.18)_0%,rgba(20,27,32,0.7)_48%,#090D10_100%)]"
    >
      <div className="caustic-sheen absolute inset-0 opacity-65" />
    </div>
  );
}

export function AquaticCanvas() {
  const [supported, setSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    setSupported(detectWebGLSupport());
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");

    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const handleMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    const handleMobileChange = (e: MediaQueryListEvent) =>
      setIsMobile(e.matches);

    mqMotion.addEventListener("change", handleMotionChange);
    mqMobile.addEventListener("change", handleMobileChange);

    // Pause 3D render loop once scrolled past Section 2 (#journey)
    const handleScroll = () => {
      const journeyEl = document.getElementById("journey");
      const cutoff = journeyEl
        ? journeyEl.offsetTop + journeyEl.offsetHeight + 180
        : window.innerHeight * 3.0;
      const shouldRun = window.scrollY < cutoff;
      aquaticScrollState.canvasVisible = shouldRun;
      setActive((prev) => (prev !== shouldRun ? shouldRun : prev));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      aquaticScrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      aquaticScrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      mqMotion.removeEventListener("change", handleMotionChange);
      mqMobile.removeEventListener("change", handleMobileChange);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  if (!supported || reducedMotion) {
    return <StaticCausticFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticCausticFallback />}>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
          active ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Canvas
          dpr={[1, isMobile ? 1.25 : 1.5]}
          camera={{
            position: [0, 1.45, 5.2],
            fov: isMobile ? 52 : 46,
            near: 0.1,
            far: 45,
          }}
          frameloop={active ? "always" : "never"}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
        >
          <AquaticScene isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
