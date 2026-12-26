# Vikram R — Portfolio

A React and TypeScript portfolio for [Vikram R](https://github.com/VikramR2007), built with Vite, Tailwind CSS, GSAP and Lucide. Fonts and portrait assets are self-hosted. The project walkthrough and lab demonstrations run entirely in the browser.

## GitHub Pages

[Portfolio URL](https://vikramr2007.github.io/portfolio_vikram/)

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The [Publish portfolio workflow](https://github.com/VikramR2007/portfolio_vikram/actions/workflows/pages.yml) builds the site on every push to main. Once Pages is enabled, it also deploys the built files. To publish the current commit after enabling Pages, select **Run workflow** on main.

## Develop locally

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and create the deployable files in `dist/`. Relative paths support both a Pages subdirectory and local preview.

Edit the profile in `src/main.tsx`, demos in `src/Projects.tsx` and styles in `src/style.css` and `src/stage.css`. Static media and the public résumé belong in `public/`. The hero uses an AI-enhanced version of the supplied portrait. Its animated signal field and motion controls live in `src/Stage.tsx`. The illustrative booking map is in `src/City.tsx`. The sharing image is a static snapshot. Update it when the portrait or intro changes.
