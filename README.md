# Arindam Maity — Apparel Graphic Design Portfolio

An apparel-first, editorial-style portfolio for **Arindam Maity** (Kolkata, West Bengal, India) covering garment graphics, menswear graphic design, textile & print development, CAD mockups, spot-colour separation, production-ready artwork preparation, and supporting AI-assisted workflow prototypes.

## Stack
- Next.js 16 (App Router, static export)
- React 19 & TypeScript
- Custom editorial CSS (warm neutral paper, heritage pine & terracotta palette)
- Framer Motion (reduced-motion aware subtle reveals)

## Structure
- **Home** — Editorial introduction, identity and featured demonstration folio
- **Apparel Graphics** (`#apparel-graphics`) — Placement artwork, back prints and vector label/mark systems
- **Textile & Print Design** (`#textile-print`) — Repeat patterns, seasonal colourways and geometric prints
- **Design Development** (`#design-development`) — CAD flats, spot-colour separation sheets and production handoff templates
- **Dedicated Study Pages** (`/work/[slug]`) — Full brief (design objective, category, contribution, development, software used, production considerations), multi-plate presentation slots and previous/next navigation
- **AI & Technology** (`#ai-technology`) — Practical AI-assisted prototypes (*DesignTrack*, *VM Compliance Scanner*, *Fashion Competitor Research Tools*, experimental utilities) framed as supporting capabilities
- **About** (`#about`) — Professional background, experience and toolkit
- **Contact** (`#contact`) — Direct email, copy-email button, LinkedIn, GitHub and downloadable placeholder resume PDF

Every chapter also includes a **Gallery / Index** toggle inspired by exhibition catalogues.

## Replacing Placeholder Artwork & Resume
All current artwork visuals are explicitly labelled **DEMO PLACEHOLDER** studio layouts.

1. Place your approved artwork images (JPG, PNG or WebP) inside `public/artwork/`.
2. Update the matching study in `src/data/portfolio.ts` (`coverImageSrc`, `coverImageAlt`, `plates[].imageSrc`, and set `isPlaceholder: false`).
3. Replace `public/Arindam-Maity-Resume-Placeholder.pdf` with your final CV PDF (and update `resumeLabel` / `isResumePlaceholder` in `src/data/portfolio.ts`).

Do not publish confidential employer artwork, internal PO records, credentials or third-party designs without permission.

## Local Development & Verification
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Deployment
- **Vercel:** Static export serves at the root path (`/`). Commits on `apparel-first-demo` generate a Vercel Preview deployment without altering production settings.
- **GitHub Pages:** `.github/workflows/deploy.yml` sets `GITHUB_PAGES=true` so both routes and `public/` assets resolve cleanly under `/portfolio`.

## Contact
- Email: maityarindam1010@gmail.com
- LinkedIn: https://www.linkedin.com/in/arindammaitydesigner/
- GitHub: https://github.com/thisisarindam
