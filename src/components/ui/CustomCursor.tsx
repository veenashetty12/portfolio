"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function useCanShowCursor() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

interface TargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
  label: string;
}

export function CustomCursor() {
  const enabled = useCanShowCursor();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = (e.target as HTMLElement | null)?.closest(
        "a, button, [role='button'], [data-cursor]"
      ) as HTMLElement | null;

      if (el) {
        const rect = el.getBoundingClientRect();
        const customLabel = el.getAttribute("data-cursor");
        const label =
          customLabel ||
          (el.tagName === "A" ? "LINK · 1.00" : "ACTION · 1.00");
        setTargetRect({
          left: rect.left - 4,
          top: rect.top - 4,
          width: rect.width + 8,
          height: rect.height + 8,
          label,
        });
      } else {
        setTargetRect(null);
      }
    };

    const onScroll = () => {
      setTargetRect(null);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.25;
      currentY += (targetY - currentY) * 0.25;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      {/* Snap-to-element HUD targeting brackets */}
      {targetRect && (
        <div
          className="fixed transition-all duration-150 ease-out"
          style={{
            left: `${targetRect.left}px`,
            top: `${targetRect.top}px`,
            width: `${targetRect.width}px`,
            height: `${targetRect.height}px`,
          }}
        >
          <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-[#EAAA00]" />
          <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-[#EAAA00]" />
          <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-[#EAAA00]" />
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-[#EAAA00]" />
          <span className="absolute -top-5 left-0 rounded bg-[#3A0F34] px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-[#EAAA00]">
            [ {targetRect.label} ]
          </span>
        </div>
      )}

      {/* Precision center dot */}
      <div
        className="fixed h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DDE3E8] bg-[#3A0F34]"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
        }}
      />
    </div>
  );
}
