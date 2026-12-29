# Veena M — 3D Interactive Developer Portfolio

A full-stack Software Developer portfolio for **Veena M** (MCA student at Vidyavardhaka College of Engineering, Mysuru), built with **Next.js 16 (App Router)**, **React Three Fiber / Three.js**, **GSAP + ScrollTrigger**, **Lenis**, **Matter.js**, and **TypeScript** in a **Midnight Slate (`#070B12`) + Electric Cyan (`#38BDF8`) & Emerald (`#34D399`)** theme.

## Highlights

- **Scroll-driven 3D Hardware Laptop Hero** — A Draco-compressed GLB laptop (`hardware_laptop.glb`) opens as you scroll and transitions directly into the live **Selected Work** section, backed by a WebGL Liquid Obsidian preloader and shader transitions.
- **Selected Work & Engineering Lab** — Featured case studies for **BehaviorOS** (`<10ms` analytics, `-1.8s` latency, `12+` hardened REST APIs, live demo), **SalonFlow** (Java 21, Spring Boot 3.3, Flyway, PostgreSQL, Docker, live demo), and **RiskGuard** (MCA Final Project — 4-tier tool authorization against indirect prompt injection), plus expandable rows for **Microfinance System** and **Paradise Gateways**. Clicking **Inspect API & Architecture** opens an interactive breakdown of layers, endpoints, security guards, and trade-offs.
- **Dual Interactive Stack View (`03 / Skills`)** — Toggle between a **Matter.js Gravity Pit** (responsive drag, throw, bounce, collision, and reset) and a **3D Skills Constellation** (interactive Three.js orbital graph linked to project usage).
- **Profile, Interactive CLI & Credentials (`04 / Profile`)** — Word-by-word scroll-illuminated bio, live GitHub repo count (`@veenashetty12`), LeetCode link (`@veenaaaa`), an interactive `guest@veena: ~` terminal (`help`, `projects`, `inspect <name>`, `ctf`, `skills`, `resume`, `clear`), and a tabbed **Achievements (4) / Verified Coursera Certificates (4)** grid.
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

## Replacing Project Visuals with Real Screenshots

The carousel images live in `public/assets/veena/` and are referenced from `src/lib/data.ts`:

- `behavioros-1.png`, `behavioros-2.png`, `behavioros-3.png`
- `salonflow-1.png`, `salonflow-2.png`
- `riskguard-1.png`, `riskguard-2.png`
- `microfinance-1.png`, `paradise-1.png`

Drop real app screenshots using those exact filenames to swap them in immediately.

## Deploy on Vercel

Import this repository on [Vercel](https://vercel.com/new) and set:

```env
NEXT_PUBLIC_SITE_URL=https://your-vercel-url.vercel.app
```

## Credits

Portfolio layout, 3D hardware stage, and scroll architecture adapted from [Jonathan-Jesni/portfolio-ver-2](https://github.com/Jonathan-Jesni/portfolio-ver-2) under its license terms, with all personal content, branding, projects, credentials, and theme customized for **Veena M**.
