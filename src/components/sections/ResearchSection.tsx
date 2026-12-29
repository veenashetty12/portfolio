"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { RESEARCH_STAGES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResearchSection() {
  const [selectedStageId, setSelectedStageId] = useState(
    RESEARCH_STAGES[0].id
  );
  const activeStage =
    RESEARCH_STAGES.find((s) => s.id === selectedStageId) ?? RESEARCH_STAGES[0];

  return (
    <section id="research" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Research & Engineering Interests"
          title="Beyond Building Applications."
          description="Exploring how AI agents can safely invoke tools when exposed to untrusted external content."
        />

        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3A0F34]/15 pb-6">
            <div>
              <span className="font-mono text-xs text-[#3A0F34] uppercase">
                Primary Research Topic
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#3A0F34] sm:text-3xl">
                Risk-Aware Tool Authorization for AI Agents Against Indirect
                Prompt Injection
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAAA00]/40 bg-[#EAAA00]/15 px-3 py-1 font-mono text-xs text-[#3A0F34]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Prototype Implemented (RiskGuard)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3E8]/40 bg-[#DDE3E8]/15 px-3 py-1 font-mono text-xs text-[#4E2A49]">
                <Clock className="h-3.5 w-3.5" />
                Ongoing Evaluation
              </span>
            </div>
          </div>

          {/* Interactive Architecture Flow */}
          <div className="mt-8">
            <p className="mb-4 font-mono text-xs tracking-wider text-[#4E2A49] uppercase">
              Interactive Authorization Pipeline (Select a Stage)
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {RESEARCH_STAGES.map((stage, idx) => {
                const isSelected = stage.id === selectedStageId;
                const isImplemented =
                  stage.status === "Implemented in Prototype";
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#EAAA00]/70 bg-[#3A0F34] text-[#DDE3E8] shadow-[0_0_24px_rgba(234,170,0,0.22)]"
                        : "border-[#3A0F34]/15 bg-white/75 hover:border-[#EAAA00]/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#3A0F34]">
                          STAGE {stage.step}
                        </span>
                        {idx < RESEARCH_STAGES.length - 1 && (
                          <ArrowRight className="hidden h-3.5 w-3.5 text-[#4E2A49] lg:block" />
                        )}
                      </div>
                      <h4 className="mt-2 font-display text-sm font-semibold text-[#3A0F34]">
                        {stage.title}
                      </h4>
                    </div>

                    <span
                      className={`mt-4 inline-block w-fit rounded-md px-2 py-0.5 font-mono text-[10px] ${
                        isImplemented
                          ? "bg-[#EAAA00]/15 text-[#3A0F34]"
                          : "bg-[#DDE3E8]/15 text-[#4E2A49]"
                      }`}
                    >
                      {isImplemented ? "Prototype" : "Ongoing"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector */}
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6 rounded-2xl border border-[#EAAA00]/30 bg-white/85 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAAA00]/40 bg-[#EAAA00]/15 text-[#3A0F34]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-[#3A0F34]">
                      Stage {activeStage.step} · {activeStage.status}
                    </p>
                    <h4 className="font-display text-lg font-bold text-[#3A0F34]">
                      {activeStage.title}
                    </h4>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4E2A49] sm:text-base">
                {activeStage.description}
              </p>

              <ul className="mt-4 space-y-2">
                {activeStage.mechanisms.map((mech) => (
                  <li
                    key={mech}
                    className="flex items-start gap-2.5 text-sm text-[#3A0F34]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAAA00]" />
                    <span>{mech}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
