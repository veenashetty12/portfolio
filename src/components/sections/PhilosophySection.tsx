"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PHILOSOPHY_PRINCIPLES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PhilosophySection() {
  const [activeNumber, setActiveNumber] = useState(
    PHILOSOPHY_PRINCIPLES[0].number
  );

  return (
    <section id="philosophy" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Philosophy"
          title="How I Think as an Engineer."
          description="Five core principles guiding how I approach architecture, debugging, and continuous technical growth."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PHILOSOPHY_PRINCIPLES.map((principle, idx) => {
            const isActive = principle.number === activeNumber;
            return (
              <motion.button
                key={principle.number}
                type="button"
                onClick={() => setActiveNumber(principle.number)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`glass-panel flex h-full flex-col justify-between rounded-2xl p-6 text-left transition-all ${
                  isActive
                    ? "border-[#EAAA00]/60 bg-[#EAAA00]/15 shadow-[0_0_28px_rgba(234,170,0,0.2)]"
                    : "hover:border-[#EAAA00]/40"
                }`}
              >
                <div>
                  <span className="font-mono text-xs text-[#3A0F34]">
                    PRINCIPLE {principle.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#3A0F34]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E2A49]">
                    {principle.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#3A0F34]/15 pt-4">
                  <p className="font-mono text-[11px] text-[#3A0F34]">
                    In Practice
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3A0F34]">
                    {principle.practice}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
