"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import type { SkillItem } from "@/types/portfolio";

interface SkillsConstellationProps {
  skills: SkillItem[];
  selectedSkillId: string | null;
  onSelectSkill: (skill: SkillItem) => void;
}

function ConstellationNodes({
  skills,
  selectedSkillId,
  onSelectSkill,
}: SkillsConstellationProps) {
  const groupRef = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    return skills.map((_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / Math.max(skills.length, 1));
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const radius = 2.35;
      return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.72,
        radius * Math.sin(phi) * Math.sin(theta)
      );
    });
  }, [skills]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.1 + state.pointer.x * 0.28;
    groupRef.current.rotation.x = state.pointer.y * 0.14;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#38BDF8" />
      <pointLight position={[-4, -3, 2]} intensity={1.5} color="#34D399" />

      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[0.3, 24, 24]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.55}
            roughness={0.2}
          />
        </mesh>

        {skills.map((skill, idx) => {
          const pos = positions[idx];
          const isSelected = skill.id === selectedSkillId;
          const isProd = skill.status === "production";
          const color = isSelected
            ? "#E2E8F0"
            : isProd
            ? "#38BDF8"
            : "#34D399";

          return (
            <group key={skill.id}>
              <Line
                points={[
                  [0, 0, 0],
                  [pos.x, pos.y, pos.z],
                ]}
                color={isSelected ? "#38BDF8" : "#E2E8F0"}
                transparent
                opacity={isSelected ? 0.65 : 0.14}
                lineWidth={1}
              />
              <mesh
                position={[pos.x, pos.y, pos.z]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSkill(skill);
                }}
              >
                <sphereGeometry args={[isSelected ? 0.14 : 0.09, 16, 16]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={isSelected ? 0.9 : 0.45}
                />
                <Html center distanceFactor={7} style={{ pointerEvents: "none" }}>
                  <span
                    style={{
                      whiteSpace: "nowrap",
                      borderRadius: "6px",
                      padding: "2px 6px",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      background: isSelected
                        ? "rgba(21,18,15,0.95)"
                        : "rgba(13,11,9,0.78)",
                      color: isSelected ? "#38BDF8" : "#E2E8F0",
                      border: isSelected
                        ? "1px solid rgba(56,189,248,0.7)"
                        : "1px solid rgba(226,232,240,0.12)",
                    }}
                  >
                    {skill.name}
                  </span>
                </Html>
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}

export function SkillsConstellation({
  skills,
  selectedSkillId,
  onSelectSkill,
}: SkillsConstellationProps) {
  const [webGLReady] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  });

  if (!webGLReady) {
    return (
      <div
        style={{
          display: "flex",
          minHeight: "360px",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "16px",
          border: "1px solid rgba(226,232,240,0.12)",
          background: "#0F1623",
          padding: "24px",
          textAlign: "center",
          color: "#94A3B8",
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: "12px",
        }}
      >
        3D Constellation requires WebGL. Switch to Physics Pit to interact.
      </div>
    );
  }

  return (
    <div
      style={{
        height: "420px",
        width: "100%",
        overflow: "hidden",
        borderRadius: "16px",
        border: "1px solid rgba(226,232,240,0.14)",
        background: "radial-gradient(circle at 50% 50%, #0B1220 0%, #070B12 100%)",
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ConstellationNodes
          skills={skills}
          selectedSkillId={selectedSkillId}
          onSelectSkill={onSelectSkill}
        />
      </Canvas>
    </div>
  );
}
