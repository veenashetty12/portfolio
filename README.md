# Veena M — 3D Interactive Developer Portfolio

A full-stack Software Developer portfolio for **Veena M** (MCA student at VVCE, Mysuru), built with **Next.js 16 (App Router)**, **React Three Fiber / Three.js**, **GSAP + ScrollTrigger**, **Lenis**, **Matter.js**, and **TypeScript** in a **Midnight Slate (`#070B12`) + Electric Cyan (`#38BDF8`) & Emerald (`#34D399`)** theme.

**Live:** [portfolio-veena23.vercel.app](https://portfolio-veena23.vercel.app/)

## Highlights

- **Scroll-driven 3D Hardware Laptop Hero** — A Draco-compressed GLB laptop (`hardware_laptop.glb`) opens as you scroll and transitions into the **Selected Work** section, layered over a faded blueprint grid, ambient cyan/emerald auras, mouse-reactive spotlight, and a WebGL Liquid Obsidian preloader.
- **Selected Work & Engineering Lab** — Live screenshots and benchmarks for **BehaviorOS** (`<10ms` analytics, `-1.8s` latency, `12+` hardened REST APIs, live demo), **SalonFlow** (Java 21, Spring Boot 3.3, Flyway, PostgreSQL, Docker, live demo), and **RiskGuard** (MCA Final Project — 4-tier tool authorization against indirect prompt injection with v2 evaluation charts), plus expandable rows for **Microfinance System** and **Paradise Gateways**. Clicking **Inspect API & Architecture** opens an interactive breakdown of layers, endpoints, security guards, and trade-offs (`Esc` / click-outside close, custom reticle cursor support).
- **Dual Interactive Stack View (`03 / Skills`)** — Toggle between a **Matter.js Gravity Pit** (responsive drag, throw, bounce, collision, and reset) and a **3D Skills Constellation** (interactive Three.js orbital graph linked to project usage).
- **Profile, Interactive CLI & Credentials (`04 / Profile`)** — Word-by-word scroll-illuminated bio, live GitHub repo count (`@veenashetty12`), LeetCode profile (`@veenaaaa`), an interactive `guest@veena: ~` terminal (`help`, `projects`, `inspect <name>`, `ctf`, `skills`, `resume`, `clear`), and a tabbed **Achievements (4) / Verified Coursera Certificates (4)** grid.
- **Custom HUD Reticle & Accessibility** — Precision targeting reticle cursor on fine pointers, dynamic `{ VM }` favicon & Open Graph image, `prefers-reduced-motion` fallbacks, keyboard focus trapping, and clean static prerendering.

## Tech Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **3D & Shaders:** Three.js · React Three Fiber · Drei (Draco GLB, custom GLSL)
- **Motion & Physics:** GSAP + ScrollTrigger · Lenis · Matter.js
- **Fonts:** Plus Jakarta Sans · JetBrains Mono · Instrument Serif

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | Run ESLint               |

## Deploy on Vercel

1. Import this repository on [Vercel](https://vercel.com/new) (Next.js is auto-detected).
2. Add the **Config** environment variable:
   ```env
   NEXT_PUBLIC_SITE_URL=https://portfolio-veena23.vercel.app
   ```
3. Under **Settings → Deployment Protection**, ensure Production is publicly accessible (disable Vercel Authentication on Production).

## Credits

Portfolio layout, 3D hardware stage, and scroll architecture adapted from [Jonathan-Jesni/portfolio-ver-2](https://github.com/Jonathan-Jesni/portfolio-ver-2) under its license terms, with all personal content, branding, projects, credentials, and theme customized for **Veena M**.
