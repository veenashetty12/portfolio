"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { ProjectItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";

const FEATURED_IDS = ["behavioros", "salonflow", "riskguard"];

const PROJECT_ACCENTS: Record<
  string,
  { subtitle: string; badge: string; dot: string }
> = {
  behavioros: {
    subtitle: "text-emerald-400",
    badge: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  salonflow: {
    subtitle: "text-sky-400",
    badge: "border-sky-400/35 bg-sky-400/10 text-sky-300",
    dot: "bg-sky-400",
  },
  riskguard: {
    subtitle: "text-[#EAAA00]",
    badge: "border-[#EAAA00]/35 bg-[#EAAA00]/10 text-[#EAAA00]",
    dot: "bg-[#EAAA00]",
  },
};

const FEATURED_METRICS: Record<string, string[]> = {
  behavioros: ["<10ms Analytics", "-1.8s Latency", "12+ REST APIs", "60 req/min Guard"],
  salonflow: ["Java 21 + Spring 3.3", "Flyway Migrations", "Conflict-Safe Slots", "Dockerized"],
  riskguard: ["4-Tier Auth Policy", "Rule vs ML Ablation", "Taint & Provenance", "Streamlit Inspector"],
};

function FeaturedSlidePanel({ project }: { project: ProjectItem }) {
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = [
    {
      title: "System Architecture Flow",
      icon: Layers,
      caption: `${project.title} — End-to-End Pipeline`,
      items:
        project.architecture?.map((a, i) => ({
          tag: `0${i + 1}`,
          heading: a.label,
          text: a.detail,
        })) ?? [],
    },
    {
      title: "Engineering Highlights",
      icon: ShieldCheck,
      caption: `${project.title} — Core Implementation`,
      items: project.highlights.slice(0, 4).map((h, i) => ({
        tag: `0${i + 1}`,
        heading: "Verified Capability",
        text: h,
      })),
    },
    {
      title: "Production Stack",
      icon: Terminal,
      caption: `${project.title} — Technologies & Runtime`,
      items: [
        {
          tag: "STACK",
          heading: "Core Technologies",
          text: project.technologies.join(" · "),
        },
        {
          tag: "DOMAIN",
          heading: "Category",
          text: project.category,
        },
      ],
    },
  ];

  const activeSlide = slides[slideIdx] ?? slides[0];
  const SlideIcon = activeSlide.icon;

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DDE3E8]/10 bg-[#0D0B09] p-6 text-[#DDE3E8]">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[#DDE3E8]/10 pb-4">
          <div className="flex items-center gap-2">
            <SlideIcon className="h-4 w-4 text-[#EAAA00]" />
            <span className="font-mono text-xs tracking-wider text-[#EAAA00] uppercase">
              {activeSlide.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DDE3E8]/15 bg-[#15120F] text-[#DDE3E8] transition-colors hover:border-[#EAAA00]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
              aria-label="Next slide"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DDE3E8]/15 bg-[#15120F] text-[#DDE3E8] transition-colors hover:border-[#EAAA00]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <motion.div
          key={`${project.id}-${slideIdx}`}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-5 space-y-3"
        >
          {activeSlide.items.map((item) => (
            <div
              key={`${item.tag}-${item.heading}`}
              className="rounded-xl border border-[#DDE3E8]/10 bg-[#15120F] p-3.5"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-[#EAAA00]">
                  [ {item.tag} ]
                </span>
                <p className="font-display text-xs font-bold text-[#DDE3E8]">
                  {item.heading}
                </p>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#9C948A]">
                {item.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Caption & Slide Dots */}
      <div className="mt-6 flex items-center justify-between border-t border-[#DDE3E8]/10 pt-4">
        <p className="font-mono text-[11px] text-[#9C948A]">
          {activeSlide.caption}
        </p>
        <div className="flex items-center gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`View ${s.title}`}
              className={`h-2 rounded-full transition-all ${
                idx === slideIdx ? "w-5 bg-[#EAAA00]" : "w-2 bg-[#DDE3E8]/25"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const featured = FEATURED_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p));

  const archive = PROJECTS.filter((p) => !FEATURED_IDS.includes(p.id));

  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [expandedArchiveId, setExpandedArchiveId] = useState<string | null>(
    null
  );

  const activeFeatured = featured[featuredIdx] ?? featured[0];
  const metrics = FEATURED_METRICS[activeFeatured.id] ?? [];
  const accent = PROJECT_ACCENTS[activeFeatured.id] ?? PROJECT_ACCENTS.riskguard;

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / Selected Work"
          title="Featured"
          italicAccent="Systems."
          description="Full-stack platforms and AI security prototypes—engineered with measurable latency, security guards, and clean architecture."
        />

        {/* Featured 2-Column Showcase */}
        <div className="glass-panel rounded-3xl p-5 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Interactive Architecture & Metrics Carousel */}
            <div className="lg:col-span-6">
              <FeaturedSlidePanel
                key={activeFeatured.id}
                project={activeFeatured}
              />
            </div>

            {/* Right: Editorial Details */}
            <motion.div
              key={activeFeatured.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#EAAA00]">
                    0{featuredIdx + 1} / 0{featured.length}
                  </span>
                  <span className="rounded-full border border-[#DDE3E8]/15 bg-[#0D0B09] px-3 py-1 font-mono text-[11px] text-[#9C948A]">
                    {activeFeatured.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-bold text-[#DDE3E8] sm:text-4xl">
                  {activeFeatured.title}
                </h3>
                <p className={`font-serif-italic mt-1 text-xl ${accent.subtitle}`}>
                  {activeFeatured.shortDescription}
                </p>

                {/* Key Monospace Metric Callouts */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {metrics.map((metric) => (
                    <span
                      key={metric}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${accent.badge}`}
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#9C948A] sm:text-base">
                  {activeFeatured.fullDescription}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#DDE3E8]/10 pt-4">
                  {activeFeatured.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#DDE3E8]"
                    >
                      <span className="mt-1 font-mono text-xs text-[#EAAA00]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeFeatured.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#DDE3E8]/10 bg-[#0D0B09] px-2.5 py-1 font-mono text-[11px] text-[#9C948A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#DDE3E8]/10 pt-5">
                {activeFeatured.githubUrl && (
                  <a
                    href={activeFeatured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="REPO · 1.00"
                    className="inline-flex items-center gap-2 rounded-full bg-[#DDE3E8] px-4 py-2 text-xs font-semibold text-[#0D0B09] transition-colors hover:bg-[#EAAA00]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* 3-Tab Jump Bar */}
          <div className="mt-8 grid gap-2 border-t border-[#DDE3E8]/10 pt-6 sm:grid-cols-3">
            {featured.map((proj, idx) => {
              const active = idx === featuredIdx;
              const pAccent = PROJECT_ACCENTS[proj.id] ?? PROJECT_ACCENTS.riskguard;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setFeaturedIdx(idx)}
                  data-cursor="SWITCH · 1.00"
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                    active
                      ? "border-[#EAAA00]/60 bg-[#0D0B09] text-[#DDE3E8]"
                      : "border-[#DDE3E8]/10 bg-[#15120F]/50 text-[#9C948A] hover:border-[#DDE3E8]/25 hover:text-[#DDE3E8]"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10px] text-[#EAAA00]">
                      0{idx + 1} / FEATURED
                    </span>
                    <p className="font-display text-sm font-bold text-[#DDE3E8]">
                      {proj.title}
                    </p>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? pAccent.dot : "bg-[#DDE3E8]/20"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Archive Tier: Additional Systems Accordion */}
        {archive.length > 0 && (
          <div className="mt-14">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-xs tracking-widest text-[#9C948A] uppercase">
                Additional Systems · 04–0{3 + archive.length}
              </p>
              <span className="font-mono text-[11px] text-[#9C948A]/70">
                Click row to expand
              </span>
            </div>

            <div className="divide-y divide-[#DDE3E8]/12 border-y border-[#DDE3E8]/12">
              {archive.map((proj, i) => {
                const isOpen = expandedArchiveId === proj.id;
                const indexLabel = `0${featured.length + i + 1}`;
                return (
                  <div key={proj.id} className="py-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedArchiveId(isOpen ? null : proj.id)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full flex-wrap items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-semibold text-[#EAAA00]">
                          {indexLabel}
                        </span>
                        <div>
                          <h4 className="font-display text-xl font-bold text-[#DDE3E8]">
                            {proj.title}
                          </h4>
                          <p className="font-serif-italic text-base text-[#9C948A]">
                            {proj.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden rounded-full border border-[#DDE3E8]/12 bg-[#15120F] px-3 py-1 font-mono text-[11px] text-[#9C948A] sm:inline-block">
                          {proj.category}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-[#9C948A] transition-transform ${
                            isOpen ? "rotate-180 text-[#EAAA00]" : ""
                          }`}
                        />
                      </div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 rounded-2xl border border-[#DDE3E8]/10 bg-[#15120F] p-5">
                            <p className="text-sm leading-relaxed text-[#9C948A]">
                              {proj.fullDescription}
                            </p>
                            <ul className="mt-4 space-y-1.5">
                              {proj.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2 text-xs text-[#DDE3E8] sm:text-sm"
                                >
                                  <span className="font-mono text-[#EAAA00]">
                                    —
                                  </span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                              <div className="flex flex-wrap gap-1.5">
                                {proj.technologies.map((t) => (
                                  <span
                                    key={t}
                                    className="rounded-md border border-[#DDE3E8]/10 bg-[#0D0B09] px-2.5 py-1 font-mono text-[11px] text-[#9C948A]"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                              {proj.githubUrl && (
                                <a
                                  href={proj.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#DDE3E8] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0D0B09] hover:bg-[#EAAA00]"
                                >
                                  <GitHubIcon className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
