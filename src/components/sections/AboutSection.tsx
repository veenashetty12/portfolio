"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap, Terminal } from "lucide-react";
import {
  ACHIEVEMENTS,
  PROFILE,
  PROJECTS,
  RESUME_EDUCATION,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "inspect salonflow",
  "skills",
  "achievements",
  "clear",
];

function executeCommand(raw: string): string[] | "CLEAR" {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "clear") return "CLEAR";

  if (cmd === "help") {
    return [
      "whoami | projects | inspect <name> | skills | achievements | contact | clear",
    ];
  }
  if (cmd === "whoami") {
    return [
      `${PROFILE.name} — ${PROFILE.role}`,
      `MCA @ ${PROFILE.institution} (CGPA 8.7/10)`,
      "Target: SDE / Java Backend / Full-Stack Engineering",
    ];
  }
  if (cmd === "projects") {
    return PROJECTS.map((p) => `• ${p.title} — ${p.shortDescription}`);
  }
  if (cmd.startsWith("inspect ")) {
    const target = cmd.replace("inspect ", "").trim();
    const project = PROJECTS.find(
      (p) => p.id.toLowerCase() === target || p.title.toLowerCase() === target
    );
    if (!project) return [`Not found: "${target}". Try: inspect salonflow`];
    return [
      `${project.title}: ${project.technologies.join(", ")}`,
      ...(project.architecture?.map(
        (n, i) => `  [0${i + 1}] ${n.label}: ${n.detail}`
      ) ?? []),
    ];
  }
  if (cmd === "skills") {
    return [
      "TypeScript, JavaScript, Java, Python, SQL, C",
      "React.js, Next.js, Spring Boot 3.3, Node.js, Express.js, PostgreSQL, Prisma, Docker",
    ];
  }
  if (cmd === "achievements") {
    return ACHIEVEMENTS.map((a) => `★ ${a.title} — ${a.event}`);
  }
  if (cmd === "contact") {
    return [
      `Email: ${PROFILE.email}`,
      ...SOCIAL_LINKS.map((s) => `${s.name}: ${s.href}`),
    ];
  }
  return [`Unknown command: "${raw}". Type "help".`];
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.82", "center 0.45"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setRevealProgress(latest);
  });

  const allWords = useMemo(() => {
    let runningIndex = 0;
    return PROFILE.aboutParagraphs.map((para) => {
      const words = para.split(" ").map((word) => ({
        word,
        index: runningIndex++,
      }));
      return words;
    });
  }, []);
  const totalWordCount = useMemo(
    () => allWords.reduce((acc, p) => acc + p.length, 0),
    [allWords]
  );

  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: executeCommand("whoami") as string[],
    },
  ]);
  const [input, setInput] = useState("");
  const nextId = useRef(2);
  const [repoCount, setRepoCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/veenashetty12")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d && typeof d.public_repos === "number") {
          setRepoCount(d.public_repos);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const runCommand = (cmdText: string) => {
    const result = executeCommand(cmdText);
    if (result === "CLEAR") {
      setEntries([]);
      setInput("");
      return;
    }
    if (result.length === 0) return;
    setEntries((prev) => [
      ...prev,
      { id: nextId.current++, command: cmdText.trim(), lines: result },
    ]);
    setInput("");
  };

  return (
    <section ref={sectionRef} id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Profile"
          title="About"
          italicAccent="me."
          description="Building reliable software beyond coursework—combining full-stack product delivery, backend architecture, and AI agent security."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Word-by-word Scroll Illuminated Narrative + Education + Achievements */}
          <div className="space-y-6 lg:col-span-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed sm:text-base">
                {allWords.map((words, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 ? "text-base font-medium sm:text-lg" : ""
                    }
                  >
                    {words.map((item) => {
                      const threshold = item.index / Math.max(totalWordCount, 1);
                      const lit = revealProgress >= threshold;
                      return (
                        <span
                          key={item.index}
                          className={`transition-colors duration-200 ${
                            lit ? "text-[#DDE3E8]" : "text-[#9C948A]/40"
                          }`}
                        >
                          {item.word}{" "}
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>

              {/* Education */}
              <div className="mt-7 border-t border-[#DDE3E8]/10 pt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#EAAA00]">
                  <GraduationCap className="h-4 w-4" />
                  <span>EDUCATION</span>
                </div>
                <div className="space-y-2.5">
                  {RESUME_EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DDE3E8]/10 bg-[#0D0B09]/70 px-4 py-2.5"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#DDE3E8]">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-[#9C948A]">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#EAAA00]">
                        {edu.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="mt-7 border-t border-[#DDE3E8]/10 pt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#EAAA00]">
                  <Award className="h-4 w-4" />
                  <span>ACHIEVEMENTS &amp; CTFs</span>
                </div>
                <ul className="space-y-2">
                  {ACHIEVEMENTS.map((ach) => (
                    <li
                      key={ach.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-[#DDE3E8]/10 bg-[#0D0B09]/70 px-4 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-[#DDE3E8]">
                          {ach.title}
                        </span>{" "}
                        <span className="text-[#9C948A]">— {ach.event}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-[#EAAA00]">
                        {ach.rank}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Embedded CLI Terminal + Live GitHub Card */}
          <div className="space-y-6 lg:col-span-6">
            {/* Embedded CLI Terminal */}
            <div className="glass-panel overflow-hidden rounded-3xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3E8]/10 bg-[#0D0B09] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#EAAA00]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>guest@veena: ~</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded-md border border-[#DDE3E8]/12 bg-[#15120F] px-2 py-0.5 font-mono text-[10px] text-[#9C948A] transition-colors hover:border-[#EAAA00] hover:text-[#EAAA00]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-h-[260px] space-y-3 overflow-y-auto bg-[#0D0B09]/70 p-4 font-mono text-xs">
                {entries.map((entry) => (
                  <div key={entry.id} className="space-y-1">
                    <p className="text-[#EAAA00]">$ {entry.command}</p>
                    {entry.lines.map((line, i) => (
                      <p key={i} className="pl-3 text-[#9C948A]">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(input);
                }}
                className="flex items-center gap-2 border-t border-[#DDE3E8]/10 bg-[#0D0B09] px-4 py-3"
              >
                <span className="font-mono text-xs text-[#EAAA00]">$</span>
                <label htmlFor="profile-cli" className="sr-only">
                  Terminal command
                </label>
                <input
                  id="profile-cli"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Type "help" or "inspect salonflow"...'
                  className="w-full bg-transparent font-mono text-xs text-[#DDE3E8] placeholder:text-[#9C948A]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#DDE3E8] px-3 py-1 font-mono text-[11px] font-semibold text-[#0D0B09] hover:bg-[#EAAA00]"
                >
                  Run
                </button>
              </form>
            </div>

            {/* Live GitHub & LeetCode Card */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE3E8]/15 bg-[#0D0B09] text-[#EAAA00]">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#DDE3E8]">
                      GitHub · @veenashetty12
                    </p>
                    <p className="font-mono text-xs text-[#9C948A]">
                      {repoCount !== null
                        ? `${repoCount} public repositories synced`
                        : "Public engineering repositories"}
                    </p>
                  </div>
                </div>
                <a
                  href="https://github.com/veenashetty12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3E8]/15 bg-[#0D0B09] px-3.5 py-1.5 font-mono text-xs text-[#DDE3E8] hover:border-[#EAAA00] hover:text-[#EAAA00]"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
