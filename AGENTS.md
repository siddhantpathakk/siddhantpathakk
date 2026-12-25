# Portfolio (siddhantpathakk)

This repo is the GitHub profile repo and an Astro site (Astro 5, Tailwind v4). A push to `main` deploys the site to GitHub Pages.

## Commands
- Install: `npm ci`
- Dev server: `npm run dev`
- Build: `npm run build`
- Preview the build: `npm run preview`

## Layout
- Pages: `/`, `/projects/`, `/projects/[slug]/`, `/research/`, `/resume/`, 404.
- All facts live in `src/data/`. `files.ts` orders the project "files". `work.ts` `changes` holds the diff lines.
- `DiffFile.astro` and `DiffLine.astro` draw the diff boxes. `FileTree.astro` is the project sidebar.

## Design rules
- The site reads as a code diff. Only the diff boxes, commands and file names use the mono font. The rest uses Schibsted Grotesk.
- Small type: nothing above 24px. No marquee, count-up or flip numbers.
- Red `-` lines only for a real earlier value. Never invent one.
- Text is visible without JavaScript and with reduced motion.
- Show fewer points on the site than on the résumé PDF.
- awards.log format: `[when] [where] description`.

## Content rules
- Use descriptive product names. Never use internal product names or link to internal tools.
- Ask the owner before you publish internal usage or volume figures.

## Rules
- Source code is in `src/`. Static files are in `public/`.
- `dist/` and `.astro/` are build output. Do not edit them.
- The root `README.md` is the GitHub profile page. Keep it short.
