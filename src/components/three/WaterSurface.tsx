"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { aquaticScrollState } from "@/lib/scroll-state";

const surfaceVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave1 = sin(pos.x * 0.65 + uTime * 0.9) * cos(pos.y * 0.55 + uTime * 0.7) * 0.16;
    float wave2 = sin(pos.x * 1.4 - uTime * 1.3 + pos.y * 1.1) * 0.07;
    pos.z += wave1 + wave2;
    vElevation = wave1 + wave2;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const surfaceFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uDive;
  varying vec2 vUv;
  varying float vElevation;

  float causticPattern(vec2 uv, float t) {
    vec2 p = uv * 7.5;
    float a = sin(p.x + t * 0.8 + sin(p.y * 1.3 - t * 0.6));
    float b = cos(p.y * 1.2 - t * 0.7 + cos(p.x * 1.1 + t * 0.5));
    float c = sin((p.x + p.y) * 0.9 + t * 0.9);
    float val = abs(a + b + c) / 3.0;
    return pow(1.0 - clamp(val, 0.0, 1.0), 3.2);
  }

  void main() {
    float c1 = causticPattern(vUv, uTime * 0.65);
    float c2 = causticPattern(vUv * 1.35 + vec2(0.24, 0.18), -uTime * 0.48);
    float caustics = clamp(c1 * 0.7 + c2 * 0.55, 0.0, 1.0);

    vec3 deepTint = vec3(0.035, 0.075, 0.095);
    vec3 cyanGlow = vec3(0.282, 0.804, 0.824);
    vec3 limeHint = vec3(0.663, 0.847, 0.306);
    vec3 pearlFoam = vec3(0.953, 0.961, 0.953);

    vec3 color = mix(deepTint, cyanGlow, caustics * 0.78 + clamp(vElevation * 2.2, 0.0, 0.35));
    color = mix(color, limeHint, smoothstep(0.55, 0.95, caustics) * 0.25);
    color = mix(color, pearlFoam, smoothstep(0.75, 1.0, caustics) * 0.45);

    float edgeFade = smoothstep(0.0, 0.22, vUv.x) *
                     smoothstep(1.0, 0.78, vUv.x) *
                     smoothstep(0.0, 0.22, vUv.y) *
                     smoothstep(1.0, 0.78, vUv.y);

    float diveFade = 1.0 - smoothstep(0.35, 0.98, uDive) * 0.55;
    float alpha = (0.28 + caustics * 0.52) * edgeFade * diveFade;

    gl_FragColor = vec4(color, alpha);
  }
`;

export function WaterSurface() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDive: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += delta;
    matRef.current.uniforms.uDive.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uDive.value,
      aquaticScrollState.diveProgress,
      0.08
    );
  });

  return (
    <mesh position={[0, 3.6, -2.5]} rotation={[-Math.PI / 2.25, 0, 0]}>
      <planeGeometry args={[28, 20, 48, 36]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={surfaceVertexShader}
        fragmentShader={surfaceFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
