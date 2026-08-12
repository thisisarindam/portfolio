# Modern Design & Dev Portfolio

A premium, interactive, and responsive portfolio website showcasing garments & apparel design, AI automation, and web development.

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS (v4)
- **Animations:** GSAP & ScrollTrigger, Lenis (Smooth Scroll), Framer Motion
- **Database (Optional):** PostgreSQL (Drizzle ORM)
- **Deployment:** GitHub Pages (via GitHub Actions)

## Deployment to GitHub Pages
This project is configured for automated static deployment via GitHub Actions:
- **Static Export:** Enabled via `next.config.ts` (`output: 'export'`).
- **Automation Workflow:** Located in `.github/workflows/deploy.yml`.

Every push to the `main` branch compiles the TSX assets and deploys the static site automatically.
