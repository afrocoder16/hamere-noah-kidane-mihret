# Development guide

How to run, change, and check the website on your own computer.

## Requirements

- [Node.js](https://nodejs.org/) 22.22 or newer, which includes npm.
- Git.

## Set up

```bash
git clone https://github.com/afrocoder16/hamere-noah-kidane-mihret.git
cd hamere-noah-kidane-mihret
npm ci
cp .env.example .env
```

Then open `.env` and add the published journal sheet address. `.env` is ignored by Git; never commit it.

## Environment variables

| Variable | Used for | Required |
| --- | --- | --- |
| `PARISH_JOURNAL_SHEET_CSV_URL` | Published CSV address of the journal sheet. Read while the site is built. | No. Without it the journal is empty. |
| `PARISH_NOTICES_SHEET_CSV_URL` | Alternative notices CSV address, useful for testing. Read while the site is built. | No. The site reads the parish workbook by default. |
| `PARISH_CALENDAR_ICS_URL` | Public iCal address of the parish calendar. Read while the site is built. | No. Without it the usual Sunday times are shown. |

On GitHub the same name is set as a repository Actions variable. See [Deployment](deployment.md).

## Commands

| Command | What it does |
| --- | --- |
| `npx astro dev --background` | Start the development site at `http://localhost:4321/`. |
| `npx astro dev status` | Show whether it is running. |
| `npx astro dev logs` | Show its output, including journal warnings. |
| `npx astro dev stop` | Stop it. |
| `npm run check` | Type check every page, component, and script. |
| `npm test` | Run the automated tests. |
| `npm run build` | Build the site into `dist/`. |
| `npm run preview` | Serve the built site. |

`npm run dev` runs the development server in the foreground instead.

## Before you commit

```bash
npm run check && npm test && npm run build
```

GitHub runs the same three steps, and does not publish if any of them fails. Everything pushed to `main` goes to the live website, so work on a branch when a change needs review.

## Tests

Tests use Node's built-in test runner. No extra framework is needed.

| File | Covers |
| --- | --- |
| [`tests/ethiopic.test.ts`](../tests/ethiopic.test.ts) | Calendar conversion, Easter, Genna, Timket, fast days, and the feast countdown. |
| [`tests/journal.test.ts`](../tests/journal.test.ts) | Reading the sheet: dates, ordering, pinning, images, and warnings. |
| [`tests/calendar.test.ts`](../tests/calendar.test.ts) | Reading the parish calendar: the coming week, later weeks and the agenda, the later list, repeating and changed events, time zone, and recognizing titles. |
| [`tests/assets.test.ts`](../tests/assets.test.ts) | Every image named in the source exists. |

Node runs these TypeScript files directly. A module that a test imports must therefore write relative imports with the `.ts` extension and must not depend on Astro features.

## Conventions

### Where code goes

| Kind | Folder |
| --- | --- |
| A new page | `src/pages/` |
| A building block used by pages | `src/components/<feature>/` |
| Facts or lists shared by several pages | `src/data/` |
| Logic with no markup | `src/lib/` |
| Text used by one page only | The top of that page file |

### Names

- Components: `PascalCase.astro`.
- Other source files and folders: `lowercase-with-hyphens`.
- Images: lowercase with hyphens, describing the picture.

### Links and files in `public/`

The live site is served from a subfolder, so never write a bare site path in markup. Pass it through `u()`:

```astro
---
import { u } from '../lib/url';
---
<a href={u('/visit')}>Visit</a>
<img src={u('/images/parish/church/nave.webp')} alt="The central aisle of the church" />
```

To compare the current page with a link, use `stripBase(Astro.url.pathname)` from the same module.

### Styling

- Tailwind CSS utility classes, with the colour and type tokens defined in [`src/styles/global.css`](../src/styles/global.css).
- Larger components keep their own scoped `<style>` block.
- Tailwind reads class names from `src/` only.
- Put `class="geez"` on Ethiopic text so that it gets the right typeface and line height.

### Behaviour

- Browser code lives in a `<script>` block in the component that needs it. There is no UI framework.
- Add `data-reveal` to fade an element in as it scrolls into view. It stays visible when scripts do not run.
- New English text does not translate itself. See [Translations](translations.md).

## Check the build as it will be published

The published site uses the `/hamere-noah-kidane-mihret/` subfolder. To reproduce that:

```bash
# Git Bash, macOS, Linux
GITHUB_ACTIONS=true npm run build && GITHUB_ACTIONS=true npm run preview
```

```powershell
# Windows PowerShell
$env:GITHUB_ACTIONS = 'true'; npm run build; npm run preview
Remove-Item Env:GITHUB_ACTIONS
```

Then open `http://localhost:4321/hamere-noah-kidane-mihret/`.

## Dependencies

Astro is pinned to version 7.4.1, because later 7.4 releases require Node.js 22.23.4 or newer. After upgrading Node on every machine that builds the site:

1. Run `npm install astro@latest`.
2. Raise `engines.node` in `package.json`.
3. Run the three checks above.

Until then `npm audit` reports a moderate Astro advisory about server features that this static site does not use. Avoid `npm audit fix --force`; it can install a release that will not start on an older Node.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| The development server says it is already running | `npx astro dev status`, then `npx astro dev stop`. |
| The journal is empty on your computer | Check `.env`, then `npx astro dev logs` for a `[parish journal]` message. |
| `npm test` reports a missing image | A path in the source does not match a file in `public/`. Names are case-sensitive on the live site. |
| Astro asks for a newer Node.js after an update | Upgrade Node, or restore `package.json` and `package-lock.json` and run `npm ci`. |
