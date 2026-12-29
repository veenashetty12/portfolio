"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LabLayer {
  id: string;
  name: string;
  role: string;
  tech: string;
  responsibility: string;
  contract: string;
}

interface LabCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  stackBadge: string;
  challenge: string;
  layers: LabLayer[];
  apiSecurity: { label: string; detail: string }[];
  dataModel: { entity: string; detail: string }[];
  decisions: { metric: string; title: string; detail: string }[];
}

const LAB_STUDIES: LabCaseStudy[] = [
  {
    id: "salonflow",
    title: "SalonFlow",
    subtitle: "Java 21 + Spring Boot 3.3 + PostgreSQL Booking Engine",
    stackBadge: "Java Backend · Full-Stack",
    challenge:
      "Preventing double-booked appointment slots under concurrent requests while enforcing role-based access and deterministic database evolution.",
    layers: [
      {
        id: "sf-client",
        name: "Next.js 14 Client",
        role: "Presentation & Booking UI",
        tech: "Next.js 14 · TypeScript",
        responsibility:
          "Renders service catalogs, available time slots, and authenticated customer/admin dashboards.",
        contract: "Typed REST payloads with validation before submission.",
      },
      {
        id: "sf-security",
        name: "Spring Security Filter",
        role: "Auth & Route Guard",
        tech: "Spring Security · REST",
        responsibility:
          "Verifies identity and role permissions before requests reach booking or management controllers.",
        contract: "Stateless/session-backed authorization per endpoint.",
      },
      {
        id: "sf-domain",
        name: "Spring Boot Domain Layer",
        role: "Conflict-Safe Scheduling",
        tech: "Java 21 · Spring Boot 3.3 · JPA",
        responsibility:
          "Validates stylist availability, checks overlapping intervals, and coordinates transactional booking writes.",
        contract: "Atomic service methods via Spring Data JPA.",
      },
      {
        id: "sf-db",
        name: "PostgreSQL + Flyway",
        role: "Relational Persistence",
        tech: "PostgreSQL · Flyway · Docker",
        responsibility:
          "Stores users, services, and appointments with deterministic versioned schema migrations.",
        contract: "Reproducible local & containerized DB state.",
      },
    ],
    apiSecurity: [
      {
        label: "Authentication & Access Control",
        detail:
          "Spring Security protects customer booking routes and administrative schedule management endpoints.",
      },
      {
        label: "Booking Conflict Prevention",
        detail:
          "Domain validation rejects overlapping appointment windows for the same resource before persisting.",
      },
      {
        label: "Containerized Parity",
        detail:
          "Docker + Flyway ensure identical database schemas and API behavior across dev and deployment.",
      },
    ],
    dataModel: [
      {
        entity: "Flyway Versioned Migrations",
        detail:
          "Incremental SQL migrations track table creation, foreign keys, and constraints cleanly in Git.",
      },
      {
        entity: "Appointment & Slot Integrity",
        detail:
          "Relational foreign keys link customers, services, and time windows to prevent orphaned bookings.",
      },
    ],
    decisions: [
      {
        metric: "Flyway",
        title: "Deterministic Schema Versioning",
        detail:
          "Chose explicit Flyway SQL migrations over JPA auto-DDL in production-style setups so schema changes are auditable.",
      },
      {
        metric: "Java 21",
        title: "Layered Controller → Service → Repository",
        detail:
          "Separated HTTP mapping from conflict-checking business rules to keep domain logic testable.",
      },
    ],
  },
  {
    id: "behavioros",
    title: "BehaviorOS",
    subtitle: "High-Speed SaaS Analytics & Hardened Next.js API",
    stackBadge: "Full-Stack SaaS · Performance",
    challenge:
      "Delivering real-time behavioral risk & correlation insights with zero external ML latency while hardening 12+ REST endpoints.",
    layers: [
      {
        id: "bo-ui",
        name: "Next.js 16 + Recharts UI",
        role: "Progressive Dashboard",
        tech: "Next.js 16 · SWR · Framer Motion",
        responsibility:
          "Solves new-user cold start with progressive 4-stage feature unlocking and optimistic SWR caching.",
        contract: "Client-side stale-while-revalidate state sync.",
      },
      {
        id: "bo-guard",
        name: "API Security Middleware",
        role: "CSRF, Rate Limit & Zod",
        tech: "12+ REST Endpoints · Clerk Auth",
        responsibility:
          "Enforces origin-based CSRF protection, 60 req/min in-memory rate limiting, and strict Zod schema validation.",
        contract: "Rejects malformed or abusive requests at the edge.",
      },
      {
        id: "bo-engine",
        name: "Server-Side Analytics Engines",
        role: "<10ms Behavioral Compute",
        tech: "TypeScript · Pure Math",
        responsibility:
          "Runs Pearson correlation, failure pattern detection, and a 4-factor risk model in-process without external ML calls.",
        contract: "Deterministic <10ms execution per computation.",
      },
      {
        id: "bo-db",
        name: "Prisma + Neon PostgreSQL",
        role: "Serverless Persistence",
        tech: "Prisma ORM · PostgreSQL (Neon)",
        responsibility:
          "Stores habit definitions, daily check-ins, and computed risk histories with type-safe queries.",
        contract: "Streamlined queries after removing redundant DB check.",
      },
    ],
    apiSecurity: [
      {
        label: "Origin-Based CSRF & Zod Validation",
        detail:
          "12+ REST endpoints verify request origin headers and parse bodies strictly with Zod schemas.",
      },
      {
        label: "In-Memory Rate Limiting (60 req/min)",
        detail:
          "Protects API routes from burst abuse without adding external Redis infrastructure overhead.",
      },
      {
        label: "Clerk Authentication",
        detail:
          "Isolates user habit logs and analytics strictly to authenticated session owners.",
      },
    ],
    dataModel: [
      {
        entity: "Progressive 4-Stage Cold-Start Model",
        detail:
          "Unlocks correlation and risk analytics gradually as check-in volume crosses meaningful thresholds.",
      },
      {
        entity: "Normalized Habit & Log Relations",
        detail:
          "Prisma schema indexes user IDs and timestamps for fast time-series aggregation.",
      },
    ],
    decisions: [
      {
        metric: "-1.8s",
        title: "Eliminated Redundant Per-Request DB Check",
        detail:
          "Profiled request lifecycle and removed an unnecessary database round-trip per request, cutting page latency by 1.8 seconds.",
      },
      {
        metric: "<10ms",
        title: "In-Process Analytics vs. External ML Service",
        detail:
          "Implemented Pearson correlation, failure pattern detector, and 4-factor risk scoring directly in TypeScript to avoid network hops.",
      },
    ],
  },
  {
    id: "riskguard",
    title: "RiskGuard",
    subtitle: "AI Agent Tool Authorization Against Indirect Prompt Injection",
    stackBadge: "AI Security · MCA Final Project",
    challenge:
      "Preventing untrusted external context (web pages, documents, tool outputs) from hijacking an AI agent's tool calls.",
    layers: [
      {
        id: "rg-context",
        name: "Untrusted Context Ingest",
        role: "Taint Initialization",
        tech: "Python · Source Tagging",
        responsibility:
          "Separates trusted user instructions from external data and tags untrusted spans with taint metadata.",
        contract: "Every external input carries provenance origin.",
      },
      {
        id: "rg-prov",
        name: "Argument Provenance Tracker",
        role: "Flow Analysis",
        tech: "Taint Propagation",
        responsibility:
          "Traces whether proposed tool names or arguments are influenced by tainted external content.",
        contract: "Emits provenance features per tool call.",
      },
      {
        id: "rg-scorer",
        name: "Rule + ML Risk Scorer",
        role: "Risk Estimation",
        tech: "Python · Scikit-learn",
        responsibility:
          "Scores each proposed tool call using provenance, context, and action sensitivity; benchmarked with ablation studies.",
        contract: "Outputs continuous risk score & tier.",
      },
      {
        id: "rg-gate",
        name: "4-Tier Policy Gate & Inspector",
        role: "Enforcement & Audit",
        tech: "Streamlit · Live Simulator",
        responsibility:
          "Decides to allow, monitor, request approval, or block the call, visualized in a Streamlit benchmark & per-case inspector.",
        contract: "Auditable authorization decision log.",
      },
    ],
    apiSecurity: [
      {
        label: "4-Tier Authorization Policy",
        detail:
          "Replaces brittle binary allow/deny with allow, monitor, request approval, or block based on risk score.",
      },
      {
        label: "Indirect Prompt Injection Defense",
        detail:
          "Blocks high-risk tool executions when arguments trace back to untrusted external context.",
      },
    ],
    dataModel: [
      {
        entity: "Held-Out Evaluation & Ablation Dataset",
        detail:
          "Evaluates rule-based vs. ML-based scoring on benign utility and injection attack cases.",
      },
      {
        entity: "Per-Case Inspection Trace",
        detail:
          "Records taint origin, risk features, score breakdown, and final policy verdict for each test case.",
      },
    ],
    decisions: [
      {
        metric: "4 Tiers",
        title: "Graduated Policy Over Binary Blocking",
        detail:
          "Allowing human approval or monitoring on medium-risk calls preserves agent utility while stopping high-risk hijack attempts.",
      },
      {
        metric: "Ablation",
        title: "Empirical Rule vs. ML Comparison",
        detail:
          "Built a Streamlit live simulator and ablation view to measure how provenance and ML features contribute individually.",
      },
    ],
  },
];

type LabTab = "architecture" | "security" | "data" | "decisions";

export function EngineeringLabSection() {
  const [selectedProjectId, setSelectedProjectId] = useState(LAB_STUDIES[0].id);
  const [activeTab, setActiveTab] = useState<LabTab>("architecture");
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(0);

  const study =
    LAB_STUDIES.find((s) => s.id === selectedProjectId) ?? LAB_STUDIES[0];
  const activeLayer = study.layers[selectedLayerIndex] ?? study.layers[0];

  const handleProjectSwitch = (id: string) => {
    setSelectedProjectId(id);
    setSelectedLayerIndex(0);
  };

  return (
    <section id="engineering-lab" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Lab"
          title="Architecture, Security & Trade-offs."
          description="Inspect how the flagship systems are structured under the hood—from request validation and conflict-safe persistence to latency optimization."
        />

        {/* Project Switcher */}
        <div
          role="tablist"
          aria-label="Select project architecture"
          className="mb-6 flex flex-wrap gap-3"
        >
          {LAB_STUDIES.map((item) => {
            const active = item.id === study.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleProjectSwitch(item.id)}
                className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
                  active
                    ? "border-[#EAAA00]/70 bg-[#3A0F34] text-[#DDE3E8] text-[#3A0F34] shadow-[0_0_24px_rgba(234,170,0,0.22)]"
                    : "border-[#3A0F34]/15 bg-white/65 text-[#4E2A49] hover:border-[#EAAA00]/40 hover:text-[#3A0F34]"
                }`}
              >
                <p className="font-display text-sm font-bold">{item.title}</p>
                <p className="font-mono text-[10px] text-[#3A0F34]">
                  {item.stackBadge}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Lab Workspace */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#3A0F34]/15 pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs text-[#3A0F34]">
                {study.subtitle}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#3A0F34]">
                {study.title} — System Design Breakdown
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4E2A49]">
                <span className="font-semibold text-[#3A0F34]">
                  Core Challenge:
                </span>{" "}
                {study.challenge}
              </p>
            </div>

            {/* Sub-view Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#3A0F34]/15 bg-white/85 p-1.5">
              {[
                { id: "architecture", label: "Architecture", icon: Layers },
                { id: "security", label: "API & Security", icon: Lock },
                { id: "data", label: "Data Model", icon: Database },
                { id: "decisions", label: "Performance", icon: Gauge },
              ].map((tab) => {
                const Icon = tab.icon;
                const isTab = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as LabTab)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                      isTab
                        ? "bg-[#3A0F34] text-[#DDE3E8] text-[#3A0F34]"
                        : "text-[#4E2A49] hover:text-[#3A0F34]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#3A0F34]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "architecture" && (
            <div className="mt-6 space-y-6">
              <div className="grid gap-3 md:grid-cols-4">
                {study.layers.map((layer, idx) => {
                  const selected = idx === selectedLayerIndex;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerIndex(idx)}
                      className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                        selected
                          ? "border-[#EAAA00]/70 bg-[#3A0F34] text-[#DDE3E8] shadow-[0_0_24px_rgba(234,170,0,0.2)]"
                          : "border-[#3A0F34]/15 bg-white/80 hover:border-[#EAAA00]/40"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[#3A0F34]">
                            LAYER 0{idx + 1}
                          </span>
                          {idx < study.layers.length - 1 && (
                            <ArrowRight className="hidden h-3.5 w-3.5 text-[#4E2A49] md:block" />
                          )}
                        </div>
                        <h4 className="mt-2 font-display text-sm font-bold text-[#3A0F34]">
                          {layer.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#4E2A49]">
                          {layer.role}
                        </p>
                      </div>
                      <p className="mt-3 font-mono text-[10px] text-[#3A0F34]">
                        {layer.tech}
                      </p>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="grid gap-4 rounded-2xl border border-[#EAAA00]/30 bg-white/85 p-5 sm:grid-cols-2"
              >
                <div className="flex items-start gap-3">
                  <Server className="mt-0.5 h-5 w-5 shrink-0 text-[#3A0F34]" />
                  <div>
                    <p className="font-mono text-xs text-[#3A0F34]">
                      Layer Responsibility
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#3A0F34]">
                      {activeLayer.responsibility}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GitBranch className="mt-0.5 h-5 w-5 shrink-0 text-[#3A0F34]" />
                  <div>
                    <p className="font-mono text-xs text-[#3A0F34]">
                      Boundary Contract
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#4E2A49]">
                      {activeLayer.contract}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {study.apiSecurity.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#EAAA00]/25 bg-white/80 p-5"
                >
                  <div className="flex items-center gap-2 text-[#3A0F34]">
                    <ShieldCheck className="h-4 w-4" />
                    <h4 className="font-display text-sm font-bold text-[#3A0F34]">
                      {item.label}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E2A49]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "data" && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {study.dataModel.map((item) => (
                <div
                  key={item.entity}
                  className="rounded-xl border border-[#EAAA00]/25 bg-white/80 p-5"
                >
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4 text-[#3A0F34]" />
                    <h4 className="font-display text-base font-bold text-[#3A0F34]">
                      {item.entity}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E2A49]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "decisions" && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {study.decisions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#EAAA00]/25 bg-white/80 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3A0F34]">
                      <Cpu className="h-3.5 w-3.5" />
                      Engineering Decision
                    </span>
                    <span className="rounded-full border border-[#EAAA00]/40 bg-[#EAAA00]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#3A0F34]">
                      {item.metric}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-[#3A0F34]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E2A49]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
