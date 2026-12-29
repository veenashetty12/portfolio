"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const NODES = [
  {
    id: "node_00",
    tag: "EXPLORING",
    title: "AI Agent Security & Tool Authorization",
    description:
      "Extending RiskGuard to evaluate multi-turn taint propagation, rule-vs-ML ablation trade-offs, and safe tool execution under untrusted context.",
    steps: ["TAINT", "PROVENANCE", "SCORE", "GATE", "EVALUATE"],
    pills: ["Python", "Scikit-learn", "Streamlit", "Indirect Prompt Injection"],
  },
  {
    id: "node_01",
    tag: "BUILDING",
    title: "Production Java & Full-Stack Systems",
    description:
      "Designing conflict-safe Spring Boot 3.3 services, Flyway migrations, and hardened Next.js + PostgreSQL SaaS APIs with sub-10ms analytics.",
    steps: ["DESIGN", "MIGRATE", "SECURE", "TEST", "DEPLOY"],
    pills: ["Java 21", "Spring Boot", "Next.js 16", "PostgreSQL", "Docker"],
  },
];

export function CurrentlyBuildingSection() {
  return (
    <section id="building" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="02 / In Progress"
            title="Currently"
            italicAccent="building."
            description="Active engineering pipelines bridging AI security research and scalable backend architecture."
          />
          <span className="mb-12 font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
            ● Live Pipelines
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {NODES.map((node, idx) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Subtle animated top beam */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  delay: idx * 1.4,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-sky-400 to-transparent"
              />

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  <span className="font-mono text-xs font-semibold text-[#EAAA00]">
                    {node.id}
                  </span>
                </div>
                <span className="rounded-full border border-[#DDE3E8]/15 bg-[#0D0B09] px-3 py-1 font-mono text-[10px] tracking-wider text-[#9C948A]">
                  {node.tag}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#DDE3E8]">
                {node.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#9C948A]">
                {node.description}
              </p>

              {/* Pipeline steps */}
              <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#DDE3E8]/10 bg-[#0D0B09]/80 p-3">
                {node.steps.map((step, sIdx) => (
                  <div key={step} className="flex items-center gap-1.5">
                    <span className="rounded-md bg-[#15120F] px-2 py-1 font-mono text-[10px] font-semibold text-[#DDE3E8]">
                      [{step}]
                    </span>
                    {sIdx < node.steps.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-[#EAAA00]" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {node.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#DDE3E8]/12 bg-[#0D0B09] px-2.5 py-1 font-mono text-[11px] text-[#9C948A]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
