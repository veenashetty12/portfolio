"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye, FileText, Mail, MapPin, Phone, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  PROFILE,
  PROJECTS,
  RESUME_EDUCATION,
  RESUME_SKILL_GROUPS,
} from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ResumeSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [hasPdf, setHasPdf] = useState<boolean | null>(null);
  const [viewMode, setViewMode] = useState<"summary" | "pdf">("summary");

  useEffect(() => {
    let active = true;
    fetch(PROFILE.resumePath, { method: "HEAD" })
      .then((res) => {
        if (active) setHasPdf(res.ok);
      })
      .catch(() => {
        if (active) setHasPdf(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = PROFILE.resumePath;
    link.download = "Veena_M_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae."
          description="Verified academic credentials, technical skills, full-stack projects, and competition achievements."
        />

        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#3A0F34]/15 pb-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#EAAA00]/40 bg-[#EAAA00]/15 text-[#3A0F34]">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#3A0F34] sm:text-2xl">
                  {PROFILE.name} — Software Developer
                </h3>
                <p className="mt-1 text-sm text-[#4E2A49]">{PROFILE.role}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#3A0F34]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {PROFILE.location}
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {PROFILE.email}
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    {PROFILE.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => {
                  setViewMode(hasPdf ? "pdf" : "summary");
                  setModalOpen(true);
                }}
                variant="primary"
              >
                <Eye className="h-4 w-4" />
                View Resume
              </MagneticButton>

              <MagneticButton onClick={handleDownload} variant="secondary">
                <Download className="h-4 w-4 text-[#3A0F34]" />
                Download Resume
              </MagneticButton>
            </div>
          </div>

          {/* Inline Technical Skills Snapshot directly in Resume section */}
          <div className="mt-6">
            <h4 className="font-mono text-xs tracking-wider text-[#3A0F34] uppercase">
              Technical Skills
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {RESUME_SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="rounded-xl border border-[#3A0F34]/15 bg-white/75 p-4"
                >
                  <p className="font-display text-sm font-semibold text-[#3A0F34]">
                    {group.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E2A49]">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inline Education Snapshot */}
          <div className="mt-6 border-t border-[#3A0F34]/15 pt-6">
            <h4 className="font-mono text-xs tracking-wider text-[#3A0F34] uppercase">
              Education
            </h4>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {RESUME_EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-[#EAAA00]/20 bg-white/75 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#3A0F34]">
                      {edu.score}
                    </span>
                    <span className="font-mono text-[10px] text-[#4E2A49]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold text-[#3A0F34]">
                    {edu.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4E2A49]">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resume Viewer Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close resume viewer"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3A0F34]/15 bg-white/85 text-[#4E2A49] hover:border-[#EAAA00]/50 hover:text-[#3A0F34]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-4 pr-10">
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-2xl font-bold text-[#3A0F34]"
                  >
                    {PROFILE.name} — Resume Preview
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#3A0F34]">
                    {PROFILE.role}
                  </p>
                </div>

                {hasPdf && (
                  <div className="flex rounded-lg border border-[#3A0F34]/15 bg-white/85 p-1 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setViewMode("pdf")}
                      className={`rounded-md px-3 py-1 transition-colors ${
                        viewMode === "pdf"
                          ? "bg-[#3A0F34] text-[#DDE3E8] text-[#3A0F34]"
                          : "text-[#4E2A49] hover:text-[#3A0F34]"
                      }`}
                    >
                      PDF View
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("summary")}
                      className={`rounded-md px-3 py-1 transition-colors ${
                        viewMode === "summary"
                          ? "bg-[#3A0F34] text-[#DDE3E8] text-[#3A0F34]"
                          : "text-[#4E2A49] hover:text-[#3A0F34]"
                      }`}
                    >
                      Structured View
                    </button>
                  </div>
                )}
              </div>

              {hasPdf && viewMode === "pdf" ? (
                <div className="mt-6 h-[65vh] w-full overflow-hidden rounded-xl border border-[#3A0F34]/15 bg-white/85">
                  <iframe
                    src={PROFILE.resumePath}
                    title="Veena M Resume PDF"
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div className="mt-6 space-y-6 rounded-xl border border-[#3A0F34]/15 bg-white/85 p-6">
                  <div>
                    <h4 className="font-mono text-xs tracking-wider text-[#3A0F34] uppercase">
                      Technical Skills
                    </h4>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {RESUME_SKILL_GROUPS.map((group) => (
                        <p
                          key={group.label}
                          className="text-sm leading-relaxed text-[#4E2A49]"
                        >
                          <span className="font-semibold text-[#3A0F34]">
                            {group.label}:
                          </span>{" "}
                          {group.items}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs tracking-wider text-[#3A0F34] uppercase">
                      Education
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {RESUME_EDUCATION.map((edu) => (
                        <li key={edu.degree} className="text-sm text-[#3A0F34]">
                          <span className="font-semibold">{edu.degree}</span>{" "}
                          <span className="text-[#4E2A49]">
                            — {edu.institution} ({edu.score}
                            {edu.period ? ` | ${edu.period}` : ""})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs tracking-wider text-[#3A0F34] uppercase">
                      Key Projects
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {PROJECTS.map((p) => (
                        <li key={p.id} className="text-sm text-[#3A0F34]">
                          <span className="font-semibold">{p.title}</span>{" "}
                          <span className="text-[#4E2A49]">
                            — {p.shortDescription}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs tracking-wider text-[#3A0F34] uppercase">
                      Achievements
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {ACHIEVEMENTS.map((a) => (
                        <li key={a.id} className="text-sm text-[#3A0F34]">
                          {a.title} —{" "}
                          <span className="text-[#4E2A49]">{a.event}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
