# Hamere Noah Kidane Mihret

Astro website for the Hamere Noah Kidane Mihret Ethiopian Orthodox Tewahedo parish in Sioux Falls, South Dakota.

## Local development

Use Node.js 22.22 or newer.

```bash
npm ci
npx astro dev --background
npx astro dev status
npx astro dev logs
npx astro dev stop
npm run check
npm test
npm run build
```

The development site runs at `http://localhost:4321/`. The static build is written to `dist/`.

Copy `.env.example` to `.env` and set `PARISH_JOURNAL_SHEET_CSV_URL` to the published Google Sheets CSV URL. `.env` is ignored by Git.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/pages/` | Public and admin routes. |
| `src/components/` | Shared page sections and UI; `journal/`, `admin/`, and `ornament/` group related components. |
| `src/layouts/` | Public and admin page shells. |
| `src/lib/parish.ts` | Parish details, service information, and page content. |
| `src/lib/ethiopic.ts` | Ethiopian calendar and clock calculations. |
| `src/lib/parish-journal.ts` | Reads the published Google Sheets CSV during the build. |
| `src/lib/journal-csv.ts` | Turns sheet rows into posts: dates, ordering, and image links. |
| `src/lib/gallery.ts` | Sacred Art gallery entries and image credit type. |
| `src/data/image-credits.json` | Source and licence records for credited art. |
| `src/i18n/` and `src/scripts/` | Amharic translations and the language switch. |
| `src/styles/` | Global styles and design tokens. |
| `public/images/parish/` | Parish images grouped into `church/`, `clergy/`, `community/`, `ministries/`, and `decorative/`. |
| `public/images/heritage/` | Retained third-party art used in the site. |
| `public/icons/` | The parish favicon. |
| `public/documents/` | Public parish council PDFs. |
| `archive/` | Previous content and images retained outside the public site. |
| `tests/` | Calendar and journal tests (`npm test`). |
| `docs/` | Editing and development guides. |

Astro serves `public/` files without processing them. Source references use the new folders; the journal loader also recognizes older `/pics/` and `/art/` paths in Google Sheets rows.

See the [project guides](docs/README.md) for the architecture and asset conventions.

## Parish journal

Google Sheets is the public journal's source of truth. Editors add one row per post and check `Publish`. Posts are ordered by date, with the pinned post first. The home page shows three; `/journal` lists them all. Amharic and English titles and summaries come from their respective cells. `Show more` expands long summaries; `Read more` opens the Facebook post link when supplied.

The site reads the published CSV during each build. Local development also reads it when rendering the page. GitHub Actions rebuilds the deployed site on pushes to `main`, on manual runs, and on a schedule that GitHub runs a few times a day. If the sheet cannot be read there, the build fails and the last published site stays online. See [the Google Sheets guide](docs/parish-journal-google-sheets.md) and its [nine-column template](docs/parish-journal-template.csv).

The `/admin` interface currently saves browser drafts. It does not publish to the public journal. The proposed future API is described in [the admin handoff](docs/admin-phase-two.md).

## Images and credits

Parish photographs are grouped in `public/images/parish/`. Seven Wikimedia images remain in `public/images/heritage/` for backgrounds and the Sacred Art gallery. The [Credits page](src/pages/credits.astro) reads their source and licence records from `src/data/image-credits.json`, and says which images were enhanced with AI tools. Earlier images and their original metadata are preserved in [the image archive](archive/images/README.md).

Approved council PDFs can be placed in `public/documents/`; see [the document guide](docs/sebeka-gubae-document-library.md).

## Deployment and content review

The [GitHub Pages workflow](.github/workflows/deploy.yml) type checks, tests, builds, and publishes `dist/`. Set the repository Actions variable `PARISH_JOURNAL_SHEET_CSV_URL` to the same published CSV URL used locally. `astro.config.mjs` sets the GitHub Pages base path during Actions builds.

Before publishing parish details, review the `TODO` values in `src/lib/parish.ts`. Several service and contact details still need confirmation from the parish office.

Online giving is a preview: card fields are switched off and nothing is sent. Zelle, Cash App, and Venmo show "To be confirmed" until their confirmed handles are entered in `GIVING_HANDLES` in `src/lib/parish.ts`.

Astro is pinned to 7.4.1 because later 7.4 releases need Node.js 22.23.4 or newer. After upgrading Node, run `npm install astro@latest` to pick up its newer fixes, and raise `engines` in `package.json`.
