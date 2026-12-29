"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = window.setTimeout(
      () => {
        setVisible(false);
      },
      reducedMotion ? 0 : 720
    );

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => setVisible(false)}
          role="status"
          aria-label="Initializing portfolio"
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-[#0D0B09] cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#EAAA00]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#EAAA00]" />
              <span>&gt; INIT VEENA.M // RENDER PIPELINE ...</span>
            </div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-[#DDE3E8]/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#EAAA00] to-transparent"
              />
            </div>

            <p className="font-mono text-[10px] tracking-[0.25em] text-[#9C948A] uppercase">
              Full-Stack · Java Backend · AI Security
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
