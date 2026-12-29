"use client";

import { useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { ACHIEVEMENTS, PROFILE, PROJECTS, SOCIAL_LINKS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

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
  "inspect behavioros",
  "inspect riskguard",
  "skills",
  "achievements",
  "contact",
];

function executeCommand(raw: string): string[] | "CLEAR" {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "clear") return "CLEAR";

  if (cmd === "help") {
    return [
      "Available commands:",
      "  whoami              — Developer identity & target roles",
      "  projects            — Featured engineering projects",
      "  inspect <project>   — Architecture breakdown (salonflow | behavioros | riskguard)",
      "  skills              — Core backend, frontend, database & AI stack",
      "  achievements        — CTF & competitive coding placements",
      "  contact             — Email, GitHub, LinkedIn & LeetCode",
      "  clear               — Clear terminal output",
    ];
  }

  if (cmd === "whoami") {
    return [
      `${PROFILE.name} — ${PROFILE.role}`,
      `Location: ${PROFILE.location}`,
      `Education: MCA @ ${PROFILE.institution} (CGPA 8.7/10)`,
      "Focus: Java Backend, Full-Stack Systems (React/Next.js/Node.js/PostgreSQL), AI Agent Security",
    ];
  }

  if (cmd === "projects") {
    return PROJECTS.map(
      (p) => `• ${p.title} [${p.category}] — ${p.shortDescription}`
    );
  }

  if (cmd.startsWith("inspect ")) {
    const target = cmd.replace("inspect ", "").trim();
    const project = PROJECTS.find(
      (p) => p.id.toLowerCase() === target || p.title.toLowerCase() === target
    );
    if (!project) {
      return [
        `Project "${target}" not found. Try: inspect salonflow | inspect behavioros | inspect riskguard`,
      ];
    }
    const archLines =
      project.architecture?.map(
        (node, i) => `  [0${i + 1}] ${node.label}: ${node.detail}`
      ) ?? [];
    return [
      `=== ${project.title} (${project.category}) ===`,
      project.fullDescription,
      `Stack: ${project.technologies.join(", ")}`,
      ...(archLines.length > 0 ? ["Architecture:", ...archLines] : []),
      ...(project.githubUrl ? [`Repo: ${project.githubUrl}`] : []),
    ];
  }

  if (cmd === "skills") {
    return [
      "Languages:  TypeScript, JavaScript, Java, Python, SQL, C",
      "Frontend:   React.js, Next.js (14/16), Tailwind CSS, Recharts, SWR",
      "Backend:    Spring Boot 3.3, Spring Security, Node.js, Express.js, REST APIs, JWT/RBAC, Zod",
      "Databases:  PostgreSQL (Neon / Docker), Prisma ORM, Flyway, MySQL",
      "Tools & AI: Git, GitHub, Docker, Postman, Streamlit, LLM Integration",
    ];
  }

  if (cmd === "achievements") {
    return ACHIEVEMENTS.map((a) => `★ ${a.title} — ${a.event}`);
  }

  if (cmd === "contact") {
    return [
      `Email:    ${PROFILE.email}`,
      `Phone:    ${PROFILE.phone}`,
      ...SOCIAL_LINKS.map((s) => `${s.name.padEnd(9)}: ${s.href}`),
    ];
  }

  return [
    `Command not recognized: "${raw}". Type "help" to list available commands.`,
  ];
}

export function TerminalSection() {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: executeCommand("whoami") as string[],
    },
  ]);
  const [input, setInput] = useState("");
  const nextId = useRef(2);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive CLI"
          title="Recruiter Terminal."
          description="Explore Veena's stack, system architectures, and achievements directly via CLI commands or quick-run chips."
        />

        <div className="glass-panel overflow-hidden rounded-2xl border border-[#EAAA00]/30">
          {/* Terminal Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#240720]/90 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#EAAA00]">
                <TerminalIcon className="h-3.5 w-3.5" />
                veena@portfolio:~
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-[#EAAA00]/25 bg-[#EAAA00]/10 px-2 py-1 font-mono text-[11px] text-[#EAAA00] transition-colors hover:border-[#EAAA00]/60 hover:bg-[#EAAA00]/25 hover:text-[#DDE3E8]"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Output */}
          <div className="max-h-[340px] space-y-4 overflow-y-auto bg-[#240720]/75 p-5 font-mono text-xs sm:text-sm">
            {entries.length === 0 && (
              <p className="text-[#C4CCD4]">
                Terminal cleared. Type <span className="text-[#EAAA00]">help</span>{" "}
                or click a command above.
              </p>
            )}

            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#EAAA00]">
                  <span className="text-[#EAAA00]">$</span>
                  <span>{entry.command}</span>
                </div>
                <div className="space-y-1 pl-4 text-[#C4CCD4]">
                  {entry.lines.map((line, i) => (
                    <p key={i} className="leading-relaxed whitespace-pre-wrap">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Command Prompt Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#240720]/95 px-5 py-3.5"
          >
            <span className="font-mono text-sm text-[#EAAA00]">$</span>
            <label htmlFor="cli-input" className="sr-only">
              Enter terminal command
            </label>
            <input
              id="cli-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type a command (e.g. "help", "inspect salonflow", "skills")...'
              className="w-full bg-transparent font-mono text-xs text-[#DDE3E8] placeholder:text-[#C4CCD4]/55 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="rounded-lg border border-[#EAAA00]/40 bg-[#EAAA00]/20 px-3 py-1.5 font-mono text-xs text-[#DDE3E8] transition-colors hover:bg-[#EAAA00]/35"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
