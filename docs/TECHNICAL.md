# Technical reference: Hamere Noah Kidane Mihret website

**Last updated:** 2026-12-31

This is the technical reference in Midvora's two-file format. It points to the guides already in this folder instead of repeating them. The guides are listed in [README.md](README.md).

> Maintenance rule: whenever any section changes, update **Last updated** and add a dated changelog entry at the top. Never delete older entries.

## Changelog

- **2027-01-01**: The family card on the membership form no longer says ደብረ መንክራት before the church name.
- **2027-01-01**: The Amharic heading over the journal on Home is now የደብራችን እንቅስቃሴ. The English heading is now “Our Parish Activities” to match.
- **2027-01-01**: The parish chose the ark design at the meeting. About Us now tells the story with `src/components/story/VoyageDesign.astro` (pictures set out by `Album.astro`), in place of the road. The road (`RoadDesign.astro`) became a sample page kept on the laptop. Fixed a script error when a link opens the page straight at the story. Checked on a built copy: Safari’s engine at 390 and 320 pixels wide and Chrome at laptop size, in Amharic and English: nothing overlaps or runs off the side, the page does not move while scrolling, and no picture is missing. Not checked on a real phone.
- **2027-01-01**: In Amharic, News & Events now uses the Ethiopian calendar: the year and month menus (all thirteen months), the headings, the notice, story and event dates, and the notice on Home. The page still opens on the current month, which in Amharic is the Ethiopian one. The date badge on the cards is hidden in Amharic, since it would repeat the date. The priest’s wording replaces the verse above the journal on Home and the heading over the two names (now “Two words. One name.”). Type check 0 errors, 71 of 71 tests, checked on the dev server in Chrome at laptop size.
- **2027-01-01**: A link to a spot on another page now opens straight there instead of at the top and then sliding down: smooth scrolling starts only after the page has loaded (`:root.settled` in `global.css`). The tabs on News & Events stick right under the header (`--head`, measured in `Base.astro`), and the Journal, Notices and Events links stop with the heading in view. On About Us a mouse click now turns the picture stack in a narrow window. Type check 0 errors, 71 of 71 tests; on a built copy every jump link was opened at laptop and iPhone sizes.
- **2027-01-01**: About Us tells the parish story as a road that moves sideways (`src/components/story/RoadDesign.astro`), in place of the book: a gold line through the years, pictures above it and the words below, a before and now picture of the sanctuary, and on phones one screen at a time. The pictures are listed year by year in `src/components/story/pictures.ts`, with web copies in `public/images/parish/history/`; the Amharic for their descriptions is in `src/i18n/am-overrides.ts`. The story now names Kesis Getu Hailemariam as the one ordained; the date is still blank. The book and the ark voyage are kept on the laptop only, as sample pages with the same pictures. The three short phrases under the group of photos further down About Us were removed, with their translations. The last stop of the road also shows the nave picture used on Home, beside the other picture of the inside.
- **2027-01-01**: The short story on Home now uses the Amharic wording sent for it, word for word, and the English was rewritten to say the same. The tag on the photo (prayer house and street) and the “Our parish home” label in its caption are removed. The button to the full story sits beside the closing line, to save height. Type check 0 errors, 71 of 71 tests; the Amharic on the page was compared line by line with the text sent, in Safari’s engine at laptop and iPhone sizes.
- **2027-01-01**: Home no longer carries the story book; the book is on About Us only. In its place on Home is the earlier “Our parish story” layout with a short summary of the priest’s history in Amharic and English, three figures (1998, 2013, 3 priests and 9 deacons) and a button to the book (`/about#parish`). The summary and its heading were written from [parish-history.md](parish-history.md), not by the priest. The street tag on the photo moved up so it no longer hides the caption. Type check 0 errors, 71 of 71 tests, checked in Safari’s engine in both languages at laptop and iPhone sizes.
- **2026-12-31**: The story book no longer jumps on phones (`src/components/story/BookDesign.astro`). A phone or small tablet shows one page at a time that slides under the finger; every page is the same size, Back and Next stay on the screen, and words that do not fit run on to the next page, measured on the reader’s own screen. On wide screens the page still turns, the year and title stay in one place, short chapters have larger type, and the priests’ pictures are framed closer. Type check 0 errors, 71 of 71 tests; every page turned in Safari’s engine (Playwright WebKit) at iPhone and laptop sizes, and swiped in Chrome with touch events. Not yet tried on a real phone.
- **2026-12-31**: The parish story from the priest (Amharic as written, with an English translation, in [parish-history.md](parish-history.md)) is on Home and About Us as a book whose pages turn (`src/components/story/BookDesign.astro`, words in `story.ts`). It takes the place of the older “Our parish story” part of Home and the opening part of About Us. Chapter headings and picture captions were not written by the priest; the pictures are present-day ones. Two other designs are kept as sample pages on Samson’s laptop only, to show at a meeting (`src/pages/sample-1.astro`, `sample-2.astro`, `src/components/story/samples/`). They are not committed (git on this laptop ignores them through `.git/info/exclude`), so the published site has neither the pages nor the buttons to them. Type check 0 errors, 71 of 71 tests, checked in headless Chrome in both languages at computer and phone sizes.
- **2026-12-29**: Home journal heading is now የደብራችን ሕይወት / Our Parish Life with Psalm 133:1 (132 in Amharic), with a sistrum and a drum as corner ornaments (`JournalOrnaments.astro`). The design with arched pictures is the one kept. Not committed or published.
- **2026-12-29**: Home journal made bolder on its cream background (arched pictures, large day number). All braid and line bands removed from the site at Samson’s request; `Harag.astro` is no longer used. News & Events: cream banner, and journal titles and text in the chosen language only (`NewsBoard.astro`, `news-events.astro`). Type check 0 errors, 71 of 71 tests, build complete. Not committed or published.
- **2026-12-29**: Home journal redesigned on a light background, one language at a time, with a short opening of each post; a card opens the story on News & Events (`ParishNoticeboard.astro`, `ParishUpdateCard.astro`). The Faith calendar is drawn like a printed church calendar (`FaithCalendar.astro`). At the members' request it uses Ge'ez numerals, the only place on the site that does. Type check 0 errors, 71 of 71 tests, checked in headless Chrome at 1440 and 390 wide in both languages. Not committed or published.
- **2026-12-29**: `npm run dev` no longer adds made-up notices, posts or events. Home and News & Events show only what the sheets and calendar hold, the same as the published site.
- **2026-12-29**: Notices are read from the one **Data** tab of the Notices workbook (`src/lib/notices/load.ts`). The seven month tabs no longer exist, and Google answered each with the same tab, so every notice showed seven times.
- **2026-12-29**: Astro updated from 7.4.1 to 7.5.4 and pinned there. Node.js 22.23.4 or newer is now required. On Node 24.15.0: type check 0 errors, 71 of 71 tests, build 23 pages.
- **2026-12-25**: Seven changes on the parish's list. The site opens in Amharic (`src/i18n/language-switch.ts` and an early script in `src/layouts/Base.astro` that hides the page briefly; English is kept once chosen). The header has no colour stripe and no Ge'ez words under English items; its member buttons go to `/give#membership`, and the Membership page moved to `archive/code/pages/` with `/membership` forwarding. Ge'ez numerals are gone from every page. The Today strip links to the Faith calendar. The Home notice is one sheet at a time, the newest live notice shown in full, with no title, the words running on as one piece, and a stamp with the days left (`ParishNoticeBanner.astro`, which takes a single `notice`; the wording is in `src/lib/notices/days-left.ts`, shared with the page's script). The top of it peeks in under the hero (`HomeHero.astro`, 9rem). The English header is set like the Amharic one (`brandName` is now `Hamere Noh Kidanemeheret` and the English side uses Noto Serif, in `Nav.astro` and `Base.astro`). News & Events opens on the current month in three labelled sections, Notices then Journal then Events, each heading naming the time on the same line, such as "December 2026 Notices" (`NewsBoard.astro`). Details are in [changelog.md](changelog.md), which also records the 23 and 24 December work. Type check 0 errors, 70 of 70 tests, checked in Chrome at phone, tablet and computer sizes in both languages. Not committed or published.
- **2026-12-25**: Pre-launch quality check. Fonts self-hosted, 29 pictures re-compressed (page weight down about 35%), preview pages and unused files moved to `archive/`, favicon set, `robots.txt`, `sitemap.xml` and web manifest added, Amharic added for the department pages, Faith intro, Give notes and the 404 page, and every link, picture and page width checked (see the [changelog](changelog.md)). Open items K10 to K12 added.
- **2026-12-21**: Three changes to Home, chosen by the parish from the design previews. (1) The hero is the parish emblem and names over a new sanctuary picture, filling the whole screen with no frame (the parish asked for the gold frame to be removed). The picture comes in three sizes, `church-interior-enhanced-1200.webp`, `-1800.webp` and `-2880.webp`, and the page picks one by screen size (`src/components/home/HomeHero.astro`). Shading is light so the painting’s colours show; the writing is kept readable by a soft shadow and a faint glow behind the text only. (2) The notice banner is the pinned-note design and shows about six lines of the summary on a computer and eight on a phone, in both languages, with the days left on Home and a count of the other live notices (`src/components/home/ParishNoticeBanner.astro`, `liveParishNotices` and `daysLeftOnHome` in `src/lib/notices/feature.ts`). (3) “Two names. One calling.” is “The Gilded Pair”, with a cross in a circle between each plaque and the icon, and the four corner angels kept (`src/components/home/TwoNames.astro`). The Amharic labels “days left on Home” and “more notices” are not written yet and show in English. Type check 0 errors, 67 of 67 tests; checked in Chrome at 1920 × 1080, 1440 × 900, 1366 × 768, tablet and two phone sizes (no sideways scroll; the hero fits the screen height at each). The real notices sheet had no live Home notice that day, so the banner was checked on a temporary page with long English and Amharic sample text, which was then deleted. The preview pages and their components remain in the laptop folder and must not be committed (K9). Not committed or published.
- **2026-12-18**: The Faith calendar names months in one calendar per language (`src/components/faith/FaithCalendar.astro`). English shows only Western months (“December 2026 – January 2027”, “January 7”); Amharic shows the Ethiopian month (ታኅሣሥ ፳፻፲፱) with the Western range under it. The date under each day is in English in both (“Dec 12”). The grid is still the Ethiopian month in both, so the large number is the Ethiopian day. Other pages are unchanged. Type check 0 errors, 66 of 66 tests, checked in Chrome at computer and phone sizes. Not committed or published.
- **2026-12-18**: Added the site’s own design of two parish Google Forms: the family card on Give (it replaces the membership preview form) and Sunday school registration on the Senbet Timhirt Bet page (`src/components/forms/`, `src/data/forms.ts`, `src/lib/forms/`). The visitor’s browser posts straight to Google and the site keeps nothing. Each build reads both forms; if their questions changed, the page links to the Google Form instead. Google does not let the browser read its reply, so “Sent” on screen means the answers left the device, and the page tells the visitor how to confirm by telephone. The forms are public and have no CAPTCHA, so junk entries are possible. One TEST entry was sent to each form and Google answered 200; nobody has yet looked at the responses. Not tried on a real phone, in Safari or Firefox, or with a screen reader. Not committed or published.

- **2026-12-18**: News & Events is now one board filtered by kind, year, month and writer, with each notice and post opening on top of the page (`src/components/news/NewsBoard.astro`, `src/lib/news/board.ts`). Year and month are two drop-downs (years 2016 to 2030, more if the dates need it); there is no calendar. A title beside them names what is showing. While the site runs with `npm run dev`, News & Events also shows made-up posts from `src/data/preview-board.ts` (not committed; a build never shows them). Every link in the notices and journal sheets is shown and named, and any `https` link is now accepted in the journal (before, only Facebook and Google ones) (`src/lib/links.ts`, `src/lib/link-types.ts`). For Google Drive links the build asks Drive for the file type. Type check 0 errors, 60 of 60 tests, build 27 pages (the build included local preview pages); not yet tried with a real shared Drive file, on a real phone, or in Safari or Firefox. Not committed or published.
- **2026-12-15**: Added the open tasks for Samson (section 9).
- **2026-12-15**: Created. Checked the repository, its GitHub settings, the live site and the build, and recorded what was found in the known-issues table. No website code was changed.

## 1. What this is

The website of the Hamere Noah Kidane Mihret parish. Midvora is doing it for free, to Midvora's standard (Samson, 2026-12-15). The site was built by members of the church's Senbet, as its own credits page says. It is a static site: there is no server, no database and no sign-in. See [architecture.md](architecture.md#overview).

Status: live. Whether the parish office has confirmed the facts on it is open, see the [launch checklist](launch-checklist.md).

## 2. Where things are

| Item | Where |
| --- | --- |
| Live site | `https://afrocoder16.github.io/hamere-noah-kidane-mihret/` |
| Repository | `afrocoder16/hamere-noah-kidane-mihret` on GitHub. **Public.** One branch, `main` |
| Hosting | GitHub Pages, built by GitHub Actions |
| Laptop folder | `D:\midvora\clients\church\website\hamere-noah`. Pictures kept outside the repository: `D:\midvora\clients\church\pics` |
| Home lab folder | `/home/gabar/midvora/samples/hamere-noah-kidane-mihret/hamere-noah-kidane-mihret-website` |
| Business summary | None exists. Unconfirmed, needs verification: whether one is wanted for a free client |

The repository is public because GitHub Pages on a free personal account needs a public repository. It sits on a personal account, so the site address contains that account name. Moving the repository changes the address.

## 3. How it is built

Stack and versions: [`package.json`](../package.json). Node.js `>=22.23.4` is required. Astro is pinned to 7.5.4, see [development.md](development.md#dependencies). Code layout and data flow: [architecture.md](architecture.md).

Outside services: [architecture.md](architecture.md#outside-services).

## 4. Settings

There are no secrets. Two settings hold public Google links, read while the site is built.

| Name | Meaning | Where it is set |
| --- | --- | --- |
| `PARISH_JOURNAL_SHEET_CSV_URL` | Published CSV address of the journal sheet | GitHub Actions variable. Local copy in `.env` |
| `PARISH_CALENDAR_ICS_URL` | Public iCal address of the parish calendar | GitHub Actions variable. Local copy in `.env` |

`.env` is ignored by git and has never been committed (checked 2026-12-15). The names and comments are in `.env.example`. How to set them: [deployment.md](deployment.md#repository-settings).

## 5. Deployment

Pushing to `main` publishes the site. It also rebuilds every hour, to pick up journal and calendar edits. A failed build leaves the published site as it was. Details, rollback and failure messages: [deployment.md](deployment.md).

## 6. Testing

Run `npm run check`, `npm test` and `npm run build`. The workflow runs the same three before publishing.

2026-12-15, Node.js 22.22.3: 0 errors and 0 warnings from the type check, 42 of 42 tests passed (four files in [`tests/`](../tests)), and the build produced 22 pages.

The tests cover the church calendar arithmetic, the services and events calendar, the journal sheet reader, and that every image the source names exists.

## 7. Security notes

Checked 2026-12-15:

- No key, token or password is in the repository (pattern search of every tracked file).
- The two Google links are "publish to web" style, not secret-style. They are printed in clear text in the build logs of this public repository, so treat them as public.
- The live home page source contains neither link. Other pages were not checked.
- Dependabot alerts are switched off for the repository (GitHub reported this; the alert list could not be read).
- The unfinished admin dashboard is not in the website. Its code is in `archive/code/admin/`, which is public but not published.

## 8. Known issues

| ID | Severity | Issue | Status |
| --- | --- | --- | --- |
| K1 | Moderate | **Photo credits.** Seven photographs on the live pages are recorded in [`archive/images/credits-at-removal.json`](../archive/images/credits-at-removal.json) as CC BY or CC BY-SA, which ask for the author to be credited. The credit lines were removed on 2026-12-11 ([changelog](changelog.md)). The site shows them in `public/images/heritage/` on the About, Departments, Faith, Give, Home, Membership and Visit pages. Unconfirmed, needs verification: the licence terms against the records | Open. Needs Samson's decision |
| K2 | Low | **Art and originals in a public repository.** `archive/` holds about 50 MB, including third-party sacred art and full-size originals. It is not published on the site, but anyone can download it from the repository. Where the art came from and what its licences allow are unconfirmed, needs verification. The [launch checklist](launch-checklist.md#before-publishing) already asks for a backup outside the repository | Open |
| K3 | Low | **Astro advisory.** `npm audit` reports 4 moderate warnings, all through Astro. They are still reported on the newest Astro (7.5.1), and npm's only suggested fix is a downgrade to Astro 5, so there is nothing to apply. A search of `src/` found no dynamic tag names; `set:html` is used only for JSON the site builds itself. Unconfirmed, needs verification: the advisory text itself was not read in full | Open, watching |
| K4 | Low | Dependabot alerts are off | Open |
| K5 | Content | Facts the parish office has not confirmed: service times, email address, membership details and more | Open, listed in the [launch checklist](launch-checklist.md) |
| K6 | Content | Five pictures were enhanced with AI and no page says so ([assets.md](assets.md#ai-enhanced-images)) | Open. Decision for Samson and the parish |
| K7 | Info | `.claude/` and `.vscode/settings.json` sit untracked in the laptop folder. Do not commit them | Open |
| K8 | Content | The notices sheet holds placeholder rows (titles such as "Notice 3", Lorem ipsum text), seen 2026-12-18 and again 2026-12-25 (a notice and a journal post titled "Lorem Ipsum" still come through the sheets). The Home page and News & Events would show them once published | Open. Delete before publishing |
| K9 | Info | The design-preview pages are now in `archive/code/previews/`, so the build no longer publishes them. Since 29 December 2026 no page reads the sample files (`preview-board.ts`, `preview-notices.ts`); any copies on the laptop stay out of Git. The laptop's `temp/` folder is ignored too | Closed 25 December 2026 |
| K10 | Low | **Speed is measured on one laptop only.** Chrome with slow 4G and a 4 times slower processor gives first content at about 2.5 to 3.8 s and a page weight of 0.5 to 0.9 MB (Services 1.5 MB). Real phones differ | Open. Run PageSpeed Insights on the live address after publishing |
| K11 | Low | `robots.txt` and `sitemap.xml` are published under the project path (`/hamere-noah-kidane-mihret/`). Search engines read them only at the top of a domain, so on the GitHub address they are ignored until the site moves to its own domain | Open. After a domain move, set `site` and `base` in `astro.config.mjs` and submit the sitemap in Google Search Console |
| K12 | Low | The Amharic dictionary is sent to every page as one script (about 206 KB, 69 KB compressed) because the site opens in Amharic. It could be cut to the words each page uses | Open. Only worth doing if PageSpeed Insights complains |
| K13 | Content | The Notices and Journal sheets, and the Drive photos and PDFs their rows link to, are in a personal Google account while the site is tested. The addresses change when they move to the church’s account | Open. Steps are in the launch checklist and in both sheet guides |

## 9. Open tasks for Samson

Do these the next time you work on the church site. None is urgent.

1. **Update Node.js on the home lab** to 22.23.4 or newer if it builds this site. Its version is unconfirmed, needs verification. Astro itself was updated on 2026-12-29 (known issue K3; `npm audit` was not rerun).
2. **Decide about the photo credits** (K1). Either restore them or leave them off. The records are in `archive/images/credits-at-removal.json`.
3. **Back up the originals** in `archive/` outside the repository, then decide what to delete (K2, and the [launch checklist](launch-checklist.md#before-publishing)).
4. **Switch on Dependabot alerts** in the repository's GitHub settings (K4). It needs your login.
5. **Confirm the facts** in the [launch checklist](launch-checklist.md) with the parish office (K5).
6. **Move the Google Sheets to the church’s Google account** (K13), following the steps in the [notices guide](parish-notices-google-sheets.md#moving-to-the-churchs-google-account) and the [journal guide](parish-journal-google-sheets.md#moving-to-the-churchs-google-account).
7. **The top picture of Home** (asked for on 2026-12-29, left for later). Show the whole picture on one screen: down to the foot of the curtain, with both angels and no floor. For computers there is a `hero-iconostasis-4K.webp` (3840 × 2160) in the Downloads folder on the laptop; keep that file. On phones, show the whole current picture with the church name below it. The current picture also has a visible seam just above the angels’ names, where its top and bottom halves do not line up.
8. **Record where the sistrum and drum pictures came from** and whether the church may use them ([asset guide](assets.md)).
9. **Finish the Home journal** after members’ feedback: try it on a real phone and in Safari; decide whether the two ornaments should be bigger on phones; on tablets the third card sits alone on a second row and could be centred.
10. **Finish the parish story** after members’ feedback. Ask the priest for the month and year Kesis Getu was ordained (still blank), and see the other questions at the end of [parish-history.md](parish-history.md). Have him check the chapter headings, the picture captions and the short summary on Home. Try the story on a real phone. Once members have seen the two other designs, remove the sample pages from the laptop.

## 10. Resolved

None recorded yet.
