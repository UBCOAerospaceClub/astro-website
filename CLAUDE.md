# UBCO Aerospace website — notes for Claude Code

This is the Astro 5 + Tailwind 4 site for UBCO Aerospace, live at https://ubcoaerospace.ca.
Every merge into `main` deploys the live site through `.github/workflows/deploy.yml`.

## Rules

- Never commit to `main` directly. Work on a branch and open a pull request.
- Never edit `.github/workflows/`, `package-lock.json` or `CNAME` unless asked.
- Run `npm run build` after every change. Fix all errors before you commit.
- Keep every page address the same. If an address must change, add a redirect in `astro.config.mjs`.
- Resize photos to about 1600 px wide (JPG, quality ~80) before you add them. Never add raw camera files.
- Keep a hero or background video muted, under ~10 seconds and under ~5 MB.

## Design

- Black background (`#000`), white text that turns red (`#FF3B2F`) under the mouse, Helvetica. Lines and buttons are red. Colours and fonts are in `src/styles/global.css`.
- Lay out every section on the 12-column grid: the `grid-12` class (24 px gutters, 48 px side margins).
- Separate sections with a 1 px red line (`rule` class). Use flat images: no rounded corners, no shadows.
- No small uppercase "eyebrow" labels above headings. Use `sr-only` headings where a section has no visible title.
- Every page must work at phone width (390 px). The `grid-12` class stacks its children below 760 px. On phones the header becomes a "Menu" button, and a `swipe-row` wrapper turns cards into a sideways-swiping row.

## Where things are

- `src/layouts/base.astro` — header, menu and footer on every page.
- `src/pages/index.astro` — homepage. The lists `divisions`, `executives`, `featured` and `countdowns` are at the top.
- `src/data/club.ts` — shared by several pages: `sponsors`, `sponsorPackage` (Google Drive link), `joinLink` (Rubric), `discordLink`, `email`.
- `src/pages/pizza.astro` + `src/data/pizza.ts` — the hidden pizza tracker at `/pizza`: pizzas owed by each Rocketry subteam (miss a deadline, buy the team pizza). Deliberately silly and unbranded (no base layout, Comic Sans). Not linked anywhere and `noindex`; keep it that way.
- `src/pages/sponsors.astro` — Sponsors page: the package link and sponsor logos (`src/components/SponsorLists.astro`, shared with the homepage: platinum first and largest; tier names and amounts live only in the package). `src/pages/join.astro` — Join page.
- `src/components/DivisionPage.astro` — the shared design of the UAV, Rocketry and Fixed Wing pages.
- `src/pages/<division>/index.astro` — each division's text, hero picture and team leads.
- `src/pages/<division>/projects/<project>/index.md` — one project page. Each one becomes a row on its division page.
- `src/layouts/project.astro` — the shared design of project pages.
- `src/subteams/<division>/NN-name.md` — one subteam: `logo` (landscape, includes the name), up to 3 `images`, and text. NN sets the order.
- `public/media/` — homepage photos and hero media: the see-through rocket render (`hero-rocket.*`), the clips that play after it (`hero-loop.mp4`, `hero-drone.mp4`) and the dithered background (`hero-dither.png`, made by `scripts/make-hero-dither.cjs`).
- `public/<division>/subteams/<subteam>/` — subteam logos and photos.
- `src/pages/gallery.astro` + `src/gallery/` — the Gallery page. Every photo and video in `src/gallery/` shows, in file-name order. Videos: muted MP4, under ~10 s and ~5 MB, with an optional `NN-name.poster.jpg` still beside it.
- `incoming/` — raw photos and videos waiting to be processed (ignored by git). Each folder has a `WHAT-GOES-HERE.txt`. On "process incoming": resize, move into place, update paths, move originals to `incoming/_done/`, then build.
- `README.md` — the beginner's guide. Update it when you change how something is edited.

## Checks before a pull request

1. `npm run build` passes.
2. Open each changed page at desktop and phone width.
3. No placeholder text in square brackets is left on a page that goes live.
