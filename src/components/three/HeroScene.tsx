"use client";

import React, { Component, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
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

function CosmicGeometry({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = state.pointer.x * 0.35;
      const targetY = state.pointer.y * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + t * 0.08,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY + Math.sin(t * 0.3) * 0.08,
        0.05
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.14;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.18;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#EAAA00" />
      <pointLight position={[-5, -3, 3]} intensity={1.4} color="#38BDF8" />

      <group ref={groupRef} position={isMobile ? [0, 0.2, -1] : [1.8, 0, -0.5]}>
        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
          <mesh>
            <icosahedronGeometry args={[1.65, 1]} />
            <meshStandardMaterial
              color="#EAAA00"
              wireframe
              transparent
              opacity={0.22}
              emissive="#EAAA00"
              emissiveIntensity={0.25}
            />
          </mesh>

          <mesh ref={innerRef}>
            <octahedronGeometry args={[0.92, 0]} />
            <meshStandardMaterial
              color="#15120F"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.75}
              emissive="#EAAA00"
              emissiveIntensity={0.18}
            />
          </mesh>

          <mesh ref={ringRef} rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[2.35, 0.014, 16, 96]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={0.45}
              transparent
              opacity={0.45}
            />
          </mesh>
        </Float>
      </group>

      <Sparkles
        count={isMobile ? 22 : 55}
        scale={[12, 8, 6]}
        size={isMobile ? 1.4 : 1.8}
        speed={0.22}
        opacity={0.45}
        color="#EAAA00"
      />
    </>
  );
}

function StaticCosmicFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="cosmic-grid absolute inset-0 opacity-50" />
      <div className="absolute right-[10%] top-[18%] h-72 w-72 rounded-full bg-[#EAAA00]/12 blur-3xl" />
      <div className="absolute left-[8%] bottom-[15%] h-64 w-64 rounded-full bg-[#3A0F34]/10 blur-3xl" />
    </div>
  );
}

export function HeroScene() {
  const [canRenderWebGL] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      return false;
    }
  });

  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const fallback = useMemo(() => <StaticCosmicFallback />, []);

  if (!canRenderWebGL) {
    return fallback;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="cosmic-grid absolute inset-0 opacity-30" />
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6], fov: 48 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <CosmicGeometry isMobile={isMobile} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
