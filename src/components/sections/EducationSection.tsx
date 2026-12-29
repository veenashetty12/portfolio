"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Code, FlaskConical, GraduationCap, Trophy } from "lucide-react";
import { JOURNEY_MILESTONES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TYPE_ICONS = {
  Education: GraduationCap,
  Engineering: Code,
  Competition: Trophy,
  Research: FlaskConical,
};

export function EducationSection() {
  const [expandedId, setExpandedId] = useState<string>(
    JOURNEY_MILESTONES[0].id
  );

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Journey"
          title="Academic & Engineering Trajectory."
          description="Building computer science depth at Vidyavardhaka College of Engineering alongside hands-on full-stack builds, competitions, and security research."
        />

        <div className="relative ml-3 border-l border-[#EAAA00]/30 pl-6 sm:ml-6 sm:pl-10">
          <div className="space-y-6">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const Icon = TYPE_ICONS[milestone.type];
              const isExpanded = expandedId === milestone.id;

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[49px] ${
                      isExpanded
                        ? "border-[#EAAA00] bg-[#EAAA00] shadow-[0_0_14px_#EAAA00]"
                        : "border-[#EAAA00]/60 bg-white/85"
                    }`}
                  />

                  <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? "" : milestone.id)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAAA00]/35 bg-[#EAAA00]/15 text-[#3A0F34]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs text-[#3A0F34]">
                              {milestone.period}
                            </span>
                            <span className="rounded-full border border-[#3A0F34]/15 bg-white/75 px-2.5 py-0.5 font-mono text-[10px] text-[#4E2A49]">
                              {milestone.type}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-lg font-bold text-[#3A0F34] sm:text-xl">
                            {milestone.title}
                          </h3>
                          <p className="text-sm text-[#4E2A49]">
                            {milestone.organization}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#4E2A49] transition-transform ${
                          isExpanded ? "rotate-180 text-[#3A0F34]" : ""
                        }`}
                      />
                    </button>

                    <p className="mt-4 text-sm leading-relaxed text-[#4E2A49]">
                      {milestone.summary}
                    </p>

                    {isExpanded && (
                      <ul className="mt-4 space-y-2 border-t border-[#3A0F34]/15 pt-4">
                        {milestone.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-sm text-[#3A0F34]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAAA00]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
