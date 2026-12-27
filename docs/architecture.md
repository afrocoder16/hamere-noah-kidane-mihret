# Architecture

## Overview

The website is a static site: [Astro](https://astro.build/) turns the source into plain HTML, CSS, and JavaScript, which GitHub Pages serves. There is no application server and no database. There is no sign-in or admin area; an unfinished [admin dashboard](../archive/code/admin/README.md) was archived before launch.

```text
 Google Sheet (published CSV) ──┐
 Google Calendar (public iCal) ─┼──►  astro build  ──►  dist/  ──►  GitHub Pages
 src/ and public/ ──────────────┘    (GitHub Actions)                    │
                                                                         ▼
                                                        Visitor's browser: today's date,
                                                        monthly calendar, language switch
```

Google is the parish’s chosen back end, so that editors need no code. The journal reads a Google Sheet, and the services and events read a Google Calendar. The family card and Sunday school registration are the site’s own design of two Google Forms: the visitor’s browser posts to Google, and each build checks that the questions still match (`src/lib/forms/`). The service request form is still a preview.

## Source layout

```text
src/
├── pages/                 One file per address
│   ├── index, about, faith, services, departments, visit,
│   │   journal, give, credits, 404
│   ├── departments/       sebeka-gubae, sebkete-wengel, senbet-timhirt-bet,
│   │                      hisanat-kifel
│   └── calendar, membership, sacred-art, gallery, community, services/
│                          Redirects from old addresses
├── layouts/
│   └── Base.astro         Every page: head tags, menu, footer, shared scripts
├── components/
│   ├── layout/            Nav, Footer, PageHeader, Redirect
│   ├── home/              TodayStrip, ParishNoticeBanner (the one Home notice), ParishEvents
│   ├── faith/             FaithCalendar, FiveMysteries (the Creed and mysteries book)
│   ├── departments/       DepartmentPreview
│   ├── journal/           ParishNoticeboard, ParishUpdateCard
│   ├── give/              MembershipSection
│   ├── forms/             FamilyCardForm, SundaySchoolForm, their shared script
│   └── ornament/          SVG ornament: crosses, interlace bands, arches, dividers
├── data/
│   ├── parish.ts          Parish facts, service times, giving handles, shared lists
│   ├── forms.ts           The two Google Forms: question numbers and choices
│   └── credits.ts         Website builders, and software and font licences
├── lib/
│   ├── ethiopic.ts        Ethiopian calendar arithmetic
│   ├── url.ts             Base-path helpers for links and files
│   ├── forms/             What is sent to Google, and the check that the forms still match
│   ├── journal/
│   │   ├── load.ts        Fetches the sheet during a build
│   │   └── parse-csv.ts   Turns sheet rows into posts; no network access
│   └── calendar/
│       ├── load.ts        Fetches the parish calendar during a build
│       └── parse-ics.ts   Finds the coming week and later events; no network access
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
2. [`lib/journal/parse-csv.ts`](../src/lib/journal/parse-csv.ts) keeps every row with a title and a date (or only the ticked ones when a `Publish` column exists), reads dates, orders the posts, converts Google Drive links, and collects warnings that name the sheet row.
3. `load.ts` confirms that each Drive image can be fetched; one that cannot is replaced by the default photograph.
4. [`ParishNoticeboard`](../src/components/journal/ParishNoticeboard.astro) shows three posts on the home page and all of them in the Parish Journal section of `/news-events`. The old `/journal` address forwards to that section.
5. [`ParishUpdateCard`](../src/components/journal/ParishUpdateCard.astro) draws one post. Drive images are resized and copied into the build. An image that fails in the browser is swapped for the default.

| Situation | Result |
| --- | --- |
| No sheet address configured | The journal is empty; the build succeeds. |
| Sheet unreadable on your computer | The journal is empty and a warning is printed. |
| Sheet unreadable on GitHub (`CI` is set) | The build fails, so the published site is left unchanged. |

## Services and events

1. [`lib/calendar/load.ts`](../src/lib/calendar/load.ts) downloads the calendar's public iCal feed during the build. A build tries three times. The home page and the Our Faith page both ask for it, and a second ask within a minute gets the same answer, so Google is read once.
2. [`lib/calendar/parse-ics.ts`](../src/lib/calendar/parse-ics.ts) writes out repeating events, including single weeks that were changed or deleted, and works out, on Sioux Falls time (`readParishCalendar`): the next seven days, then up to nine weeks (`weeks`); every day with something on from a month ago to about six months ahead (`agenda`); and the events that do not repeat daily or weekly, from day 8 to day 60, as the “Coming up later” list, at most six. Today stays until its last timed event ends. A Saturday vigil that runs into Sunday is placed under Sunday. It uses [`ical.js`](https://github.com/kewisch/ical.js).
3. [`ParishEvents`](../src/components/home/ParishEvents.astro) draws one block per week and day on Home and News & Events, matching titles against `SUNDAY_PARTS` to add explanations, then the later list. A short script behind the header arrows shows one week at a time.
4. [`FaithCalendar`](../src/components/faith/FaithCalendar.astro) writes the agenda into the page as JSON, and its script marks the days and fills the side panel.

| Situation | Result |
| --- | --- |
| No calendar address configured | `SUNDAY_USUAL_TIMES` is shown. |
| Calendar unreadable on your computer | The usual times are shown and a warning is printed. |
| Calendar unreadable on GitHub (`CI` is set) | The build fails, so the published site is left unchanged. |

The times are fixed at build time, so an edit appears at the next rebuild. The [calendar guide](parish-calendar.md#when-a-change-appears) says how long that takes.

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
| Google Calendar | Services and events | The build |
| OpenStreetMap | The map on Visit | The visitor's browser |

The typefaces are not an outside service: the font files are in [`src/assets/fonts/`](../src/assets/fonts/) and [`src/styles/fonts.css`](../src/styles/fonts.css) lists them (Cinzel, EB Garamond, Instrument Serif, Jost, Noto Serif and Noto Serif Ethiopic, all under the SIL Open Font License). Only the Latin and Ethiopic parts are kept.
