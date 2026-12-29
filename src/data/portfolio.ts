import type {
  AchievementItem,
  JourneyMilestone,
  PhilosophyPrinciple,
  ProjectItem,
  ResearchStage,
  SkillItem,
  SocialLink,
} from "@/types/portfolio";

export const PROFILE = {
  name: "Veena M",
  monogram: "VM",
  role: "Software Developer | Full-Stack: React, Node.js, TypeScript",
  headline:
    "I build intelligent digital experiences and solve real-world engineering problems.",
  intro:
    "MCA student (CGPA 8.7) and full-stack developer who builds and secures web applications with React, Node.js, TypeScript and PostgreSQL.",
  institution: "Vidyavardhaka College of Engineering, Mysuru",
  location: "Mysuru, Karnataka",
  email: "veenam2712@gmail.com",
  phone: "+91 6361584053",
  portraitPath: "/images/veena.jpg",
  resumePath: "/resume.pdf",
  aboutParagraphs: [
    "I am Veena M, an MCA student (CGPA 8.7/10) at Vidyavardhaka College of Engineering, Mysuru, with a BCA (CGPA 9.3/10) from JSS College for Women, Chamarajanagar.",
    "I build and secure full-stack web applications using React, Next.js, Node.js, TypeScript, and PostgreSQL. I designed and shipped a solo SaaS product with 12+ REST endpoints, CSRF protection, rate limiting, and Zod schema validation—cutting page latency by 1.8 seconds.",
    "My technical interests span backend engineering, application architecture, database systems, AI agent security, and data structures in Java.",
    "I believe in learning by building, measuring real bottlenecks, and understanding the engineering decisions behind every product.",
  ],
};

export const RESUME_EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Vidyavardhaka College of Engineering, Mysuru",
    score: "CGPA 8.7/10",
    period: "Pursuing",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "JSS College for Women, Chamarajanagar",
    score: "CGPA 9.3/10",
    period: "May 2025",
  },
  {
    degree: "Pre-University Course (12th)",
    institution: "JSS PU College, Chamarajanagar",
    score: "89%",
    period: "April 2022",
  },
];

export const RESUME_SKILL_GROUPS = [
  {
    label: "Languages",
    items: "TypeScript, JavaScript, Java, Python (basics), C",
  },
  {
    label: "Frontend",
    items: "React.js, Next.js, HTML5, CSS3, Tailwind CSS, Recharts, SWR",
  },
  {
    label: "Backend & APIs",
    items:
      "Node.js, Express.js, RESTful APIs, JWT authentication, role-based access control, Zod validation",
  },
  {
    label: "Databases & ORM",
    items: "PostgreSQL, MySQL, Prisma ORM",
  },
  {
    label: "Tools",
    items: "Git, GitHub, Postman, VS Code",
  },
  {
    label: "AI",
    items: "LLM integration, AI-assisted development (Claude)",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/veenashetty12",
    handle: "github.com/veenashetty12",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/veena-m-b84558392",
    handle: "linkedin.com/in/veena-m-b84558392",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/veenaaaa",
    handle: "leetcode.com/u/veenaaaa",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "behavioros",
    title: "BehaviorOS",
    category: "Personal Project | Solo Developer",
    shortDescription:
      "Intelligence-first behavior tracking SaaS platform with custom server-side analytics engines running under 10ms.",
    fullDescription:
      "Built a full-stack SaaS platform with three custom server-side analytics engines (Pearson correlation, failure pattern detector, 4-factor risk model) running in under 10ms with no external ML dependencies. Engineered 12+ REST API endpoints with origin-based CSRF protection, rate limiting, and Zod schema validation, cutting page latency by 1.8 seconds.",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Prisma ORM",
      "Clerk Auth",
      "Recharts",
      "SWR",
      "Tailwind CSS",
      "Framer Motion",
    ],
    highlights: [
      "Three custom server-side analytics engines (Pearson correlation, failure pattern detector, 4-factor risk model) running in <10ms",
      "12+ REST API endpoints with origin-based CSRF protection, in-memory rate limiting (60 req/min), and Zod schema validation",
      "Removed a redundant per-request database check, reducing page latency by 1.8 seconds",
      "Responsive dashboard built with Next.js 16, Recharts, and Framer Motion",
      "Solved the new-user cold-start problem with progressive 4-stage feature unlocking",
    ],
    githubUrl: "https://github.com/veenashetty12/BehaviorOS",
    architecture: [
      {
        label: "Interactive UI",
        detail: "Next.js 16, Recharts, SWR & Framer Motion with 4-stage feature unlocking",
      },
      {
        label: "Security & API Layer",
        detail: "12+ REST endpoints with CSRF protection, 60 req/min rate limiting & Zod",
      },
      {
        label: "Analytics Engines",
        detail: "Pearson correlation, failure pattern detector & 4-factor risk model (<10ms)",
      },
      {
        label: "Storage & Auth",
        detail: "Prisma ORM on PostgreSQL (Neon) with Clerk authentication",
      },
    ],
  },
  {
    id: "riskguard",
    title: "RiskGuard",
    category: "MCA Final Project | AI Security",
    shortDescription:
      "Risk-aware tool authorization layer defending AI agents against indirect prompt injection.",
    fullDescription:
      "An authorization layer that scores each AI-agent tool call for risk and decides to allow, monitor, request approval, or block it, defending against indirect prompt injection. Evaluated rule-based and ML-based risk scoring against baselines on held-out cases with ablation results and a Streamlit inspection dashboard.",
    technologies: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "Machine Learning",
      "AI Security",
    ],
    highlights: [
      "Scores each AI-agent tool call to allow, monitor, request approval, or block",
      "Defends against indirect prompt injection via taint tracking and argument provenance",
      "Compared rule-based and ML-based risk scoring against baselines on held-out evaluation cases",
      "Includes ablation study results evaluating component contributions",
      "Streamlit dashboard with live simulator, benchmark results, and per-case inspector",
    ],
    githubUrl: "https://github.com/veenashetty12/Risk-Guard",
    statusNote: "MCA Final Project",
    architecture: [
      {
        label: "Untrusted Context",
        detail: "External content flagged with taint and origin metadata",
      },
      {
        label: "Provenance Tracker",
        detail: "Traces how tainted tokens influence proposed tool arguments",
      },
      {
        label: "Risk Scorer",
        detail: "Rule-based & ML-based scoring evaluated with ablation benchmarks",
      },
      {
        label: "Policy Gate & UI",
        detail: "Allow, monitor, request approval, or block with Streamlit live simulator",
      },
    ],
  },
  {
    id: "microfinance",
    title: "Microfinance System",
    category: "Hackathon Team Project | Frontend & APIs",
    shortDescription:
      "Microfinance platform for rural communities with loan lifecycle management, EMI computation, and RBAC.",
    fullDescription:
      "Developed a microfinance platform for rural communities supporting loan lifecycle management, eligibility verification, EMI computation, and expense analytics. Features role-based access control with JWT authentication across Admin, Staff, and Customer tiers and an AI-assisted financial guidance module.",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
      "JWT",
      "Git",
    ],
    highlights: [
      "Loan lifecycle management, eligibility verification, EMI computation, and expense analytics",
      "Role-based access control (RBAC) with JWT authentication for Admin, Staff, and Customer tiers",
      "Integrated AI-assisted financial guidance module",
      "Modular REST APIs with Node.js and PostgreSQL for transactionally consistent loan approvals",
    ],
    statusNote: "Hackathon Team Project",
    architecture: [
      {
        label: "Tiered Client",
        detail: "Frontend interfaces tailored for Admin, Staff, and Customer workflows",
      },
      {
        label: "Auth & RBAC",
        detail: "JWT authentication enforcing role-based access across endpoints",
      },
      {
        label: "Node.js / Express API",
        detail: "Modular REST APIs handling eligibility, EMI, and loan approvals",
      },
      {
        label: "PostgreSQL",
        detail: "Transactionally consistent persistence for financial records",
      },
    ],
  },
  {
    id: "salonflow",
    title: "SalonFlow",
    category: "Full-Stack Application | Java Backend",
    shortDescription:
      "Salon appointment booking and management system with conflict-safe scheduling and layered backend architecture.",
    fullDescription:
      "A full-stack salon appointment booking and management platform engineered with a Next.js 14 TypeScript frontend and a Java 21 / Spring Boot 3.3 backend. Designed around relational data integrity, role-based authentication, versioned database migrations, and containerized deployment.",
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Java 21",
      "Spring Boot 3.3",
      "Spring Security",
      "Spring Data JPA",
      "PostgreSQL",
      "Flyway",
      "Docker",
    ],
    highlights: [
      "Layered backend engineering with Spring Boot 3.3 and Spring Data JPA",
      "Authentication and route protection powered by Spring Security",
      "End-to-end appointment booking and schedule management",
      "Deterministic schema versioning using Flyway migrations",
      "Booking conflict prevention to avoid overlapping time slots",
    ],
    githubUrl: "https://github.com/veenashetty12/salonflow",
    architecture: [
      {
        label: "Client Layer",
        detail: "Next.js 14 + TypeScript UI for browsing services and booking slots",
      },
      {
        label: "Security & API",
        detail: "Spring Boot 3.3 REST controllers guarded by Spring Security",
      },
      {
        label: "Domain & Persistence",
        detail: "Spring Data JPA services enforcing booking conflict checks",
      },
      {
        label: "Database & Infra",
        detail: "PostgreSQL managed via Flyway migrations and Docker",
      },
    ],
  },
  {
    id: "paradise-gateways",
    title: "Paradise Gateways",
    category: "Web Development",
    shortDescription:
      "A responsive Lakshadweep travel information website built with core web fundamentals.",
    fullDescription:
      "A clean, content-focused travel information website highlighting destinations, experiences, and travel planning details for Lakshadweep using semantic HTML, custom CSS styling, and vanilla JavaScript interactivity.",
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Semantic HTML structure for accessible travel content",
      "Custom responsive CSS layouts without framework overhead",
      "Interactive client-side navigation and UI behaviors in JavaScript",
    ],
    githubUrl: "https://github.com/veenashetty12/Paradise-Gateways",
  },
];

export const SKILLS: SkillItem[] = [
  // Programming
  {
    id: "typescript",
    name: "TypeScript",
    category: "Programming",
    status: "production",
    summary: "Strongly typed frontend and full-stack application logic.",
    projects: ["BehaviorOS", "SalonFlow"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Programming",
    status: "production",
    summary: "Interactive web interfaces, async APIs, and DOM engineering.",
    projects: ["Paradise Gateways", "BehaviorOS", "Microfinance System"],
  },
  {
    id: "java",
    name: "Java",
    category: "Programming",
    status: "production",
    summary: "Strong foundations in Java, data structures, and Spring Boot backend engineering.",
    projects: ["SalonFlow"],
  },
  {
    id: "python",
    name: "Python",
    category: "Programming",
    status: "exploring",
    summary: "Python (basics) — used for risk scoring prototypes, evaluation scripts, and Streamlit dashboards.",
    projects: ["RiskGuard"],
  },
  {
    id: "sql",
    name: "SQL",
    category: "Programming",
    status: "production",
    summary: "Relational querying, constraints, and schema migrations.",
    projects: ["BehaviorOS", "Microfinance System", "SalonFlow"],
  },
  {
    id: "c",
    name: "C",
    category: "Programming",
    status: "exploring",
    summary: "Foundational systems programming, memory, and algorithmic problem-solving.",
    projects: [],
  },

  // Frontend
  {
    id: "react",
    name: "React.js",
    category: "Frontend",
    status: "production",
    summary: "Component-driven UI architecture and responsive state management.",
    projects: ["BehaviorOS", "SalonFlow"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    status: "production",
    summary: "App Router applications (Next.js 14 & 16), server/client boundaries, and routing.",
    projects: ["BehaviorOS", "SalonFlow"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    status: "production",
    summary: "Utility-first responsive styling and modern design systems.",
    projects: ["BehaviorOS", "SalonFlow"],
  },
  {
    id: "recharts",
    name: "Recharts",
    category: "Frontend",
    status: "production",
    summary: "Interactive analytics dashboards and behavioral data visualization.",
    projects: ["BehaviorOS"],
  },
  {
    id: "swr",
    name: "SWR",
    category: "Frontend",
    status: "production",
    summary: "Stale-while-revalidate data fetching and responsive client caching.",
    projects: ["BehaviorOS"],
  },
  {
    id: "html",
    name: "HTML5",
    category: "Frontend",
    status: "production",
    summary: "Semantic, accessible document structure.",
    projects: ["Paradise Gateways", "BehaviorOS", "SalonFlow"],
  },
  {
    id: "css",
    name: "CSS3",
    category: "Frontend",
    status: "production",
    summary: "Responsive layouts, animations, and custom visual systems.",
    projects: ["Paradise Gateways"],
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    status: "production",
    summary: "Modular backend APIs and server-side engineering.",
    projects: ["Microfinance System", "BehaviorOS"],
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    status: "production",
    summary: "RESTful routing, middleware, and transactional loan workflows.",
    projects: ["Microfinance System"],
  },
  {
    id: "restapis",
    name: "RESTful APIs",
    category: "Backend",
    status: "production",
    summary: "12+ secured endpoints with CSRF protection, rate limiting, and validation.",
    projects: ["BehaviorOS", "Microfinance System", "SalonFlow"],
  },
  {
    id: "jwt-rbac",
    name: "JWT & RBAC",
    category: "Backend",
    status: "production",
    summary: "Role-based access control and token authentication across Admin, Staff, and Customer tiers.",
    projects: ["Microfinance System"],
  },
  {
    id: "zod",
    name: "Zod Validation",
    category: "Backend",
    status: "production",
    summary: "Runtime schema validation for reliable API contracts.",
    projects: ["BehaviorOS"],
  },
  {
    id: "springboot",
    name: "Spring Boot",
    category: "Backend",
    status: "production",
    summary: "RESTful Java services, dependency injection, and Spring Security.",
    projects: ["SalonFlow"],
  },

  // Databases
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Databases",
    status: "production",
    summary: "Relational modeling, ACID transactions, and conflict prevention.",
    projects: ["BehaviorOS", "Microfinance System", "SalonFlow"],
  },
  {
    id: "prisma",
    name: "Prisma ORM",
    category: "Databases",
    status: "production",
    summary: "Type-safe ORM modeling and database queries.",
    projects: ["BehaviorOS"],
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Databases",
    status: "exploring",
    summary: "Relational database querying and academic/backend practice.",
    projects: [],
  },

  // Tools & AI
  {
    id: "git",
    name: "Git & GitHub",
    category: "Tools",
    status: "production",
    summary: "Version control, branching, and collaborative repository workflows.",
    projects: ["BehaviorOS", "Microfinance System", "RiskGuard", "SalonFlow"],
  },
  {
    id: "postman",
    name: "Postman",
    category: "Tools",
    status: "production",
    summary: "API endpoint testing and payload verification.",
    projects: ["BehaviorOS", "SalonFlow"],
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "Tools",
    status: "production",
    summary: "Primary development environment and debugging workflow.",
    projects: ["BehaviorOS", "Microfinance System", "RiskGuard"],
  },
  {
    id: "neon",
    name: "Neon",
    category: "Tools",
    status: "production",
    summary: "Serverless PostgreSQL hosting and cloud database workflows.",
    projects: ["BehaviorOS"],
  },
  {
    id: "streamlit",
    name: "Streamlit",
    category: "Tools",
    status: "production",
    summary: "Interactive ML evaluation dashboard, live simulator, and per-case inspector.",
    projects: ["RiskGuard"],
  },
  {
    id: "docker",
    name: "Docker",
    category: "Tools",
    status: "production",
    summary: "Containerized local environments and reproducible backend builds.",
    projects: ["SalonFlow"],
  },
  {
    id: "llm-ai",
    name: "LLM Integration",
    category: "Tools",
    status: "exploring",
    summary: "AI-assisted product features, agent tool safety, and Claude-assisted development.",
    projects: ["RiskGuard", "Microfinance System"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "hack-vvce-2026",
    title: "Winner (1st Place, Team)",
    event:
      "HACK VVCE 2026 Capture The Flag (CTF) Competition — RankBook Learning & Software Solutions with VVCE Mysuru",
    rank: "1st Place",
    year: "Nov 2026",
    category: "CTF",
    description:
      "Secured first place as a team in the Capture The Flag security challenge at HACK VVCE 2026, organized by RankBook Learning & Software Solutions with VVCE Mysuru.",
    highlights: [
      "Collaborative security analysis under timed competition",
      "Applied web, logic, and investigative problem-solving",
    ],
  },
  {
    id: "futurex-ctf",
    title: "Winner",
    event: "Capture The Flag (CTF) Challenge — FutureX Club, MCA Dept., VVCE Mysuru",
    rank: "1st Prize",
    year: "VVCE Mysuru",
    category: "CTF",
    description:
      "Won the Capture The Flag challenge hosted by the FutureX Club, MCA Department at Vidyavardhaka College of Engineering, Mysuru.",
    highlights: [
      "Systematic vulnerability discovery and flag extraction",
      "Hands-on cybersecurity fundamentals",
    ],
  },
  {
    id: "astro-rithms",
    title: "Runner-up",
    event: "Astro-Rithms Coding Competition — MCA Dept., DSATM Bangalore",
    rank: "2nd Place",
    year: "DSATM Bangalore",
    category: "Competitive Coding",
    description:
      "Achieved runner-up finish in the Astro-Rithms algorithmic coding competition hosted by the MCA Department at DSATM Bangalore.",
    highlights: [
      "Algorithmic problem solving under time constraints",
      "Clean edge-case handling and complexity optimization",
    ],
  },
  {
    id: "code-red-rit",
    title: "Runner-up",
    event: "Code Red Coding Competition — MCA Dept., RIT Bangalore",
    rank: "2nd Place",
    year: "RIT Bangalore",
    category: "Competitive Coding",
    description:
      "Earned runner-up position in the Code Red coding competition hosted by the MCA Department at RIT Bangalore.",
    highlights: [
      "Rapid debugging and structured algorithmic thinking",
      "Competitive programming accuracy",
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "mca-vvce",
    period: "Pursuing · CGPA 8.7/10",
    title: "Master of Computer Applications (MCA)",
    organization: "Vidyavardhaka College of Engineering, Mysuru",
    type: "Education",
    summary:
      "Postgraduate studies focused on full-stack engineering, backend systems, databases, data structures in Java, and AI security.",
    details: [
      "MCA Final Project: RiskGuard — Risk-Aware Tool Authorization for AI Agents",
      "Active in hackathons, Capture The Flag challenges, and coding competitions",
    ],
  },
  {
    id: "bca-jss",
    period: "May 2025 · CGPA 9.3/10",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "JSS College for Women, Chamarajanagar",
    type: "Education",
    summary:
      "Graduated with 9.3/10 CGPA, building strong fundamentals in programming, DBMS, and web technologies.",
    details: [
      "Pre-University Course (12th), JSS PU College, Chamarajanagar — 89% (April 2022)",
    ],
  },
  {
    id: "fullstack-projects",
    period: "Engineering Practice",
    title: "Full-Stack Products & Security",
    organization: "BehaviorOS, Microfinance System & SalonFlow",
    type: "Engineering",
    summary:
      "Designed and shipped end-to-end applications across React, Next.js, Node.js, Java/Spring Boot, and PostgreSQL.",
    details: [
      "BehaviorOS: 12+ REST endpoints, CSRF, rate limiting, Zod validation, and 1.8s latency reduction",
      "Microfinance System: RBAC with JWT for Admin, Staff & Customer tiers + AI guidance",
    ],
  },
  {
    id: "competitions-ctf",
    period: "Competitions",
    title: "Hackathons, CTFs & Coding Contests",
    organization: "VVCE Mysuru, DSATM & RIT Bangalore",
    type: "Competition",
    summary:
      "Proven problem-solving and cybersecurity performance across inter-college events.",
    details: [
      "1st Place (Team) at HACK VVCE 2026 CTF and Winner at FutureX Club CTF",
      "Runner-up at Astro-Rithms (DSATM Bangalore) and Code Red (RIT Bangalore)",
    ],
  },
];

export const RESEARCH_STAGES: ResearchStage[] = [
  {
    id: "untrusted-input",
    step: "01",
    title: "Untrusted Context & Indirect Injection",
    status: "Implemented in Prototype",
    description:
      "External data (documents, web snippets, tool outputs) enters the agent context and may conceal adversarial instructions.",
    mechanisms: [
      "Input source tagging to separate user intent from external data",
      "Taint initialization on untrusted context segments",
    ],
  },
  {
    id: "provenance-taint",
    step: "02",
    title: "Taint Tracking & Argument Provenance",
    status: "Implemented in Prototype",
    description:
      "Before a tool is invoked, RiskGuard inspects where the tool name and argument values originated.",
    mechanisms: [
      "Tracks whether arguments derive from trusted user prompts or tainted external text",
      "Captures provenance signals for downstream risk scoring",
    ],
  },
  {
    id: "risk-classification",
    step: "03",
    title: "Rule-Based & ML Risk Scoring",
    status: "Implemented in Prototype",
    description:
      "Compares rule-based and ML-based risk scoring against baselines on held-out evaluation cases with ablation results.",
    mechanisms: [
      "Feature extraction over provenance and action sensitivity",
      "Held-out evaluation benchmarks and ablation comparisons",
    ],
  },
  {
    id: "policy-enforcement",
    step: "04",
    title: "Tiered Policy Decisions & Dashboard",
    status: "Implemented in Prototype",
    description:
      "Authorization layer decides to allow, monitor, request approval, or block each tool call with full visibility.",
    mechanisms: [
      "4-tier decision gate: allow, monitor, request approval, or block",
      "Streamlit dashboard with live simulator, benchmarks & per-case inspector",
    ],
  },
  {
    id: "evaluation-limits",
    step: "05",
    title: "Evaluation & Ongoing Extensions",
    status: "Ongoing Research",
    description:
      "Benchmarking utility preservation vs. attack catch rates and addressing multi-step agentic workflows.",
    mechanisms: [
      "Analyzing false positives vs. indirect prompt injection detection",
      "Studying adaptive injections and multi-turn taint propagation",
    ],
  },
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    number: "01",
    title: "Understand the problem before writing code.",
    summary:
      "Clarify constraints, failure modes, and domain rules first so the implementation solves the actual problem.",
    practice:
      "Map entity relationships, user flows, and edge cases before choosing frameworks or writing handlers.",
  },
  {
    number: "02",
    title: "Build for correctness, not just appearance.",
    summary:
      "Visual polish matters, but data integrity, authentication, and predictable state transitions come first.",
    practice:
      "Enforce CSRF protection, rate limiting, Zod validation, and strict TypeScript contracts beneath the UI.",
  },
  {
    number: "03",
    title: "Understand technical trade-offs.",
    summary:
      "Every architectural choice—rule-based vs. ML scoring, ORM vs. raw SQL—carries real costs.",
    practice:
      "Evaluate complexity, latency, maintainability, and security impact rather than following defaults blindly.",
  },
  {
    number: "04",
    title: "Test assumptions and investigate failures.",
    summary:
      "Bugs, CTF challenges, and model misclassifications are signals that reveal how a system actually behaves.",
    practice:
      "Profile bottlenecks directly—like removing a redundant DB check to cut 1.8s of latency in BehaviorOS.",
  },
  {
    number: "05",
    title: "Keep learning through practical engineering.",
    summary:
      "Real understanding comes from shipping products, running evaluations, and experimenting beyond tutorials.",
    practice:
      "Bridge academic CS foundations with solo SaaS builds, hackathons, and AI security research.",
  },
];
