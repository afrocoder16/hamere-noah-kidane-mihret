# Architecture

## Overview

The website is a static site: [Astro](https://astro.build/) turns the source into plain HTML, CSS, and JavaScript, which GitHub Pages serves. There is no application server and no database. There is no sign-in or admin area; an unfinished [admin dashboard](../archive/code/admin/README.md) was archived before launch.

```text
 Google Sheet (published CSV) ──┐
                                ├──►  astro build  ──►  dist/  ──►  GitHub Pages
 src/ and public/ ──────────────┘    (GitHub Actions)                    │
                                                                         ▼
                                                        Visitor's browser: today's date,
                                                        monthly calendar, language switch
```

## Source layout

```text
src/
├── pages/                 One file per address
│   ├── index, about, faith, services, departments, visit,
│   │   journal, membership, give, sacred-art, credits, 404
│   ├── departments/       sebeka-gubae, sebkete-wengel, senbet-timhirt-bet,
│   │                      hisanat-kifel
│   └── calendar, gallery, community, services/
│                          Redirects from old addresses
├── layouts/
│   └── Base.astro         Every page: head tags, menu, footer, shared scripts
├── components/
│   ├── layout/            Nav, Footer, PageHeader, Redirect
│   ├── home/              TodayStrip
│   ├── faith/             FaithCalendar, FiveMysteries
│   ├── departments/       DepartmentPreview
│   ├── journal/           ParishNoticeboard, ParishUpdateCard
│   └── ornament/          SVG ornament: crosses, interlace bands, arches, dividers
├── data/
│   ├── parish.ts          Parish facts, service times, giving handles, shared lists
│   ├── gallery.ts         Sacred Art entries and the image credit type
│   └── image-credits.json Source and licence of third-party art
├── lib/
│   ├── ethiopic.ts        Ethiopian calendar arithmetic
│   ├── url.ts             Base-path helpers for links and files
│   └── journal/
│       ├── load.ts        Fetches the sheet during a build
│       └── parse-csv.ts   Turns sheet rows into posts; no network access
├── i18n/
│   ├── language-switch.ts Swaps the interface between English and Amharic
│   ├── am.json            Base dictionary
│   ├── am-overrides.ts    Reviewed wording
│   └── am-give.ts         Wording for the Give page
└── styles/global.css      Design tokens and shared styles
```

Dependencies point one way: pages use layouts, components, data, and library code. `data/` and `lib/` never import a component or a page.

## Parish journal

1. [`lib/journal/load.ts`](../src/lib/journal/load.ts) downloads the published CSV once per build, so every page shows the same posts. A build tries three times.
2. [`lib/journal/parse-csv.ts`](../src/lib/journal/parse-csv.ts) keeps ticked rows, reads dates, orders the posts, converts Google Drive links, and collects warnings that name the sheet row.
3. `load.ts` confirms that each Drive image can be fetched; one that cannot is replaced by the default photograph.
4. [`ParishNoticeboard`](../src/components/journal/ParishNoticeboard.astro) shows three posts on the home page and all of them on `/journal`.
5. [`ParishUpdateCard`](../src/components/journal/ParishUpdateCard.astro) draws one post. Drive images are resized and copied into the build. An image that fails in the browser is swapped for the default.

| Situation | Result |
| --- | --- |
| No sheet address configured | The journal is empty; the build succeeds. |
| Sheet unreadable on your computer | The journal is empty and a warning is printed. |
| Sheet unreadable on GitHub (`CI` is set) | The build fails, so the published site is left unchanged. |

## Departments and moved pages

`DEPARTMENTS` in [`data/parish.ts`](../src/data/parish.ts) is the single list of church departments. The menu builds its drop-down from it. [`pages/departments.astro`](../src/pages/departments.astro) pairs each entry, by position, with an introduction in `FEATURES`, drawn by [`DepartmentPreview`](../src/components/departments/DepartmentPreview.astro).

GitHub Pages cannot send server redirects. When a page moves, a file stays at the old address and forwards the visitor, using [`Redirect`](../src/components/layout/Redirect.astro).

## Church calendar

[`lib/ethiopic.ts`](../src/lib/ethiopic.ts) is arithmetic only, and runs in two places:

- **During the build**, to write the initial date, feast, and clock readings into the pages.
- **In the visitor's browser**, where `TodayStrip` recalculates for the current day and `FaithCalendar` draws the month. This keeps the date right between builds.

The rules are described in the [church calendar guide](calendar.md).

## Language switch

Pages are written in English. [`i18n/language-switch.ts`](../src/i18n/language-switch.ts) looks up each piece of visible text in the Amharic dictionaries and replaces it in the browser. The choice is remembered on the visitor's device. See [Translations](translations.md).

## Layout

`Base.astro` provides the page title and description, canonical and social-sharing tags, structured data about the church, a skip link, the menu and footer, the scroll-reveal effect, and the language switch. A page passes `noindex` to stay out of search results.

## Base path

GitHub Pages serves a project site from `/<repository>/`. [`astro.config.mjs`](../astro.config.mjs) applies that prefix when `GITHUB_ACTIONS` is `true`, and [`lib/url.ts`](../src/lib/url.ts) adds it to links and file addresses.

## Outside services

| Service | Used for | Contacted by |
| --- | --- | --- |
| GitHub Pages and Actions | Hosting and building | Both |
| Google Sheets and Drive | Journal text and images | The build; the visitor only for other external image links |
| Google Fonts | Typefaces | The visitor's browser |
| OpenStreetMap | The map on Visit | The visitor's browser |
