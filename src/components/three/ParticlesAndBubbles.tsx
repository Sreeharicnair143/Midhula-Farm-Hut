"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { aquaticScrollState } from "@/lib/scroll-state";

const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + aPhase) * 0.32;
    pos.x += cos(uTime * 0.32 + aPhase * 1.4) * 0.24;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * uSize * (220.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.25 + 0.45 * sin(uTime * 0.9 + aPhase);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(uColor, soft * clamp(vAlpha, 0.1, 0.65));
  }
`;

interface BubbleSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  scale: number;
  wobble: number;
}

export function ParticlesAndBubbles({ isMobile }: { isMobile: boolean }) {
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const bubbleMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particleCount = isMobile ? 110 : 320;
  const bubbleCount = isMobile ? 16 : 42;

  const { particleGeo, particleUniforms } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Deterministic pseudo-random spread for SSR/hydration stability
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 39.425) * 43758.5453;
      const u1 = r1 - Math.floor(r1);
      const u2 = r2 - Math.floor(r2);
      const u3 = r3 - Math.floor(r3);

      positions[i * 3] = (u1 - 0.5) * 18;
      positions[i * 3 + 1] = (u2 - 0.5) * 12 - 1.5;
      positions[i * 3 + 2] = -1.2 - u3 * 8.5;
      scales[i] = 0.5 + (i % 5) * 0.25;
      phases[i] = u1 * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const uniforms = {
      uTime: { value: 0 },
      uSize: { value: isMobile ? 0.85 : 1.0 },
      uColor: { value: new THREE.Color("#9BE5E8") },
    };

    return { particleGeo: geo, particleUniforms: uniforms };
  }, [particleCount, isMobile]);

  const bubbleSeeds = useMemo<BubbleSeed[]>(() => {
    const seeds: BubbleSeed[] = [];
    for (let i = 0; i < bubbleCount; i++) {
      const s1 = Math.sin(i * 45.123) * 19432.1;
      const s2 = Math.sin(i * 91.771) * 19432.1;
      const s3 = Math.sin(i * 17.519) * 19432.1;
      const u1 = s1 - Math.floor(s1);
      const u2 = s2 - Math.floor(s2);
      const u3 = s3 - Math.floor(s3);
      seeds.push({
        x: (u1 - 0.5) * 13,
        y: (u2 - 0.5) * 10 - 2,
        z: -1.5 - u3 * 5.5,
        speed: 0.45 + u2 * 0.65,
        scale: 0.025 + u3 * 0.055,
        wobble: u1 * Math.PI * 2,
      });
    }
    return seeds;
  }, [bubbleCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value += delta;
    }

    if (bubbleMeshRef.current) {
      const parallaxX = aquaticScrollState.pointerX * 0.35;
      for (let i = 0; i < bubbleSeeds.length; i++) {
        const b = bubbleSeeds[i];
        const cycleY = ((b.y + t * b.speed + 6) % 11) - 6.5;
        const x = b.x + Math.sin(t * 1.4 + b.wobble) * 0.14 + parallaxX;
        dummy.position.set(x, cycleY, b.z);
        dummy.scale.setScalar(b.scale);
        dummy.updateMatrix();
        bubbleMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      bubbleMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <points geometry={particleGeo}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <instancedMesh
        ref={bubbleMeshRef}
        args={[undefined, undefined, bubbleCount]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial
          color="#BCEEEF"
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}
