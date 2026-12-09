# Neela Sai Kumar — Developer Portfolio

Interactive developer portfolio for **Neela Sai Kumar**, Full-Stack Developer & B.Tech Computer Science & Engineering student (Generative AI Specialization) at **Aurora Higher Education and Research Academy** in collaboration with **NIAT**.

Built with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, **GSAP**, **Lenis**, **Framer Motion**, **Three.js**, and **Matter.js**.

---

## Sections & Highlights

1. **Hero (`#hero`)** — Full-viewport terracotta/copper introduction with spoken entrance video (`assets/intro.mp4` transitioning cleanly to `assets/stand.png`), quick actions, WhatsApp chat link, and Resume modal trigger.
2. **About (`#about`)** — Staggered editorial layout featuring studio portrait (`profile-about.jpg`), introduction, and an interactive 3D carousel (`RotatingPillarsCarousel`) of core engineering & creative pillars.
3. **Skills (`#skills`)** — Interactive split-rail architecture (`SkillDiscovery3D`) and physics pit (`GravityPit` via Matter.js) across Web Development, Programming Languages, Databases (`MySQL`, `MongoDB`, `Supabase`), Tools & Platforms, and Design & AI Tools.
4. **Projects (`#projects`)** — Showcases **Viksit Civifix** (`React`, `Node.js`, `Express.js`, `MongoDB`, `Mongoose` — deployed on Vercel & Render) and **Employee Attendance Tracking System** (`React`, `Vite`, `Tailwind CSS`, `Chart.js`, `JavaScript`).
5. **Education (`#education`)** — Academic coursework and training at Aurora Higher Education and Research Academy × NIAT (NxtWave of Innovation in Advanced Technologies).
6. **Experience (`#experience`)** — Frontend Developer Internship at SKDIV Industries Pvt. Ltd.
7. **Contact (`#contact`)** — Interactive FormSubmit dispatch with validation, confetti feedback, direct email/Gmail compose fallbacks, WhatsApp, GitHub, and LinkedIn links.

---

## Project Structure

```text
├── index.html                  # Document head, fonts, and Vite root entry
├── public/                     # Static assets (resume PDF, portraits, intro media, project & skill images)
├── src/
│   ├── components/
│   │   ├── about/              # About section and pillars carousel
│   │   ├── background/         # Unified WebGL shader section backdrops
│   │   ├── common/             # Navbar, Footer, CommandPalette, ResumeModal, CustomCursor, BrandIcons
│   │   ├── contact/            # Contact section & form
│   │   ├── education/          # Education timeline
│   │   ├── experience/         # Experience timeline
│   │   ├── hero/               # Hero section & talking character stage
│   │   ├── motion/             # GSAP ScrollTrigger transitions, EmberBurnOverlay, CometCard, etc.
│   │   ├── projects/           # Featured project cards
│   │   └── skills/             # Interactive SkillDiscovery3D & GravityPit
│   ├── data/                   # Portfolio content and skill domain configs
│   ├── lib/                    # WebGL backdrop engine, Lenis smooth scroll, motion environment, burn controls
│   ├── types/                  # TypeScript domain interfaces
│   ├── utils/                  # Web Audio API sound effects
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Scripts

```bash
npm install
npm run dev      # Start local dev server (http://localhost:5173/)
npm run lint     # Run oxlint checks
npm run build    # Type-check with tsc -b and build production bundle to dist/
npm run preview  # Preview dist/ locally
```

---

## Deployment

Configured for [Vercel](https://vercel.com) via [vercel.json](vercel.json) (`vite` framework preset, `npm run build`, output directory `dist`).
