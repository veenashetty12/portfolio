"use client";

import React, { useEffect, useRef, useState, startTransition } from "react";

const COMMAND = "node developer.js";

const QUICK_CMDS = ["help", "projects", "ctf", "skills", "clear"] as const;

function runCliCommand(raw: string): string[] | "CLEAR" {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "clear") return "CLEAR";
  if (cmd === "help") {
    return [
      "commands: help | projects | inspect behavioros | inspect salonflow | inspect riskguard | ctf | skills | resume | clear",
    ];
  }
  if (cmd === "projects") {
    return [
      "01 BehaviorOS  — <10ms analytics, 12+ REST APIs, -1.8s latency",
      "02 SalonFlow   — Java 21, Spring Boot 3.3, Flyway, PostgreSQL, Docker",
      "03 RiskGuard   — AI agent tool authorization against indirect prompt injection",
      "04 Microfinance & 05 Paradise Gateways",
    ];
  }
  if (cmd.startsWith("inspect ")) {
    const target = cmd.replace("inspect ", "").trim();
    if (target === "behavioros") {
      return ["BehaviorOS: Next.js 16 + Prisma + Neon | CSRF + 60 req/min Rate Limit + Zod | -1.8s latency"];
    }
    if (target === "salonflow") {
      return ["SalonFlow: Java 21 + Spring Boot 3.3 + Spring Security + Flyway + PostgreSQL + Docker"];
    }
    if (target === "riskguard") {
      return ["RiskGuard: Python + Scikit-learn + Streamlit | Taint tracking + 4-tier Allow/Monitor/Approve/Block"];
    }
    return [`unknown project "${target}". try: inspect behavioros | inspect salonflow | inspect riskguard`];
  }
  if (cmd === "ctf") {
    return [
      "★ 1st Place (Team) — HACK VVCE 2026 CTF (RankBook & VVCE Mysuru)",
      "★ 1st Prize — FutureX Club CTF, VVCE Mysuru",
      "★ Runner-up — Astro-Rithms (DSATM Bangalore) & Code Red (RIT Bangalore)",
    ];
  }
  if (cmd === "skills") {
    return [
      "TypeScript, JavaScript, Java, Python, SQL, C",
      "React.js, Next.js 16, Spring Boot 3.3, Node.js, Express, PostgreSQL, Prisma, Docker",
    ];
  }
  if (cmd === "resume") {
    return ["Resume available at /resume.pdf · Contact: veenam2712@gmail.com"];
  }
  return [`command not found: ${raw}. type "help"`];
}

const G = ({ children }: { children: React.ReactNode }) => (
  <span className="term-punct">{children}</span>
);

function JsonOutput() {
  return (
    <pre className="term-output">
      <G>{"{"}</G>
      {"\n"}
      {"  "}
      <span className="term-key">&quot;current&quot;</span>
      <G>{": "}</G>
      <span className="term-str">&quot;MCA, VVCE Mysuru (8.7/10)&quot;</span>
      <G>{","}</G>
      {"\n"}
      {"  "}
      <span className="term-key">&quot;degree&quot;</span>
      <G>{": "}</G>
      <span className="term-str">&quot;BCA 9.3/10 (May 2025)&quot;</span>
      <G>{","}</G>
      {"\n"}
      {"  "}
      <span className="term-key">&quot;location&quot;</span>
      <G>{": "}</G>
      <span className="term-str">&quot;Mysuru, Karnataka&quot;</span>
      <G>{","}</G>
      {"\n"}
      {"  "}
      <span className="term-key">&quot;focus&quot;</span>
      <G>{": ["}</G>
      <span className="term-str">&quot;Full-Stack&quot;</span>
      <G>{", "}</G>
      <span className="term-str">&quot;Java &amp; Spring&quot;</span>
      <G>{", "}</G>
      <span className="term-str">&quot;AI Security&quot;</span>
      <G>{"],"}</G>
      {"\n"}
      {"  "}
      <span className="term-key">&quot;ctf&quot;</span>
      <G>{": "}</G>
      <span className="term-str">&quot;1st Place — HACK VVCE 2026&quot;</span>
      <G>{","}</G>
      {"\n"}
      {"  "}
      <span className="term-key">&quot;status&quot;</span>
      <G>{": "}</G>
      <span className="term-str">&quot;open to SDE &amp; full-stack roles&quot;</span>
      {"\n"}
      <G>{"}"}</G>
    </pre>
  );
}

export default function TerminalBlock() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [command, setCommand] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [started, setStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cliInput, setCliInput] = useState("");
  const [history, setHistory] = useState<{ cmd: string; out: string[] }[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    startTransition(() => setReducedMotion(mq.matches));
    const handler = (e: MediaQueryListEvent) =>
      startTransition(() => setReducedMotion(e.matches));
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    if (reducedMotion) {
      startTransition(() => {
        setCommand(COMMAND);
        setShowOutput(true);
      });
      return;
    }

    let charIndex = 0;

    const interval = setInterval(() => {
      charIndex += 1;
      setCommand(COMMAND.slice(0, charIndex));

      if (charIndex === COMMAND.length) {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 450);
      }
    }, 85);

    return () => clearInterval(interval);
  }, [started, reducedMotion]);

  const execute = (raw: string) => {
    const res = runCliCommand(raw);
    if (res === "CLEAR") {
      setHistory([]);
      setCliInput("");
      return;
    }
    if (res.length === 0) return;
    setHistory((prev) => [...prev.slice(-3), { cmd: raw.trim(), out: res }]);
    setCliInput("");
  };

  return (
    <div
      ref={containerRef}
      className="term-shell"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="term-shell-inner">
        <div className="term-bar" style={{ justifyContent: "space-between", gap: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div className="term-dots" style={{ flexShrink: 0 }}>
              <span className="term-dot term-dot--red" />
              <span className="term-dot term-dot--yellow" />
              <span className="term-dot term-dot--green" />
            </div>
            <span className="term-title" style={{ whiteSpace: "nowrap" }}>guest@veena: ~</span>
          </div>
        </div>

        {showOutput && (
          <div
            style={{
              display: "flex",
              gap: "6px",
              flexWrap: "wrap",
              padding: "8px 16px",
              borderBottom: "1px solid rgba(226,232,240,0.08)",
              background: "rgba(255,255,255,0.015)",
            }}
          >
            {QUICK_CMDS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  execute(q);
                }}
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "10px",
                  padding: "2px 8px",
                  borderRadius: "4px",
                  border: "1px solid rgba(226,232,240,0.16)",
                  background: "rgba(255,255,255,0.04)",
                  color: "#38BDF8",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <div
          className={`term-body${showOutput ? " is-expanded" : ""}`}
          style={{ padding: "12px 16px", fontSize: "12px", lineHeight: 1.45 }}
        >
          <div className="term-line">
            <span className="term-prompt-arrow">➡︎</span>
            <span className="term-prompt-dir">~</span>
            <span className="term-typed">{command}</span>
            {!showOutput && <span className="terminal-cursor" aria-hidden="true" />}
          </div>

          {showOutput && (
            <div className="fade-in-fast">
              <JsonOutput />

              {history.map((item, idx) => (
                <div key={idx} style={{ marginTop: "10px" }}>
                  <div className="term-line">
                    <span className="term-prompt-arrow">➡︎</span>
                    <span className="term-prompt-dir">~</span>
                    <span className="term-typed">{item.cmd}</span>
                  </div>
                  {item.out.map((line, li) => (
                    <div
                      key={li}
                      style={{
                        color: "rgba(226,232,240,0.78)",
                        fontSize: "12px",
                        paddingLeft: "20px",
                        lineHeight: 1.5,
                      }}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  execute(cliInput);
                }}
                className="term-line term-line--mt"
              >
                <span className="term-prompt-arrow">➡︎</span>
                <span className="term-prompt-dir">~</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                  placeholder='type "help" or click a chip...'
                  aria-label="Interactive terminal input"
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "#E2E8F0",
                    fontFamily: "inherit",
                    fontSize: "inherit",
                  }}
                />
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
