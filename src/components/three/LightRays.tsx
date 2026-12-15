"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { aquaticScrollState } from "@/lib/scroll-state";

const rayVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const rayFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float verticalFade = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
    float horizontalFade = sin(vUv.x * 3.14159265);
    horizontalFade = pow(max(horizontalFade, 0.0), 2.1);

    float shimmer = 0.72 + 0.28 * sin(vUv.x * 10.0 + uTime * 0.7 + vUv.y * 2.5);
    float alpha = verticalFade * horizontalFade * shimmer * uIntensity;

    gl_FragColor = vec4(uColor, alpha);
  }
`;

interface RaySpec {
  x: number;
  y: number;
  z: number;
  rotZ: number;
  width: number;
  height: number;
  color: string;
  speed: number;
  phase: number;
}

const RAY_SPECS: RaySpec[] = [
  { x: -3.8, y: 0.9, z: -4.2, rotZ: -0.22, width: 3.4, height: 11, color: "#48CDD2", speed: 0.45, phase: 0.0 },
  { x: -0.9, y: 1.2, z: -3.1, rotZ: -0.14, width: 4.2, height: 12, color: "#F3F5F3", speed: 0.38, phase: 1.4 },
  { x: 2.3, y: 0.8, z: -4.6, rotZ: -0.26, width: 3.6, height: 11.5, color: "#48CDD2", speed: 0.52, phase: 2.7 },
  { x: 4.8, y: 1.1, z: -5.8, rotZ: -0.18, width: 2.8, height: 10.5, color: "#A9D84E", speed: 0.41, phase: 4.1 },
];

export function LightRays({ isMobile }: { isMobile: boolean }) {
  const matRefs = useRef<Array<THREE.ShaderMaterial | null>>([]);
  const meshRefs = useRef<Array<THREE.Mesh | null>>([]);

  const activeSpecs = useMemo(
    () => (isMobile ? RAY_SPECS.slice(0, 2) : RAY_SPECS),
    [isMobile]
  );

  const uniformsList = useMemo(
    () =>
      activeSpecs.map((spec) => ({
        uTime: { value: spec.phase },
        uIntensity: { value: 0.14 },
        uColor: { value: new THREE.Color(spec.color) },
      })),
    [activeSpecs]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dive = aquaticScrollState.diveProgress;
    // Rays peak during chapters 01 & 02, then soften deeper down
    const diveCurve = 0.11 + Math.sin(Math.min(dive, 0.85) * Math.PI) * 0.11;

    activeSpecs.forEach((spec, idx) => {
      const mat = matRefs.current[idx];
      const mesh = meshRefs.current[idx];
      if (mat) {
        mat.uniforms.uTime.value += delta * spec.speed;
        mat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
          mat.uniforms.uIntensity.value,
          diveCurve,
          0.08
        );
      }
      if (mesh) {
        mesh.position.x = spec.x + Math.sin(t * 0.25 + spec.phase) * 0.35 + aquaticScrollState.pointerX * 0.25;
      }
    });
  });

  return (
    <group>
      {activeSpecs.map((spec, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={[spec.x, spec.y, spec.z]}
          rotation={[0, 0, spec.rotZ]}
        >
          <planeGeometry args={[spec.width, spec.height, 1, 1]} />
          <shaderMaterial
            ref={(el) => {
              matRefs.current[idx] = el;
            }}
            vertexShader={rayVertexShader}
            fragmentShader={rayFragmentShader}
            uniforms={uniformsList[idx]}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}
