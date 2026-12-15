"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import * as THREE from "three";
import { aquaticScrollState } from "@/lib/scroll-state";
import { WaterSurface } from "./WaterSurface";
import { LightRays } from "./LightRays";
import { ParticlesAndBubbles } from "./ParticlesAndBubbles";
import { CausticFloor } from "./CausticFloor";

/**
 * Purely atmospheric freshwater WebGL environment for both desktop and mobile:
 * - Animated water surface refraction plane
 * - Volumetric sunlight shafts (god rays)
 * - Freshwater caustic projection shimmer
 * - Instanced floating particles & rising micro-bubbles
 * - Scroll-linked camera descent & subtle pointer parallax
 */
export function AquaticScene({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();
  const fogRef = useRef<THREE.FogExp2>(null);
  const surfaceColor = useRef(new THREE.Color("#0B161B"));
  const midColor = useRef(new THREE.Color("#091216"));
  const deepColor = useRef(new THREE.Color("#090D10"));
  const workingColor = useRef(new THREE.Color("#0B161B"));

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const dive = aquaticScrollState.diveProgress;

    const targetY =
      THREE.MathUtils.lerp(1.45, -3.65, dive) +
      aquaticScrollState.pointerY * (isMobile ? 0.1 : 0.24);
    const targetX =
      Math.sin(t * 0.18) * 0.12 +
      aquaticScrollState.pointerX * (isMobile ? 0.14 : 0.42);
    const targetZ = THREE.MathUtils.lerp(5.2, 4.15, dive);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);

    const lookY = targetY - THREE.MathUtils.lerp(0.1, 0.48, dive);
    camera.lookAt(aquaticScrollState.pointerX * 0.2, lookY, -3.5);

    if (fogRef.current) {
      if (dive < 0.5) {
        workingColor.current.lerpColors(
          surfaceColor.current,
          midColor.current,
          dive * 2
        );
      } else {
        workingColor.current.lerpColors(
          midColor.current,
          deepColor.current,
          (dive - 0.5) * 2
        );
      }
      fogRef.current.color.copy(workingColor.current);
      fogRef.current.density = THREE.MathUtils.lerp(0.062, 0.115, dive);
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#0B161B", 0.068]} />
      <ambientLight intensity={0.45} color="#7CE0E3" />
      <directionalLight position={[2, 8, 3]} intensity={1.0} color="#F3F5F3" />

      <WaterSurface />
      <LightRays isMobile={isMobile} />
      <ParticlesAndBubbles isMobile={isMobile} />
      <CausticFloor />

      <AdaptiveDpr pixelated />
    </>
  );
}
