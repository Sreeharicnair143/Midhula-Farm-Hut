"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { aquaticScrollState } from "@/lib/scroll-state";

const causticFloorVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const causticFloorFragment = /* glsl */ `
  uniform float uTime;
  uniform float uDive;
  varying vec2 vUv;

  float causticMesh(vec2 uv, float t) {
    vec2 p = uv * 9.0;
    float a = sin(p.x + t * 0.7 + cos(p.y * 1.4 - t * 0.5));
    float b = cos(p.y * 1.3 - t * 0.6 + sin(p.x * 1.2 + t * 0.4));
    float v = abs(a + b) * 0.5;
    return pow(1.0 - clamp(v, 0.0, 1.0), 3.6);
  }

  void main() {
    float c1 = causticMesh(vUv, uTime * 0.55);
    float c2 = causticMesh(vUv * 1.45 + vec2(0.17, 0.31), -uTime * 0.42);
    float pattern = clamp(c1 * 0.65 + c2 * 0.55, 0.0, 1.0);

    vec3 cyan = vec3(0.282, 0.804, 0.824);
    vec3 lime = vec3(0.663, 0.847, 0.306);
    vec3 color = mix(cyan, lime, smoothstep(0.45, 0.95, pattern) * 0.35);

    float radial = smoothstep(0.6, 0.05, length(vUv - vec2(0.5)));
    float depthGain = 0.08 + smoothstep(0.15, 0.95, uDive) * 0.22;

    gl_FragColor = vec4(color, pattern * radial * depthGain);
  }
`;

export function CausticFloor() {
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
    <mesh position={[0, -5.6, -3.5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[28, 22, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={causticFloorVertex}
        fragmentShader={causticFloorFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
