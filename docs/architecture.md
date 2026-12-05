# Site architecture

This is an Astro static site. Pages in `src/pages/` use shared layouts and components; parish information and calculated dates live in `src/lib/`. The public parish journal is read from a published Google Sheets CSV at build time.

## Content and routes

- `src/lib/parish.ts` holds parish details, service information, and shared page copy. Values marked `TODO` need confirmation from the parish office.
- `src/lib/parish-journal.ts` reads the published Sheet once per build, and `src/lib/journal-csv.ts` turns its rows into posts. `src/components/journal/` renders them on the home page and on `/journal`.
- `src/lib/ethiopic.ts` calculates Ethiopian dates, feasts, fasts, commemorations, and clock time. `src/components/TodayStrip.astro` refreshes the current day in the visitor's browser. Genna is kept on Tahsas 28 in the year after a six-day Pagume and Tahsas 29 otherwise; Genna and Timket are never fast days; the eve of Timket is Gahad.
- `src/lib/gallery.ts` holds Sacred Art gallery entries and the image credit type. Active licence data is in `src/data/image-credits.json`.
- `src/lib/url.ts` adds Astro's base path to internal links and public asset URLs for GitHub Pages.
- `src/i18n/` and `src/scripts/language-switch.ts` support the Amharic and English interface.

The admin dashboard currently keeps drafts in the browser. It has a proposed separate API contract in [admin-phase-two.md](admin-phase-two.md); it does not publish journal posts.

## Visual assets

Global styles and design tokens live in `src/styles/`. The SVG ornaments in `src/components/ornament/` are reusable components. The `scripts/shot.mjs` and `scripts/crop.mjs` Playwright utilities are for development screenshots and are not part of the build.

See [assets.md](assets.md) for image and document locations, public URL rules, and archive handling.

## Deployment

The GitHub Pages workflow in `.github/workflows/deploy.yml` runs `npm run check`, `npm test`, and the build on pushes to `main`, manual runs, and a schedule. It passes the `PARISH_JOURNAL_SHEET_CSV_URL` and `PUBLIC_ADMIN_API_URL` Actions variables. Scheduled runs also re-enable the workflow through the GitHub API, so that a quiet repository does not have its schedule switched off after 60 days. `astro.config.mjs` applies the repository base path during Actions builds.
