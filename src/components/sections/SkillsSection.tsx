"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Compass, Globe, Sparkles } from "lucide-react";
import { SKILLS } from "@/data/portfolio";
import type { SkillCategory, SkillItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsPhysicsArena } from "@/components/ui/SkillsPhysicsArena";

const SkillsConstellation = dynamic(
  () =>
    import("@/components/three/SkillsConstellation").then(
      (m) => m.SkillsConstellation
    ),
  { ssr: false }
);

const CATEGORIES: Array<"All" | SkillCategory> = [
  "All",
  "Programming",
  "Frontend",
  "Backend",
  "Databases",
  "Tools",
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>(
    "All"
  );
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);
  const [viewMode, setViewMode] = useState<"physics" | "3d">("physics");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return SKILLS;
    return SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: "All" | SkillCategory) => {
    setActiveCategory(category);
    const firstInCategory =
      category === "All"
        ? SKILLS[0]
        : SKILLS.find((s) => s.category === category);
    if (firstInCategory) {
      setSelectedSkill(firstInCategory);
    }
  };

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Technical Skills"
          title="The"
          italicAccent="stack."
          description="Grab and throw skills in the physics arena or switch to the 3D constellation—distinguishing shipped production tools from technologies I am exploring."
        />

        {/* Controls Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#DDE3E8] text-[#0D0B09]"
                      : "border border-[#DDE3E8]/15 bg-[#15120F] text-[#9C948A] hover:border-[#EAAA00]/50 hover:text-[#DDE3E8]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex rounded-full border border-[#DDE3E8]/15 bg-[#15120F] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setViewMode("physics")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold transition-colors ${
                viewMode === "physics"
                  ? "bg-[#EAAA00] text-[#0D0B09]"
                  : "text-[#9C948A] hover:text-[#DDE3E8]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Physics Arena</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("3d")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold transition-colors ${
                viewMode === "3d"
                  ? "bg-[#EAAA00] text-[#0D0B09]"
                  : "text-[#9C948A] hover:text-[#DDE3E8]"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>3D Constellation</span>
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Playground or 3D Constellation */}
          <div className="lg:col-span-7">
            {viewMode === "physics" ? (
              <SkillsPhysicsArena
                key={activeCategory}
                skills={filteredSkills}
                selectedSkillId={selectedSkill.id}
                onSelectSkill={setSelectedSkill}
              />
            ) : (
              <SkillsConstellation
                skills={filteredSkills}
                selectedSkillId={selectedSkill.id}
                onSelectSkill={setSelectedSkill}
              />
            )}
          </div>

          {/* Right: Selected Skill Inspector */}
          <div className="space-y-4 lg:col-span-5">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[#EAAA00]">
                    {selectedSkill.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#DDE3E8]">
                    {selectedSkill.name}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                    selectedSkill.status === "production"
                      ? "border border-[#EAAA00]/40 bg-[#EAAA00]/15 text-[#EAAA00]"
                      : "border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8]"
                  }`}
                >
                  {selectedSkill.status === "production" ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Used in Projects
                    </>
                  ) : (
                    <>
                      <Compass className="h-3.5 w-3.5" />
                      Currently Exploring
                    </>
                  )}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#9C948A] sm:text-base">
                {selectedSkill.summary}
              </p>

              {selectedSkill.projects.length > 0 && (
                <div className="mt-5 border-t border-[#DDE3E8]/10 pt-4">
                  <p className="font-mono text-[11px] text-[#9C948A]">
                    Applied in:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedSkill.projects.map((proj) => (
                      <span
                        key={proj}
                        className="rounded-md border border-[#DDE3E8]/15 bg-[#0D0B09] px-2.5 py-1 font-mono text-xs font-medium text-[#DDE3E8]"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Legend */}
            <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5 font-mono text-xs text-[#9C948A]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EAAA00]" />
                Shipped in Projects
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                Currently Exploring
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
