/**
 * ParticleBackground
 * -------------------
 * Purely decorative animated 3D particle field rendered behind the hero section.
 * Uses react-three-fiber for declarative Three.js scene management.
 * Marked aria-hidden since it conveys no content — screen readers should skip it.
 *
 * Palette: Midnight Navy & Burgundy (locked — see DESIGN_SYSTEM.md).
 * Particles use navy-light as the base tone (cohesive with cyan logo's cool
 * family) with a small fraction tinted burgundy for the one warm accent —
 * matches the "rare accent" rule rather than introducing indigo or cyan here.
 */
"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const navyRef = useRef<THREE.Points>(null);
  const burgundyRef = useRef<THREE.Points>(null);

  const totalCount = 800;
  // ~85% navy, ~15% burgundy — burgundy stays the rare accent, not a 50/50 mix
  const burgundyCount = Math.round(totalCount * 0.15);
  const navyCount = totalCount - burgundyCount;

  const navyPositions = useMemo(() => {
    const arr = new Float32Array(navyCount * 3);
    for (let i = 0; i < navyCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [navyCount]);

  const burgundyPositions = useMemo(() => {
    const arr = new Float32Array(burgundyCount * 3);
    for (let i = 0; i < burgundyCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [burgundyCount]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (navyRef.current) {
      navyRef.current.rotation.y = t * 0.02;
      navyRef.current.rotation.x = t * 0.01;
    }
    if (burgundyRef.current) {
      burgundyRef.current.rotation.y = t * 0.02;
      burgundyRef.current.rotation.x = t * 0.01;
    }
  });

  return (
    <>
      <points ref={navyRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={navyCount}
            array={navyPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#3D5A8A"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
      <points ref={burgundyRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={burgundyCount}
            array={burgundyPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#8E2A3D"
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function ParticleBackground() {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <Particles />
      </Canvas>
    </div>
  );
}