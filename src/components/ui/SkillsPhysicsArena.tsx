"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { SkillItem } from "@/types/portfolio";

interface PillBody {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  w: number;
  h: number;
}

interface SkillsPhysicsArenaProps {
  skills: SkillItem[];
  selectedSkillId: string;
  onSelectSkill: (skill: SkillItem) => void;
}

export function SkillsPhysicsArena({
  skills,
  selectedSkillId,
  onSelectSkill,
}: SkillsPhysicsArenaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const bodiesRef = useRef<PillBody[]>([]);
  const physicsActiveRef = useRef(false);
  const wakePendingRef = useRef(false);
  const [physicsActive, setPhysicsActive] = useState(false);

  const dragRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    moved: boolean;
  } | null>(null);

  const layoutNeatRows = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const width = container.clientWidth || 640;
    const gapX = 10;
    const gapY = 12;
    let cursorX = 16;
    let cursorY = 18;

    bodiesRef.current = skills.map((skill) => {
      const pillEl = pillRefs.current[skill.id];
      const w = pillEl?.offsetWidth || 118;
      const h = pillEl?.offsetHeight || 34;

      if (cursorX + w > width - 16) {
        cursorX = 16;
        cursorY += h + gapY;
      }

      const body: PillBody = {
        id: skill.id,
        x: cursorX,
        y: cursorY,
        vx: 0,
        vy: 0,
        angle: 0,
        va: 0,
        w,
        h,
      };
      cursorX += w + gapX;
      return body;
    });

    for (const b of bodiesRef.current) {
      const el = pillRefs.current[b.id];
      if (el) {
        el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(0rad)`;
      }
    }
  }, [skills]);

  useEffect(() => {
    layoutNeatRows();

    const onResize = () => {
      if (!physicsActiveRef.current) layoutNeatRows();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [layoutNeatRows]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const step = () => {
      const container = containerRef.current;
      if (container && physicsActiveRef.current && !reducedMotion) {
        const boundsW = container.clientWidth;
        const boundsH = container.clientHeight;
        const bodies = bodiesRef.current;

        if (wakePendingRef.current) {
          wakePendingRef.current = false;
          for (const b of bodies) {
            if (dragRef.current?.id !== b.id) {
              b.vx = (Math.random() - 0.5) * 1.6;
              b.vy = Math.random() * 0.8;
              b.va = (Math.random() - 0.5) * 0.03;
            }
          }
        }

        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          if (dragRef.current?.id === b.id) continue;

          b.vy += 0.34;
          b.vx *= 0.985;
          b.vy *= 0.985;
          b.va *= 0.94;

          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.va;

          if (b.x < 8) {
            b.x = 8;
            b.vx *= -0.6;
            b.va += (Math.random() - 0.5) * 0.04;
          } else if (b.x + b.w > boundsW - 8) {
            b.x = boundsW - b.w - 8;
            b.vx *= -0.6;
            b.va += (Math.random() - 0.5) * 0.04;
          }

          if (b.y < 8) {
            b.y = 8;
            b.vy *= -0.5;
          } else if (b.y + b.h > boundsH - 8) {
            b.y = boundsH - b.h - 8;
            b.vy *= -0.45;
            b.angle *= 0.92;
            if (Math.abs(b.vy) < 0.35) b.vy = 0;
          }
        }

        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = a.x + a.w / 2 - (b.x + b.w / 2);
            const dy = a.y + a.h / 2 - (b.y + b.h / 2);
            const minX = (a.w + b.w) / 2 + 4;
            const minY = (a.h + b.h) / 2 + 4;

            if (Math.abs(dx) < minX && Math.abs(dy) < minY) {
              const overlapX = minX - Math.abs(dx);
              const overlapY = minY - Math.abs(dy);
              if (overlapX < overlapY) {
                const push = (dx >= 0 ? 1 : -1) * overlapX * 0.35;
                if (dragRef.current?.id !== a.id) a.x += push;
                if (dragRef.current?.id !== b.id) b.x -= push;
              } else {
                const push = (dy >= 0 ? 1 : -1) * overlapY * 0.35;
                if (dragRef.current?.id !== a.id) a.y += push;
                if (dragRef.current?.id !== b.id) b.y -= push;
              }
            }
          }
        }

        for (const b of bodies) {
          const el = pillRefs.current[b.id];
          if (el) {
            el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.angle.toFixed(3)}rad)`;
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    skill: SkillItem
  ) => {
    const container = containerRef.current;
    const body = bodiesRef.current.find((b) => b.id === skill.id);
    if (!container || !body) return;
    const rect = container.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: skill.id,
      offsetX: pointerX - body.x,
      offsetY: pointerY - body.y,
      lastX: pointerX,
      lastY: pointerY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    const container = containerRef.current;
    if (!drag || !container) return;

    const rect = container.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;
    const body = bodiesRef.current.find((b) => b.id === drag.id);
    if (!body) return;

    const dx = pointerX - drag.lastX;
    const dy = pointerY - drag.lastY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      drag.moved = true;
      if (!physicsActiveRef.current) {
        physicsActiveRef.current = true;
        wakePendingRef.current = true;
        setPhysicsActive(true);
      }
    }

    body.x = Math.max(
      8,
      Math.min(container.clientWidth - body.w - 8, pointerX - drag.offsetX)
    );
    body.y = Math.max(
      8,
      Math.min(container.clientHeight - body.h - 8, pointerY - drag.offsetY)
    );
    body.vx = dx * 0.65;
    body.vy = dy * 0.65;
    body.va = Math.max(-0.08, Math.min(0.08, dx * 0.005));

    const el = pillRefs.current[body.id];
    if (el) {
      el.style.transform = `translate3d(${body.x}px, ${body.y}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
    }

    drag.lastX = pointerX;
    drag.lastY = pointerY;
  };

  const handlePointerUp = (skill: SkillItem) => {
    const drag = dragRef.current;
    if (drag && !drag.moved) {
      onSelectSkill(skill);
    }
    dragRef.current = null;
  };

  const handleReset = () => {
    physicsActiveRef.current = false;
    setPhysicsActive(false);
    layoutNeatRows();
  };

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3E8]/10 pb-3">
        <span className="font-mono text-xs text-[#9C948A]">
          {physicsActive
            ? "Gravity Active · Throw & collide pills"
            : "Drag any pill to drop into gravity pit"}
        </span>
        {physicsActive && (
          <button
            type="button"
            onClick={handleReset}
            data-cursor="RESET · 1.00"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAAA00]/40 bg-[#0D0B09] px-3 py-1 font-mono text-[11px] font-semibold text-[#EAAA00] transition-colors hover:bg-[#EAAA00] hover:text-[#0D0B09]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div
        id="gravity-pit"
        ref={containerRef}
        data-cursor="DRAG · 0.88"
        className="cosmic-grid relative h-[360px] w-full overflow-hidden rounded-2xl border border-[#DDE3E8]/10 bg-[#0D0B09]/90 select-none touch-none"
      >
        {skills.map((skill) => {
          const isSelected = skill.id === selectedSkillId;
          const isProd = skill.status === "production";
          return (
            <button
              key={skill.id}
              ref={(el) => {
                pillRefs.current[skill.id] = el;
              }}
              type="button"
              onPointerDown={(e) => handlePointerDown(e, skill)}
              onPointerMove={handlePointerMove}
              onPointerUp={() => handlePointerUp(skill)}
              className={`absolute left-0 top-0 inline-flex cursor-grab items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold active:cursor-grabbing ${
                isSelected
                  ? "border-[#EAAA00] bg-[#EAAA00] text-[#0D0B09] shadow-[0_0_20px_rgba(234,170,0,0.35)]"
                  : "border-[#DDE3E8]/15 bg-[#15120F] text-[#DDE3E8] hover:border-[#EAAA00]/60"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isSelected
                    ? "bg-[#0D0B09]"
                    : isProd
                    ? "bg-[#EAAA00]"
                    : "bg-[#38BDF8]"
                }`}
              />
              <span>{skill.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
