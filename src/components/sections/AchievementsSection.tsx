"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ChevronDown, ShieldAlert, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AchievementsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    ACHIEVEMENTS[0].id
  );

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones & Recognition."
          description="Competitive problem-solving and cybersecurity Capture The Flag placements across inter-college events."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const isFirst = item.rank.startsWith("1st");
            const Icon = item.category === "CTF" ? ShieldAlert : Trophy;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="glass-panel glass-panel-hover group rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {/* 3D-styled Trophy Badge */}
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                        isFirst
                          ? "border-[#EAAA00]/50 bg-gradient-to-br from-[#EAAA00]/30 to-[#DDE3E8]/20 text-[#3A0F34] shadow-[0_0_25px_rgba(234,170,0,0.28)]"
                          : "border-[#EAAA00]/30 bg-white/80 text-[#3A0F34]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#EAAA00]/35 bg-[#EAAA00]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#3A0F34]">
                          <Award className="h-3 w-3" />
                          {item.rank}
                        </span>
                        <span className="font-mono text-[11px] text-[#4E2A49]">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-[#3A0F34]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-[#3A0F34]">
                        {item.event}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : item.id)
                    }
                    aria-expanded={isExpanded}
                    aria-label={`Toggle details for ${item.event}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3A0F34]/15 bg-white/75 text-[#4E2A49] transition-colors hover:border-[#EAAA00]/40 hover:text-[#3A0F34]"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4E2A49]">
                  {item.description}
                </p>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 border-t border-[#3A0F34]/15 pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs text-[#3A0F34] sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAAA00]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
