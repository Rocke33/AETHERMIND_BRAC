# Bug Busters: AI Fabric Defect & Predictive Maintenance System

**Aethermind 2026 — National Innovation Challenge (BRAC University Computer Club)**
- **Competition Track:** Industry and Enterprise Automation (Section 2.5)
- **UN Sustainable Development Goal:** SDG Target 9.4 & Indicator 9.4.1
- **Team:** Bug Busters — Jahangirnagar University (Department of Computer Science & Engineering)
- **Round 1 Status:** Static Frontend UI Prototype & Architecture Documentation (Zero Backend / Zero DB / Zero ML Code prior to Dec 11, 2026 12:00 PM per Rulebook Section 5.3)

---

## 1. Team Members

| # | Name | Role | University & Department |
| :- | :--- | :--- | :--- |
| 01 | **Md Rocke Ahmed** | Team Leader · Systems & Full-Stack Lead | Jahangirnagar University · Dept. of CSE |
| 02 | **Nadia Akter Mou** | Member 2 · Computer Vision & UI/UX Lead | Jahangirnagar University · Dept. of CSE |
| 03 | **Istiyak Raz Apurbo** | Member 3 · Predictive Maintenance & Data Lead | Jahangirnagar University · Dept. of CSE |
| 04 | **Asma Akter Lupa** | Member 4 · Product Strategy & SDG Impact Lead | Jahangirnagar University · Dept. of CSE |

---

## 2. Project Overview & Problem Statement

Bangladesh is the world's second-largest apparel exporter, with Readymade Garment (RMG) exports reaching **$39.35 billion in FY2024–25 (81.49% of national merchandise exports)** and **$38.70 billion in FY2025–26 (80.62%)** (BGMEA / Export Promotion Bureau). Yet factory floors across **3,300–3,700 active export RMG plants** and **1,880+ primary textile mills** (BTMA) still suffer from two tightly coupled operational bottlenecks:

1. **Slow, Fatigued Manual Fabric Inspection:**
   - Human visual inspection typically achieves **60%–75% accuracy** and caps frame speeds at **10–20 meters/minute**, with mid-shift eye fatigue driving **15%–30%** missed flaws.
   - Undetected defects (holes, oil stains, broken picks, thick slubs, shade streaks) degrade finished fabric value by **45%–65%** and contribute to **~600,000 tonnes/year** of pre-consumer textile waste (*jhoot*) in Bangladesh.
2. **Reactive Machine Maintenance:**
   - Unplanned machinery stoppages consume **3%–5% of annual textile mill turnover**, while worn knitting needles, bearings, or dye pumps silently generate defective fabric long before catastrophic failure.

**Bug Busters** solves both challenges through a unified, retrofit-ready B2B SaaS platform combining:
- **VisionGuard AI (Fabric Defect Detection):** Automated defect localization and ASTM D5430 4-Point grading.
- **PulseSense PdM (Predictive Maintenance):** Continuous vibration, thermal, and motor current monitoring with Remaining Useful Life (RUL) alerts and closed-loop root-cause correlation.

---

## 3. Demonstrated Round 1 Frontend Features (Demo Data Only)

> **Compliance Notice:** In strict adherence to Aethermind 2026 Rulebook Sections 3.2(3) and 5.3, this Round 1 repository contains **only static frontend code, simulated demo datasets, and architecture documentation**. Live backend services, database schemas, external API integrations, and AI/ML model implementations will be written strictly during the 10-day Round 3 build window (**December 11, 2026 12:00 PM – December 20, 2026**).

Implemented static UI modules:
- **Landing Overview (`#/`):** Product branding, dual-pillar summary, verified Bangladesh RMG context, and transparent Round 1 vs. Round 3 boundary.
- **Operations Dashboard (`#/dashboard`):** Interactive shift switcher (`Shift A`, `Shift B`, `24h Rollup`), floor filter (`Knitting`, `Weaving`, `Dyeing & Finishing`), KPI tiles, machine health matrix, and stateful maintenance work-order scheduling modal.
- **Fabric Defect Detection (`#/defect-detection`):** HTML5 `<canvas>` procedural textile weave visualizer for 4 pre-loaded factory roll samples (Single Jersey, 3/1 Twill, CVC Fleece, Compact Poplin), interactive bounding-box overlays, ASTM D5430 4-Point roll scorecard, defect diagnostics modal, and a local image upload preview dropzone (explicitly labelled as frontend preview only).
- **Predictive Maintenance (`#/predictive-maintenance`):** Selectable 6-machine asset fleet, 24-hour SVG vibration RMS & bearing temperature trend charts against ISO 10816 limits, fault diagnosis summaries, and stateful work-order lifecycle (`Open -> Scheduled -> Resolved`).
- **Analytics & Reports (`#/analytics`):** Defect distribution Pareto breakdown, 7-day simulated OEE trend, ASTM grade filterable audit table, certificate preview modal, print-to-PDF layout, and working client-side CSV report export.
- **SDG 9.4 & Architecture (`#/impact`):** SDG Target 9.4 & Indicator 9.4.1 alignment, measurable KPI framework, Round 3 10-day build plan, and team roster.

---

## 4. Technology Stack (Round 1 Frontend)

- **Framework:** React 19 + TypeScript 5.8
- **Bundler:** Vite 6 (outputs pure static assets in `dist/`)
- **Styling:** Modern native CSS (`color-scheme: light dark`, `light-dark()`, CSS Grid & Subgrid, Container Queries `@container`, logical properties, native `<dialog>` & `popover="auto"`)
- **Icons & Visualization:** `lucide-react` + native HTML5 `<canvas>` and semantic inline `<svg>` charts
- **Hosting Target:** Cloudflare Pages (static `dist/` + `public/_redirects` + `wrangler.toml`)

---

## 5. Local Frontend Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build static production bundle (outputs to dist/)
npm run build

# 4. Preview production bundle locally
npm run preview
```

---

## 6. Documentation & Pitch Deck

- **7-Slide Pitch Deck PDF:** [`docs/Bug_Busters_Aethermind_2026_Pitch_Deck.pdf`](./docs/Bug_Busters_Aethermind_2026_Pitch_Deck.pdf)
- **System Architecture Blueprint:** [`docs/SYSTEM_ARCHITECTURE.md`](./docs/SYSTEM_ARCHITECTURE.md)
- **Proposed Future AI Architecture:** [`docs/PROPOSED_AI_ARCHITECTURE.md`](./docs/PROPOSED_AI_ARCHITECTURE.md)
- **UN SDG 9.4 Alignment & Impact Framework:** [`docs/SDG_9_4_ALIGNMENT.md`](./docs/SDG_9_4_ALIGNMENT.md)
- **Cloudflare Deployment & Submission Guide:** [`docs/DEPLOYMENT_AND_SUBMISSION.md`](./docs/DEPLOYMENT_AND_SUBMISSION.md)

---

## 7. AI Tools, Open-Source Libraries & Data Attribution (Rulebook Section 7.2)

Per Section 7.2 of the Aethermind 2026 Rulebook, all external libraries, AI assistance, and research data sources are disclosed below:
- **Open-Source Frontend Packages:** React (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`), TypeScript (`typescript`), and Lucide Icons (`lucide-react`).
- **AI Assistance Disclosure:** Antigravity AI coding assistant was used during Round 1 preparation for UI scaffolding, CSS accessibility structuring, documentation synthesis, and pitch deck formatting. All demo telemetry values are clearly marked as simulated demonstration data inside the UI.
- **Factual Research Sources:** BGMEA, Export Promotion Bureau (EPB FY25–26), Bangladesh Bank, BTMA, Mapped in Bangladesh (BRAC University), UN SDG Indicator 9.4.1, and BGMEA/Reverse Resources circularity publications.

---

## 8. License

This project is open-sourced under the [MIT License](./LICENSE).
