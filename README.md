# Hamere Noah Kidane Mihret

The website of Hamere Noah Kidane Mihret Ethiopian Orthodox Tewahedo Church in Sioux Falls, South Dakota.

**Current address:** <https://afrocoder16.github.io/hamere-noah-kidane-mihret/>

The site introduces the parish, its faith, and its services, shows the day in the Ethiopian Orthodox calendar and the week’s services and events from a Google Calendar, and publishes parish news written in a Google Sheet. Visitors can switch the interface between English and Amharic.

## Find what you need

| I want to… | Read |
| --- | --- |
| Post parish news | [Parish journal and Google Sheets](docs/parish-journal-google-sheets.md) |
| Change the services and events on the home page | [Services, events and Google Calendar](docs/parish-calendar.md) |
| Change service times, contact details, clergy, photos, or documents | [Content guide](docs/content-guide.md) |
| See what must be confirmed before the site launches | [Launch checklist](docs/launch-checklist.md) |
| Run the site on my computer | [Development guide](docs/development.md) |
| Understand how the code fits together | [Architecture](docs/architecture.md) |
| Publish, roll back, or move to a domain name | [Deployment](docs/deployment.md) |
| See what changed recently | [Changelog](docs/changelog.md) |
| Fix or add Amharic wording | [Translations](docs/translations.md) |
| Check or change feast and fast dates | [Church calendar](docs/calendar.md) |

All guides are listed in [docs/](docs/README.md).

## Pages

| Address | Page | State |
| --- | --- | --- |
| `/` | Home: welcome, today's calendar, name, latest news, the week's services and events | Live; shows the usual times until the Google Calendar is connected |
| `/about` | The parish, its clergy, and Church history | Live |
| `/faith` | Creed, five mysteries, sacraments, monthly calendar | Live |
| `/services` | Prayer, sacraments, guidance, teaching, hall rental, and a first visit | Live; its request form is a preview |
| `/departments` | The church departments, with a page each for the Sebeka Gubae, Sebkete Wengel, Senbet Timhirt Bet (with the Mezemeran), and Hisanat Kifel | Live; descriptions await parish confirmation |
| `/visit` | Address, contacts, and service times | Live; times and email await confirmation |
| `/journal` | Every published news post | Live |
| `/membership` | What membership means; links to the application on Give | Live |
| `/give` | Giving, and the membership application | Preview only; nothing is sent and no payment is taken |
| `/credits` | Website credits & licences: who built the site, and the software and fonts it uses | Live |
| `/calendar`, `/sacred-art`, `/gallery`, `/community`, `/services/…` | Old addresses that forward to their new pages | Redirects |

A "preview" looks complete but sends and stores nothing on any server.

## Quick start

You need [Node.js](https://nodejs.org/) 22.22 or newer.

```bash
npm ci                       # install the exact locked versions
cp .env.example .env         # then add the journal sheet and calendar addresses
npx astro dev --background   # start the site at http://localhost:4321/
npx astro dev stop           # stop it
```

Before sending a change:

```bash
npm run check   # type check
npm test        # calendar, journal, services and events, and image tests
npm run build   # production build into dist/
```

The site runs without either address; the journal is simply empty and the usual Sunday times are shown. See the [development guide](docs/development.md).

## Project structure

```text
.
├── src/
│   ├── pages/          one file per web page; the file path is the address
│   ├── layouts/        the shell shared by every page
│   ├── components/     page building blocks, grouped by feature
│   ├── data/           parish facts, gallery text, and website credits
│   ├── lib/            calendar arithmetic, journal and calendar events, link helpers
│   ├── i18n/           Amharic dictionaries and the language switch
│   └── styles/         colours, type, and shared styles
├── public/             files published exactly as they are
│   ├── images/         parish photographs and third-party art
│   ├── documents/      parish council PDFs
│   └── icons/
├── tests/              automated tests
├── docs/               guides
├── archive/            retired material, not published
└── .github/workflows/  automatic build and publishing
```

## How it works

- The site is built with [Astro](https://astro.build/) and Tailwind CSS into plain files. There is no server or database.
- GitHub Actions builds it and publishes it to GitHub Pages after every change to the `main` branch, and again several times a day.
- Parish news is read from a published Google Sheet, and the services and events from a public Google Calendar, during each build. Google is the parish’s chosen back end, so that editors need no code: the forms will be connected to Google Forms.
- Feasts, fasts, and the Ethiopian date are calculated by the site itself, then refreshed in the visitor's browser.

## Credits

The site was built in December 2026 by members of the parish's Senbet Timhirt Bet, with the help of the Sebeka Gubae. The builders are named, with links, on the site's Website credits & licences page, which also lists the free software and fonts it uses. To change the names or links, see the [content guide](docs/content-guide.md#website-credits). The pictures that were enhanced with AI tools are listed in [the asset guide](docs/assets.md#ai-enhanced-images), not on the site.
