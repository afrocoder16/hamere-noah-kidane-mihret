# Site architecture

This is an Astro static site. Pages in `src/pages/` use shared layouts and components; parish information and calculated dates live in `src/lib/`. The public parish journal is read from a published Google Sheets CSV at build time.

## Content and routes

- `src/lib/parish.ts` holds parish details, service information, and shared page copy. Values marked `TODO` need confirmation from the parish office.
- `src/lib/parish-journal.ts` parses and selects published Sheet rows. `src/components/journal/` renders them on the home page.
- `src/lib/ethiopic.ts` calculates Ethiopian dates, feasts, fasts, commemorations, and clock time. `src/components/TodayStrip.astro` refreshes the current day in the visitor's browser.
- `src/lib/gallery.ts` holds Sacred Art gallery entries and the image credit type. Active licence data is in `src/data/image-credits.json`.
- `src/lib/url.ts` adds Astro's base path to internal links and public asset URLs for GitHub Pages.
- `src/i18n/` and `src/scripts/language-switch.ts` support the Amharic and English interface.

The admin dashboard currently keeps drafts in the browser. It has a proposed separate API contract in [admin-phase-two.md](admin-phase-two.md); it does not publish journal posts.

## Visual assets

Global styles and design tokens live in `src/styles/`. The SVG ornaments in `src/components/ornament/` are reusable components. The `scripts/shot.mjs` and `scripts/crop.mjs` Playwright utilities are for development screenshots and are not part of the build.

See [assets.md](assets.md) for image and document locations, public URL rules, and archive handling.

## Deployment

The GitHub Pages workflow in `.github/workflows/deploy.yml` builds on pushes to `main`, manual runs, and an hourly schedule. It passes the published Sheet URL from the `PARISH_JOURNAL_SHEET_CSV_URL` Actions variable. `astro.config.mjs` applies the repository base path during Actions builds.
