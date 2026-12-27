# Vikram R — Portfolio

A React and TypeScript portfolio for [Vikram R](https://github.com/VikramR2007), built with Vite, Tailwind CSS, GSAP and Lucide. Fonts and portrait assets are self-hosted. The project walkthrough and lab demonstrations run entirely in the browser.

## GitHub Pages

[Portfolio URL](https://vikramr2007.github.io/portfolio_vikram/)

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The [Publish portfolio workflow](https://github.com/VikramR2007/portfolio_vikram/actions/workflows/pages.yml) builds the site on every push to main. Once Pages is enabled, it also deploys the built files. To publish the current commit after enabling Pages, select **Run workflow** on main.

## Develop locally

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and create the deployable files in `dist/`. Relative paths support both a Pages subdirectory and local preview.

## Content and assets

- Edit the profile and internship timeline in `src/main.tsx`. The interactive PCB illustration lives in `src/Board.tsx`. Its connections are simplified for teaching. The other demos live in `src/Projects.tsx` and `src/City.tsx`.
- Update the one-page résumé in `scripts/resume.py`. With ReportLab installed, run `python3 scripts/resume.py` before building. The generated PDF is tracked in `public/`, so the site build only needs Node.
- The portrait in `src/Stage.tsx` uses two WebP sizes of an AI-edited studio portrait. Earlier images are kept in `assets/originals/` outside the published build. Update the static 1200 × 630 sharing image in `public/preview.png` when the portrait or intro changes.
- Site and project styles live in `src/style.css` and `src/projects.css`. Light mode is the default. The site remembers a visitor’s theme and respects reduced motion.
