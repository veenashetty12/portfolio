export const PROJECTS = [
  {
    id: "behavioros",
    title: "BehaviorOS",
    subtitle: "Intelligence-First Behavior Tracking SaaS",
    description:
      "Built a full-stack SaaS platform with three custom server-side analytics engines (Pearson correlation, failure pattern detector, 4-factor risk model) running in under 10ms with no external ML dependencies. Engineered 12+ REST API endpoints with CSRF protection, rate limiting, and Zod validation, cutting page latency by 1.8 seconds.",
    proofPoints: [
      "Three custom server-side analytics engines running in <10ms",
      "12+ REST endpoints with CSRF, 60 req/min rate limiting & Zod",
      "Removed redundant per-request DB check, cutting page latency by 1.8s",
    ],
    tech: "Next.js 16, TypeScript, PostgreSQL (Neon), Prisma ORM, Clerk Auth, Recharts, SWR, Tailwind CSS",
    tags: ["Full-Stack SaaS", "Security", "Performance"],
    github: "https://github.com/veenashetty12/BehaviorOS",
    links: [
      { label: "View Source", href: "https://github.com/veenashetty12/BehaviorOS" },
      { label: "Live Demo", href: "https://behavior-os-delta.vercel.app/demo", demo: true },
    ],
    images: [
      "/assets/veena/behavioros-1.png",
      "/assets/veena/behavioros-2.png",
      "/assets/veena/behavioros-3.png",
    ],
    imageAlts: [
      "BehaviorOS live 120-day demo dashboard with Predictive Risk Engine",
      "BehaviorOS 2026 activity heatmap and biometric sleep/energy trends",
      "BehaviorOS weekly behavioral digest and per-habit completion report",
    ],
    metric: "<10ms analytics · -1.8s latency · 12+ secured REST APIs",
  },
  {
    id: "salonflow",
    title: "SalonFlow",
    subtitle: "Conflict-Safe Appointment & Java Backend System",
    description:
      "Full-stack salon appointment booking and management platform engineered with a Next.js 14 TypeScript frontend and a Java 21 / Spring Boot 3.3 backend. Designed around relational data integrity, Spring Security role protection, Flyway versioned migrations, and Dockerized parity.",
    proofPoints: [
      "Layered Java 21 + Spring Boot 3.3 & Spring Data JPA backend",
      "Spring Security authentication and role-protected endpoints",
      "Deterministic Flyway SQL migrations & booking conflict prevention",
    ],
    tech: "Next.js 14, TypeScript, Java 21, Spring Boot 3.3, Spring Security, Spring Data JPA, PostgreSQL, Flyway, Docker",
    tags: ["Java Backend", "Full-Stack", "PostgreSQL"],
    github: "https://github.com/veenashetty12/salonflow",
    links: [
      { label: "View Source", href: "https://github.com/veenashetty12/salonflow" },
      { label: "Live Demo", href: "https://salonflow-steel.vercel.app/", demo: true },
    ],
    images: [
      "/assets/veena/salonflow-1.png",
      "/assets/veena/salonflow-2.png",
    ],
    imageAlts: [
      "SalonFlow live landing experience and appointment booking hero",
      "SalonFlow brand philosophy and curated treatment showcase",
    ],
    metric: "Java 21 · Spring Boot 3.3 · Flyway migrations · Dockerized",
  },
  {
    id: "riskguard",
    title: "RiskGuard",
    subtitle: "Risk-Aware Tool Authorization for AI Agents",
    description:
      "MCA Final Project building an authorization layer that scores each AI-agent tool call for risk and decides to allow, monitor, request approval, or block it against indirect prompt injection. Compared rule-based and ML-based risk scoring against baselines with ablation results and a Streamlit simulator.",
    proofPoints: [
      "Taint tracking & argument provenance across untrusted inputs",
      "Rule-based vs. ML-based scoring benchmarked with ablation studies",
      "Streamlit dashboard with live simulator & per-case inspector",
    ],
    tech: "Python, Scikit-learn, Streamlit, Machine Learning, AI Security",
    tags: ["AI Security", "MCA Final Project", "Guardrails"],
    github: "https://github.com/veenashetty12/Risk-Guard",
    links: [
      { label: "View Source", href: "https://github.com/veenashetty12/Risk-Guard" },
    ],
    images: [
      "/assets/veena/riskguard-1.png",
      "/assets/veena/riskguard-2.png",
    ],
    imageAlts: [
      "RiskGuard v2 evaluation: ASR, FPR, LTCR, and latency across 3 conditions",
      "RiskGuard average decision latency benchmark (0.0614 ms ML-based)",
    ],
    metric: "4-tier auth policy · rule vs ML ablation · live Streamlit simulator",
  },
  {
    id: "microfinance",
    title: "Microfinance System",
    subtitle: "Rural Community Loan Lifecycle & RBAC Platform",
    description:
      "Hackathon team project for rural communities featuring loan lifecycle management, eligibility verification, EMI computation, and expense analytics. Implemented role-based access control with JWT authentication for Admin, Staff, and Customer tiers alongside an AI-assisted financial guidance module.",
    tech: "Node.js, Express.js, PostgreSQL, REST APIs, JWT, Git",
    tags: ["Hackathon", "Node.js", "RBAC"],
    github: "https://github.com/veenashetty12",
    links: [
      { label: "GitHub Profile", href: "https://github.com/veenashetty12" },
    ],
    images: ["/assets/veena/microfinance-1.png"],
    imageAlts: ["Microfinance System RBAC and transactional loan workflow"],
    metric: "JWT RBAC (3 tiers) · transactional PostgreSQL · AI guidance",
  },
  {
    id: "paradise-gateways",
    title: "Paradise Gateways",
    subtitle: "Lakshadweep Travel Information Website",
    description:
      "Responsive travel information website showcasing destinations, experiences, and planning guides for Lakshadweep, built with semantic HTML5, custom CSS3 layouts, and vanilla JavaScript interactivity.",
    tech: "HTML5, CSS3, JavaScript",
    tags: ["Frontend", "Responsive Web"],
    github: "https://github.com/veenashetty12/Paradise-Gateways",
    links: [
      { label: "View Source", href: "https://github.com/veenashetty12/Paradise-Gateways" },
    ],
    images: ["/assets/veena/paradise-1.png"],
    imageAlts: ["Paradise Gateways Lakshadweep travel interface"],
    metric: "Semantic HTML5 · custom responsive CSS3 · vanilla JS",
  },
] as const;

export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);
export const SECONDARY_PROJECTS = PROJECTS.slice(3);

export const BUILDING = [
  {
    id: "building-riskguard",
    status: "Exploring",
    title: "AI Agent Security & Authorization",
    description:
      "Extending RiskGuard to evaluate multi-turn taint propagation, adaptive indirect prompt injections, and utility-vs-security trade-offs on tool-calling agents.",
    tags: ["Python", "AI Security", "Evaluation"],
    steps: ["TAINT", "PROVENANCE", "SCORE", "GATE", "EVALUATE"],
  },
  {
    id: "building-backend",
    status: "Building",
    title: "Java & Full-Stack Systems",
    description:
      "Deepening backend architecture with Java 21, Spring Boot, PostgreSQL, and hardened Next.js REST APIs—backed by 1st Place at HACK VVCE 2026 CTF and FutureX Club CTF.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    steps: ["DESIGN", "MIGRATE", "SECURE", "TEST", "DEPLOY"],
  },
] as const;

export type BuildingItem = (typeof BUILDING)[number];

export const ACHIEVEMENTS = [
  {
    rank: "1st Place",
    title: "HACK VVCE 2026 CTF",
    org: "RankBook Learning & VVCE Mysuru · Nov 2026",
  },
  {
    rank: "1st Prize",
    title: "Capture The Flag (CTF)",
    org: "FutureX Club, MCA Dept., VVCE Mysuru",
  },
  {
    rank: "Runner-up",
    title: "Astro-Rithms Coding Competition",
    org: "MCA Dept., DSATM Bangalore",
  },
  {
    rank: "Runner-up",
    title: "Code Red Coding Competition",
    org: "MCA Dept., RIT Bangalore",
  },
] as const;

export const CERTIFICATES = [
  {
    title: "Java FullStack Developer Specialization",
    issuer: "Board Infinity",
    date: "Oct 2026",
    url: "https://www.coursera.org/account/accomplishments/specialization/SWX86VU77NS0",
  },
  {
    title: "Software Testing and Automation Specialization",
    issuer: "University of Minnesota",
    date: "Dec 2026",
    url: "https://www.coursera.org/account/accomplishments/specialization/1QDALWKZPN7D",
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    date: "Dec 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/4QHW7GSF71C0",
  },
  {
    title: "Introduction to DevOps",
    issuer: "IBM",
    date: "Nov 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/IFN0BAHVI9RS",
  },
] as const;

export interface EngineeringSpec {
  architecture: { layer: string; detail: string }[];
  endpoints: { method: string; path: string; guard: string; behavior: string }[];
  dataAndDecisions: { label: string; value: string }[];
}

export const ENGINEERING_SPECS: Record<string, EngineeringSpec> = {
  behavioros: {
    architecture: [
      { layer: "Next.js 16 + SWR UI", detail: "Responsive dashboard with Recharts & progressive 4-stage cold-start unlocking" },
      { layer: "API Security Layer", detail: "12+ REST endpoints with origin-based CSRF check, 60 req/min rate limiter & Zod parsing" },
      { layer: "In-Process Analytics", detail: "Pearson correlation, failure pattern detector & 4-factor risk model (<10ms, zero ML deps)" },
      { layer: "Prisma + Neon DB", detail: "Serverless PostgreSQL with Clerk Auth session isolation" },
    ],
    endpoints: [
      { method: "POST", path: "/api/habits/log", guard: "CSRF + RateLimit(60/m) + Zod", behavior: "Logs check-in and triggers <10ms risk recalculation" },
      { method: "GET", path: "/api/analytics/patterns", guard: "Clerk Auth + SWR Cache", behavior: "Returns Pearson correlations & failure windows" },
      { method: "PATCH", path: "/api/habits/[id]", guard: "CSRF + Ownership Check", behavior: "Updates habit targets with strict schema validation" },
    ],
    dataAndDecisions: [
      { label: "Latency Optimization", value: "Removed redundant per-request DB check, cutting page latency by 1.8s" },
      { label: "Zero-ML Analytics", value: "Pure TypeScript statistical engines avoid external Python cold-start latency" },
    ],
  },
  salonflow: {
    architecture: [
      { layer: "Next.js 14 Client", detail: "TypeScript booking flow with stylist & slot availability views" },
      { layer: "Spring Security", detail: "Role-based authentication & route protection filter chain" },
      { layer: "Spring Boot 3.3 Domain", detail: "Transactional booking service enforcing overlap conflict checks" },
      { layer: "PostgreSQL + Flyway", detail: "Versioned SQL migrations & Dockerized environment parity" },
    ],
    endpoints: [
      { method: "POST", path: "/api/v1/appointments", guard: "Spring Security + Conflict Check", behavior: "Books slot or returns 409 Conflict on overlapping interval" },
      { method: "GET", path: "/api/v1/services", guard: "Public / Cached", behavior: "Lists salon services, duration & pricing" },
      { method: "PATCH", path: "/api/v1/appointments/{id}/status", guard: "Admin Role Guard", behavior: "Updates booking lifecycle state transactionally" },
    ],
    dataAndDecisions: [
      { label: "Schema Versioning", value: "Flyway SQL migrations guarantee deterministic DB state across Docker & prod" },
      { label: "Concurrency Safety", value: "Interval overlap validation prevents double-booked stylist slots" },
    ],
  },
  riskguard: {
    architecture: [
      { layer: "Context Tagger", detail: "Separates trusted user instructions from untrusted external context" },
      { layer: "Provenance Tracker", detail: "Traces taint propagation into proposed AI-agent tool arguments" },
      { layer: "Risk Scorer", detail: "Compares rule-based and Scikit-learn ML scoring with ablation benchmarks" },
      { layer: "4-Tier Policy Gate", detail: "Allow, Monitor, Request Approval, or Block inside Streamlit live simulator" },
    ],
    endpoints: [
      { method: "EVAL", path: "authorize_tool_call(ctx, tool, args)", guard: "Taint + Provenance Check", behavior: "Computes continuous risk score [0..1] from context & argument origin" },
      { method: "GATE", path: "policy_decision(score)", guard: "4-Tier Thresholds", behavior: "Routes call to Allow / Monitor / Human Approval / Block" },
    ],
    dataAndDecisions: [
      { label: "Graduated Policy", value: "4-tier authorization preserves benign agent utility while blocking hijacks" },
      { label: "Empirical Ablation", value: "Evaluated rule vs. ML risk scoring on held-out indirect injection suite" },
    ],
  },
};
