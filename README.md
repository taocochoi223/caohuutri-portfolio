# Cao Hữu Trí — Backend Engineering Portfolio (.NET 8 & PostgreSQL)

Bilingual (`EN` / `VI`) backend engineering portfolio showcasing .NET 8 Clean Architecture, CQRS, database concurrency design, payment/cloud integrations, automated testing, and Docker & Cloud VPS deployment across **HR Connect** (SEP490 Capstone) and **V-Closet** (EXE201 Startup).

## Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS v3 (`dark` / `light` theme toggle)
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library + jsdom

## Local Development & Verification

```bash
npm install
npm run dev      # Start local dev server (default: http://localhost:5173)
npm test         # Run Vitest unit & interaction tests
npm run build    # Type-check with tsc --noEmit and build production bundle to dist/
npm run preview  # Preview the production build locally
```

## Customizing Contact Info & Adding Your CV PDF

All personal details, project case studies, metrics, and contact links live in [`src/data/profile.ts`](./src/data/profile.ts):

1. **Add LinkedIn URL:** Update `linkedinUrl` inside `profile` (for example: `'https://www.linkedin.com/in/your-handle'`). The Contact card automatically renders the LinkedIn link once populated.
2. **Enable Download CV button:** Place your PDF file at `public/cv.pdf` and set `cvUrl: '/cv.pdf'` in `src/data/profile.ts`.
3. **Add Live Demo URLs:** Set `liveUrl` on any project entry in `profile.projects` if a hosted demo is active.

## Deployment Guides

### Option 1: Vercel (Recommended)

1. Push your repository to GitHub (`https://github.com/taocochoi223/caohuutri-portfolio`).
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import `caohuutri-portfolio`.
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`). `vercel.json` is already included for SPA routing.
4. Click **Deploy**.

### Option 2: Cloudflare Pages

1. Push your repository to GitHub.
2. Open Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select `caohuutri-portfolio` with:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy.

### Option 3: GitHub Pages

1. If hosting at `https://taocochoi223.github.io/caohuutri-portfolio/`, add `base: '/caohuutri-portfolio/'` in `vite.config.ts`.
2. Build `dist/` via GitHub Actions (`actions/deploy-pages`) or push `dist/` to `gh-pages`.
