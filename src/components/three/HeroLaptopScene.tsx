"use client";

import React, { Component, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import {
  ArrowUpRight,
  Award,
  Code2,
  Cpu,
  FolderGit2,
  Mail,
  Terminal,
  User,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  PROFILE,
  PROJECTS,
  RESUME_SKILL_GROUPS,
  SOCIAL_LINKS,
} from "@/data/portfolio";

type ScreenTab = "overview" | "projects" | "skills" | "terminal" | "contact";

function LaptopScreenOS({ scrollProgress }: { scrollProgress: number }) {
  const [tab, setTab] = useState<ScreenTab>("overview");
  const [selectedProjIdx, setSelectedProjIdx] = useState(0);
  const [cliInput, setCliInput] = useState("");
  const [cliLines, setCliLines] = useState<string[]>([
    "$ whoami -> Veena M (SDE · Java Backend & Full-Stack)",
    "$ status -> Open to SDE / Full-Stack Roles",
  ]);

  // Portal transition when scrolling past 62% of the hero runway
  const showPortalTitle = scrollProgress > 0.62;
  const showBootRing = scrollProgress > 0.28 && scrollProgress <= 0.62;

  const featuredProjects = PROJECTS.slice(0, 4);
  const activeProject = featuredProjects[selectedProjIdx] ?? featuredProjects[0];

  const handleCliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    if (!cmd) return;
    let reply = `unknown: "${cmd}". try: help, projects, skills, contact`;
    if (cmd === "help") {
      reply = "commands: whoami | projects | skills | achievements | contact | clear";
    } else if (cmd === "whoami") {
      reply = "Veena M · MCA (8.7/10) · React, Next.js, Node.js, Java, PostgreSQL";
    } else if (cmd === "projects") {
      reply = featuredProjects.map((p) => p.title).join(" · ");
    } else if (cmd === "skills") {
      reply = "TypeScript, Java, Spring Boot, Next.js, Node.js, PostgreSQL, Docker";
    } else if (cmd === "achievements") {
      reply = "1st Place HACK VVCE CTF 2026 · Winner FutureX CTF · 2x Runner-up";
    } else if (cmd === "contact") {
      reply = `${PROFILE.email} · github.com/veenashetty12`;
    } else if (cmd === "clear") {
      setCliLines([]);
      setCliInput("");
      return;
    }
    setCliLines((prev) => [...prev.slice(-4), `$ ${cmd}`, `-> ${reply}`]);
    setCliInput("");
  };

  const tabs: Array<{ id: ScreenTab; label: string; icon: typeof User }> = [
    { id: "overview", label: "Overview", icon: User },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "terminal", label: "CLI", icon: Terminal },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  if (showBootRing) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-[8px] bg-[#0D0B09] text-[#DDE3E8] select-none">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#DDE3E8]/15 border-t-[#EAAA00]" />
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#9C948A] uppercase">
          Loading Selected Work...
        </p>
      </div>
    );
  }

  if (showPortalTitle) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-[8px] bg-[#0D0B09] text-center text-[#DDE3E8] select-none">
        <span className="font-mono text-[10px] tracking-[0.28em] text-[#EAAA00] uppercase">
          01 / Projects
        </span>
        <h3 className="font-display text-3xl font-bold tracking-tight text-[#DDE3E8]">
          Selected{" "}
          <span className="font-serif-italic font-normal text-[#EAAA00]">
            Work
          </span>
        </h3>
        <p className="font-mono text-[9px] text-[#9C948A]">
          BehaviorOS · SalonFlow · RiskGuard
        </p>
      </div>
    );
  }

  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[8px] bg-[#0D0B09] text-[#DDE3E8] select-none"
    >
      {/* Top macOS-style OS Bar */}
      <div className="flex items-center justify-between border-b border-[#DDE3E8]/10 bg-[#15120F] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-1.5 font-mono text-[9px] text-[#EAAA00]">
            veena-os://portfolio
          </span>
        </div>

        <div className="flex items-center gap-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[9px] transition-colors ${
                  active
                    ? "bg-[#EAAA00] font-bold text-[#0D0B09]"
                    : "text-[#9C948A] hover:bg-[#DDE3E8]/10 hover:text-[#DDE3E8]"
                }`}
              >
                <Icon className="h-2.5 w-2.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Screen Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {tab === "overview" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] text-[#EAAA00] uppercase">
                  SDE · Java Backend · Full-Stack
                </p>
                <h3 className="font-display text-base font-bold text-[#DDE3E8]">
                  {PROFILE.name}
                </h3>
              </div>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] text-emerald-300">
                MCA · CGPA 8.7
              </span>
            </div>

            <p className="text-[10px] leading-relaxed text-[#9C948A]">
              {PROFILE.intro}
            </p>

            <div className="grid grid-cols-2 gap-1.5">
              {[
                { k: "BehaviorOS", v: "-1.8s Latency · <10ms ML" },
                { k: "SalonFlow", v: "Java 21 · Spring Boot 3.3" },
                { k: "RiskGuard", v: "AI Agent Auth · 4-Tier" },
                { k: "CTFs", v: "1st Place HACK VVCE 2026" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded border border-[#DDE3E8]/10 bg-[#15120F] p-1.5"
                >
                  <p className="font-mono text-[8px] text-[#EAAA00]">{m.k}</p>
                  <p className="font-mono text-[9px] text-[#DDE3E8]">{m.v}</p>
                </div>
              ))}
            </div>

            <div className="rounded border border-[#DDE3E8]/10 bg-[#15120F] p-2">
              <div className="mb-1 flex items-center gap-1 font-mono text-[8px] text-[#EAAA00]">
                <Award className="h-2.5 w-2.5" />
                <span>RECOGNITION</span>
              </div>
              <p className="text-[9px] text-[#9C948A]">
                {ACHIEVEMENTS.map((a) => `${a.title} (${a.year})`).join(" · ")}
              </p>
            </div>
          </div>
        )}

        {tab === "projects" && (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1">
              {featuredProjects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProjIdx(idx)}
                  className={`rounded px-2 py-0.5 font-mono text-[9px] ${
                    idx === selectedProjIdx
                      ? "bg-[#DDE3E8] font-bold text-[#0D0B09]"
                      : "border border-[#DDE3E8]/15 bg-[#15120F] text-[#9C948A]"
                  }`}
                >
                  0{idx + 1} {p.title}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-[#DDE3E8]/12 bg-[#15120F] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-xs font-bold text-[#DDE3E8]">
                  {activeProject.title}
                </h4>
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[9px] text-[#EAAA00] hover:underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
              <p className="mt-1 text-[9px] leading-relaxed text-[#9C948A]">
                {activeProject.shortDescription}
              </p>

              {activeProject.architecture && (
                <div className="mt-2 grid grid-cols-2 gap-1">
                  {activeProject.architecture.map((node, i) => (
                    <div
                      key={node.label}
                      className="rounded border border-[#DDE3E8]/10 bg-[#0D0B09] p-1"
                    >
                      <p className="font-mono text-[8px] text-[#EAAA00]">
                        0{i + 1} {node.label}
                      </p>
                      <p className="line-clamp-2 text-[8px] text-[#9C948A]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "skills" && (
          <div className="space-y-1.5">
            {RESUME_SKILL_GROUPS.map((g) => (
              <div
                key={g.label}
                className="rounded border border-[#DDE3E8]/10 bg-[#15120F] p-2"
              >
                <div className="flex items-center gap-1.5">
                  <Code2 className="h-2.5 w-2.5 text-[#EAAA00]" />
                  <span className="font-mono text-[9px] font-bold text-[#DDE3E8]">
                    {g.label}
                  </span>
                </div>
                <p className="mt-0.5 text-[9px] text-[#9C948A]">{g.items}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "terminal" && (
          <div className="flex h-full flex-col justify-between rounded border border-[#DDE3E8]/10 bg-[#15120F] p-2 font-mono text-[9px]">
            <div className="space-y-1 overflow-y-auto">
              {cliLines.map((line, i) => (
                <p
                  key={i}
                  className={
                    line.startsWith("$") ? "text-[#EAAA00]" : "text-[#9C948A]"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
            <form
              onSubmit={handleCliSubmit}
              className="mt-2 flex items-center gap-1.5 border-t border-[#DDE3E8]/10 pt-1.5"
            >
              <span className="text-[#EAAA00]">$</span>
              <input
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                placeholder="type help, projects, skills..."
                className="w-full bg-transparent text-[9px] text-[#DDE3E8] placeholder:text-[#9C948A]/60 focus:outline-none"
              />
            </form>
          </div>
        )}

        {tab === "contact" && (
          <div className="space-y-2">
            <div className="rounded border border-[#DDE3E8]/10 bg-[#15120F] p-2">
              <p className="font-mono text-[8px] text-[#EAAA00]">DIRECT</p>
              <p className="text-[10px] font-semibold text-[#DDE3E8]">
                {PROFILE.email}
              </p>
              <p className="font-mono text-[9px] text-[#9C948A]">
                {PROFILE.phone} · {PROFILE.location}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-[#DDE3E8]/12 bg-[#15120F] px-2 py-1.5 font-mono text-[9px] text-[#DDE3E8] hover:border-[#EAAA00]"
                >
                  <span>{s.name}</span>
                  <ArrowUpRight className="h-2.5 w-2.5 text-[#EAAA00]" />
                </a>
              ))}
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded bg-[#DDE3E8] px-2 py-1.5 font-mono text-[9px] font-bold text-[#0D0B09] hover:bg-[#EAAA00]"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#DDE3E8]/10 bg-[#15120F] px-3 py-1 font-mono text-[8px] text-[#9C948A]">
        <span>Interactive Portfolio OS</span>
        <span className="text-[#EAAA00]">Click tabs or scroll ↓</span>
      </div>
    </div>
  );
}

function ProceduralSilverLaptop({ scrollProgress }: { scrollProgress: number }) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // Lid stays open for interactive use at 0, widens slightly on scroll portal
    if (lidRef.current) {
      const targetLid = THREE.MathUtils.lerp(-0.24, -0.05, p);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        targetLid,
        0.1
      );
    }

    if (rootRef.current) {
      const straightWeight = Math.min(1, p * 1.8);
      const baseRotY = THREE.MathUtils.lerp(-0.24, 0, straightWeight);
      const baseRotX = THREE.MathUtils.lerp(0.14, 0.02, straightWeight);

      const pointerX = state.pointer.x * 0.14 * (1 - straightWeight);
      const pointerY = state.pointer.y * 0.08 * (1 - straightWeight);

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        baseRotY + pointerX,
        0.08
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        baseRotX - pointerY,
        0.08
      );

      // Zoom laptop smoothly toward camera during final 40% of hero runway
      const zoomPhase = THREE.MathUtils.clamp((p - 0.55) / 0.45, 0, 1);
      const targetZ = THREE.MathUtils.lerp(0, 2.2, zoomPhase);
      const targetY = THREE.MathUtils.lerp(-0.35, -0.18, zoomPhase);
      rootRef.current.position.z = THREE.MathUtils.lerp(
        rootRef.current.position.z,
        targetZ,
        0.1
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        0.1
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.35, 0]} scale={1.08}>
      <RoundedBox args={[3.4, 0.12, 2.25]} radius={0.05} smoothness={4}>
        <meshStandardMaterial
          color="#C9D0D8"
          metalness={0.85}
          roughness={0.22}
        />
      </RoundedBox>

      <mesh position={[0, 0.062, -0.18]}>
        <boxGeometry args={[2.95, 0.01, 1.15]} />
        <meshStandardMaterial color="#181512" roughness={0.6} metalness={0.2} />
      </mesh>

      {[-0.58, -0.38, -0.18, 0.02, 0.22].map((zPos, rIdx) => (
        <mesh key={rIdx} position={[0, 0.072, zPos]}>
          <boxGeometry args={[2.82, 0.014, 0.14]} />
          <meshStandardMaterial color="#25211D" roughness={0.5} />
        </mesh>
      ))}

      <mesh position={[0, 0.063, 0.66]}>
        <boxGeometry args={[1.1, 0.008, 0.62]} />
        <meshStandardMaterial
          color="#9CA5B0"
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0.08, -1.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 2.7, 16]} />
        <meshStandardMaterial color="#2A2622" metalness={0.7} roughness={0.3} />
      </mesh>

      <group ref={lidRef} position={[0, 0.08, -1.06]}>
        <RoundedBox
          args={[3.4, 2.18, 0.07]}
          radius={0.05}
          smoothness={4}
          position={[0, 1.09, 0]}
        >
          <meshStandardMaterial
            color="#D0D7DF"
            metalness={0.86}
            roughness={0.2}
          />
        </RoundedBox>

        <mesh position={[0, 1.09, 0.036]}>
          <planeGeometry args={[3.22, 2.02]} />
          <meshStandardMaterial color="#0A0908" roughness={0.4} />
        </mesh>

        <Html
          transform
          position={[0, 1.09, 0.042]}
          distanceFactor={2.62}
          style={{
            width: "470px",
            height: "294px",
          }}
        >
          <LaptopScreenOS scrollProgress={scrollProgress} />
        </Html>
      </group>
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroLaptopScene({
  scrollProgress = 0,
}: {
  scrollProgress?: number;
}) {
  const [canRenderWebGL] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      return false;
    }
  });

  const fallback = useMemo(
    () => (
      <div className="mx-auto w-full max-w-[540px] rounded-2xl border border-[#DDE3E8]/20 bg-[#15120F] p-3 shadow-2xl">
        <div className="h-[340px] w-full">
          <LaptopScreenOS scrollProgress={scrollProgress} />
        </div>
      </div>
    ),
    [scrollProgress]
  );

  if (!canRenderWebGL) {
    return fallback;
  }

  return (
    <div className="relative h-[400px] w-full sm:h-[470px] lg:h-[520px]">
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.05, 4.45], fov: 40 }}
          gl={{ antialias: true, alpha: true }}
          className="h-full w-full"
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.8} color="#DDE3E8" />
          <pointLight position={[-4, 3, 3]} intensity={1.4} color="#EAAA00" />
          <pointLight position={[3, -2, 2]} intensity={0.9} color="#38BDF8" />

          <ProceduralSilverLaptop scrollProgress={scrollProgress} />

          <Sparkles
            count={32}
            scale={[7, 5, 4]}
            size={1.4}
            speed={0.2}
            opacity={0.45}
            color="#EAAA00"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
