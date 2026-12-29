"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

interface HolographicPortraitProps {
  src: string;
  name: string;
}

export function HolographicPortrait({ src, name }: HolographicPortraitProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 10,
      rotateY: px * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[385px]"
    >
      {/* Subtle plum shadow aura behind the frame */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.35, 0.55, 0.35],
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -inset-5 rounded-[2.25rem] bg-gradient-to-tr from-[#3A0F34]/25 via-[#3A0F34]/10 to-[#EAAA00]/20 blur-2xl"
      />

      {/* Orbiting subtle particles around the frame */}
      <motion.span
        aria-hidden="true"
        animate={{ y: [-6, 8, -6], opacity: [0.45, 0.95, 0.45] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-3 top-12 z-20 h-2.5 w-2.5 rounded-full bg-[#EAAA00] shadow-[0_0_12px_#EAAA00]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ y: [7, -7, 7], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none absolute -left-3 bottom-20 z-20 h-2 w-2 rounded-full bg-[#DDE3E8] shadow-[0_0_10px_#DDE3E8]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ x: [-4, 5, -4], opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
        className="pointer-events-none absolute left-10 -top-2.5 z-20 h-1.5 w-1.5 rounded-full bg-[#EAAA00] shadow-[0_0_8px_#EAAA00]"
      />

      {/* Gentle levitation wrapper */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transition: "transform 0.2s ease-out",
          }}
          className="relative overflow-hidden rounded-[1.85rem] p-[2px] shadow-[0_24px_70px_-15px_rgba(234,170,0,0.28)]"
        >
          {/* Animated rotating conic-gradient Gold & Silver border beam */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-[65%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_220deg,#EAAA00_275deg,#DDE3E8_325deg,#EAAA00_355deg,transparent_360deg)]"
          />

          {/* Inner glass frame */}
          <div className="relative overflow-hidden rounded-[1.72rem] bg-[#15120F]/95 p-2.5 backdrop-blur-xl">
            {/* Subtle corner brackets (futuristic frame, outside the face) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 z-20 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-[#EAAA00]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 z-20 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-[#EAAA00]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 z-20 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#DDE3E8]/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 z-20 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-[#DDE3E8]/75"
            />

            {/* Portrait container — real untouched photograph, zero face distortion/filters */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#0D0B09]">
              {!imgError ? (
                <img
                  src={src}
                  alt={`${name} — Professional Portrait`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#3A0F34] to-[#240720] p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#EAAA00]/50 bg-[#EAAA00]/10 font-display text-2xl font-bold text-[#EAAA00]">
                    VM
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-[#EAAA00]">
                    <Camera className="h-3.5 w-3.5" />
                    <span>Portrait Ready</span>
                  </div>
                </div>
              )}

              {/* Subtle sweeping glass reflection edge */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-140%" }}
                animate={{ x: "220%" }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  repeatDelay: 4.5,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
              />

              {/* Subtle bottom vignette only for badge readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#240720]/85 via-[#240720]/20 to-transparent"
              />

              <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between rounded-xl border border-[#EAAA00]/30 bg-[#0D0B09]/85 px-3 py-2 backdrop-blur-md">
                <div>
                  <p className="font-display text-xs font-semibold text-[#DDE3E8]">
                    {name}
                  </p>
                  <p className="font-mono text-[10px] text-[#EAAA00]">
                    MCA · VVCE Mysuru
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAAA00]/45 bg-[#EAAA00]/15 px-2.5 py-1 font-mono text-[10px] text-[#EAAA00]">
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="h-1.5 w-1.5 rounded-full bg-[#EAAA00]"
                  />
                  Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
