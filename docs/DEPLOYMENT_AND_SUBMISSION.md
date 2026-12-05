# Cloudflare Pages Deployment & Aethermind 2026 Preliminary Submission Guide

## 1. Cloudflare Pages Deployment (Static Frontend Prototype)

Build settings configured in this repository:
- **Framework preset:** `Vite` (or `None` with static command)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **SPA Routing:** Configured via `public/_redirects` (`/* /index.html 200`) and hash-safe navigation (`#/`)
- **Wrangler config:** [`wrangler.toml`](../wrangler.toml)

### Option A: Deploy via Cloudflare Dashboard (Connected to GitHub — Recommended)
1. Log in to **Cloudflare Dashboard** -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Select repository **`Rocke33/AETHERMIND_BRAC`**.
3. Set:
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Click **Save and Deploy**. Cloudflare provides a public `https://<project>.pages.dev` URL automatically on every push.

### Option B: Direct CLI Deploy via Wrangler
```bash
npm run build
npx wrangler pages deploy dist --project-name bug-busters-aethermind
```
*(Requires `npx wrangler login` once on your local machine.)*

---

## 2. Aethermind 2026 Preliminary Submission Checklist (Dec 5, 2026)

All 4 submission links must be **publicly accessible**:

1. **Lean Canvas / Pitch Deck (Google Drive PDF):**
   - Upload `docs/Bug_Busters_Aethermind_2026_Pitch_Deck.pdf` (7 slides).
   - Right-click -> **Share** -> General access: **Anyone with the link** -> **Viewer**.
2. **Video Pitch (YouTube, max 3 minutes):**
   - Record following Section 3.3 time plan (`0:00–0:30` Intro, `0:30–2:25` How It Works & Tech, `2:25–2:45` SDG 9.4, `2:45–3:00` Future Plan).
   - Set visibility to **Public** or **Unlisted**.
3. **Code Repository (GitHub):**
   - Public URL: `https://github.com/Rocke33/AETHERMIND_BRAC`
   - Created on/after Nov 25, 2026; contains **only static frontend & documentation** prior to Dec 11 at 12:00 PM.
4. **Basic Frontend Mockup / Prototype:**
   - Public Cloudflare Pages deployment URL (`https://...pages.dev`).
