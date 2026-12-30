# Changelog

Notable changes to the website, newest first, described as a visitor or editor would notice them. The complete record is the Git history.

## 29 December 2026

- **Parish Journal on Home:** a bolder cream design with one language at a time and a short opening of each post: pictures in arched frames, and a large day number on each card. The heading is now የደብራችን ሕይወት (Our Parish Life) with Psalm 133:1, and a sistrum and a drum sit in two corners. Choosing a card opens the whole story on News & Events.
- **Decorative bands:** the braided and patterned line bands were removed from every page.
- **News & Events:** the dark blue banner is now cream, and journal posts show only the chosen language, on the cards and in the opened story.
- **Faith calendar:** now a ruled table with a green frame, like a church wall calendar: Ge'ez numbers with the plain number under them, the Western date in red, and weekdays in both languages. The members asked for the Ge'ez numbers back here. Each day also names its monthly remembrance in the side panel.
- **Notices:** each notice shows once. The site now reads the single **Data** tab of the Notices workbook, which holds every month.
- **No sample content:** a copy of the site running on a computer no longer adds made-up notices, posts or events. Everything comes from the sheets and the calendar.
- **Astro 7.5.4:** building the site now needs Node.js 22.23.4 or newer.

## 26 December 2026

- **Kept as previews:** the giving form on **Give** and the request form on **Services** stay on the site as placeholders. Give will take real gifts once the Zeffy key is connected, and the request form will send to a Google Form. Until then both say they are previews and send nothing.
- **Docs:** a new guide, [Notices or journal](notices-or-journal.md), explains which Google Sheet to use for what. The notices and journal guides now say how to move the sheets from a personal Google account to the church’s.
- **Home hero:** the carpet at the bottom of the picture is cut off on every screen size, so the picture now ends at the foot of the curtain (the picture is 2880 x 3236, was 2880 x 3647). The four sizes were rebuilt from the original and are a little lighter. The size numbers at the top of the style block in `HomeHero.astro` were updated to match.
- **Home:** the notice banner is on again (it can be hidden with `SHOW_NOTICE_BANNER` in `src/pages/index.astro`). The line under "Two names. One calling.", the "What is on, and when" heading and its paragraph, and the paragraph under the invitation were replaced or removed as asked. The invitation heading is now ኑ ኀቤየ ኵልክሙ ስሩሓን. The knot-pattern stripe under the row of angels, above "Services & events", was removed.
- **Faith:** the sacraments section follows the Mahibere Kidusan research: the heading is ሰባቱ ምሥጢራተ ቤተ ክርስቲያን, and each sacrament has its own name, description and Bible readings (plain digits), in both languages.
- **Footer:** the coloured band and the diamond-pattern stripe at the top were removed, and so was the short description of the parish under the name. In Amharic each column heading now shows once (ደብሩ, አምልኮ, ተሳተፉ) instead of twice; English is unchanged.
- **Services:** የአብነት ትምህርት (Abinet education) comes first in the teaching list.
- **About:** ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሣህሉ, and መጋቤ ሥርዓት ቀሲስ ሃይለማርያም መልአከ. The history timeline has the parish's own Amharic wording, with longer dates and a wider date column in Amharic. "Sioux Falls" is ሱ ፎልስ everywhere in Amharic, including the address lines.
- **About, new text and a gold cross:** the header now shows a gold Ethiopian cross above the parish name, with the verse "My house shall be called a house of prayer" (Matthew 21:13) and a new line under it. The Tewahedo section has the two new paragraphs and "Discover our faith". The clergy section has the new heading and two columns, with the verse "Feed the flock of God which is among you" (1 Peter 5:2) above the photographs, which replaces the same verse that used to close the section. All of it follows the text the parish supplied, in both languages.
- **Amharic:** the list of known problems for the page-by-page review is in [Amharic fixes to do](amharic-fixes.md).

## 25 December 2026

- **Speed:** the typefaces are now served from the site itself (15 small files in `src/assets/fonts/`, only the Latin and Ethiopic parts) instead of Google, so a visitor's phone makes no request to another company. 29 large pictures were re-compressed with no visible change (9.7 MB to 4.6 MB in `public/images/`; the untouched originals are in `archive/images/originals/`), and phones now fetch the smaller Home hero picture. On a phone (slow 4G) a page now sends about 0.9 MB on Home (was 1.4), 0.8 MB on Faith and About (were 1.2 and 1.3), 0.56 MB on Give (was 0.8) and 1.5 MB on Services (was 2.0). The built site went from 17 MB to 9 MB.
- **Clean-up:** the five design-preview pages (`/faith-preview`, `/hero-preview`, `/name-preview`, `/news-board-preview`, `/news-events-preview`), their components and sample data, the unused `ChurchNotices` component, one unused heritage picture (`icon-2.jpg`) and four unused church pictures were moved to [`archive/`](../archive/README.md). The site is **23 pages** (was 28). The two dev-only sample files in `src/data/` are now ignored by Git.
- **Favicon and home-screen icon:** the cross now shows in every browser tab (an `.ico` and a PNG were missing, so Safari and iPhone showed nothing), and "Add to Home Screen" on a phone uses the cross and the parish name (`manifest.webmanifest`).
- **Search engines:** the site now publishes `robots.txt` and `sitemap.xml` (14 pages; it lists itself from the page files, and skips the 404 page and the pages that only forward an old address). Forwarding pages are marked `noindex` with a canonical address, so search engines do not list them. `/calendar` now uses the same forwarding page as the others.
- **Amharic:** the four department pages, the Faith introduction and picture captions, the notes under the Give preview, the 404 page and a few labels ("Show less", "Journal edition") are now in Amharic, written for review (see the [launch checklist](launch-checklist.md)). "Sioux Falls" is now written ሱ ፎልስ everywhere; it was a half-English "Sioux ፏፏቴ" in some places.
- **Checked before launch:** every internal link, anchor and picture on all 23 pages; no page scrolls sideways at 320, 390, 768, 1024 and 1440 pixels wide, in English and Amharic; no console errors; every link that opens a new tab carries `rel="noopener"`; no em dash and no Ge'ez numeral anywhere in the built site; `npm run check`, 71 tests and the build also pass on a computer that lacks the git-ignored sample files, as on GitHub.
- **Two names. One calling.:** each name now carries the parish's own words, in English and in Amharic, with its meaning set between two gold rules ("The Ark of Noah", "The Covenant of Mercy"). The Bible verses (Genesis 7:1 and 1 Peter 3:20-21; Luke 1:48-50 and John 2:1-11) hang at the foot of each plaque on red-and-gold bookmark ribbons, with the verse numbers as plain digits. The text lives in `NAME_MEANING` in `src/data/parish.ts`; the plaque is `src/components/home/NamePlaque.astro`.
- **Language:** the site now opens in **Amharic**. A visitor who chooses English keeps English on their next visit (it is remembered in the browser). The page stays out of sight for a moment while the Amharic is put in, so English never flashes first.
- **Header:** the coloured stripe above the menu is gone, and the Amharic words under the English menu items are gone, so the English menu is one clean line like the Amharic one. The English header is now set to look like the Amharic one: the name is **Hamere Noh Kidanemeheret** (without "Sioux Falls"), everything is in one serif font (Noto Serif, next to Noto Serif Ethiopic), and the line under the name, the menu and the buttons are in ordinary lower case with no wide letter-spacing. On laptop widths the buttons and name are a little smaller, which leaves the items more room. **Become a member** now goes to the membership section on the Give page.
- **Membership page:** moved to [`archive/code/pages/membership.astro`](../archive/code/pages/membership.astro). The old address `/membership` forwards to `/give#membership`, and the footer and Home links go there too.
- **Today strip (under the hero):** the Ge'ez number box and the weekday are gone. The whole strip is a link to the Faith calendar and glows a little when you point at it. The second line of the date is "Tahsas 16, 2019 E.C." in English and "2019 ዓ.ም." in Amharic.
- **Numbers:** no Ge'ez numerals anywhere on the site. The calendar, the Today strip, the step numbers on Give, the numbers on the two names, the mysteries, the forms and the Bible references all use ordinary numbers. The months and weekdays keep their Ge'ez names.
- **Home notice:** Home shows **one** notice at a time, the newest from the Priesthood or Melake Berhan, for three days from its date. It is a small white sheet of paper taped to the red board and it is only what the priest wants to say: **no title**, the whole message running on as one piece (a blank line in the sheet leaves no gap), and every attached file. A line above it says who wrote it and the date, and a red rubber stamp says how many days are left (**3 days left**, **2 days left**, **Last day**; in Amharic **ቀሪ 3 ቀናት**, **ቀሪ 2 ቀናት**, **የመጨረሻ ቀን**) beside three candle flames that go out one by one. A notice with no message text shows its title instead. The top of the notice (who, the date and the days left) now peeks in under the picture on the first screen. The red board is half see-through (50%) over the lower part of the church wall (the two angel icons from the hero picture), dimmed a little so the small writing stays easy to read. A **More notices** link goes to the rest. When the last day ends the notice takes itself down, even on a page left open. The guide is [parish-notices-google-sheets.md](parish-notices-google-sheets.md).
- **News & Events:** opens on the **current month** (for example December 2026). Under the tabs the page is three labelled sections in this order: **Notices** (white notes with the whole text), **Journal** (picture, a few lines, **Read more**) and **Events** (small cards, one a day, past days dimmed, today outlined in gold). The tabs follow the same order (All, Notices, Journal, Events). Each heading now names the time on the same line, so the month and the kind sit side by side: **December 2026 Notices**, **December 2026 Journal**, **December 2026 Events** (in Amharic, for example ዲሴምበር 2026 ማስታወቂያዎች). With no date chosen, Notices and Journal have no time word and Events read **Upcoming Events**. The old line that repeated the month above the headings, and the large "All News" title, are gone; the **This month** and **All dates** buttons sit beside the Year and Month drop-downs. A link to a kind (`/news-events#church-news`, `#parish-journal`, `#events`) or to one notice looks at all dates. Each tab has a count for the chosen month.

## 24 December 2026

- **Home hero:** a new picture, the sanctuary wall with the closed curtain, shown full screen. The parish emblem and names are set on the cream curtain in dark red and ink, and the writing is sized from the picture, so it stays on the curtain on a phone, a laptop and a very wide monitor. The Holy Trinity stays in view under the menu. The new picture is 2880 pixels wide, in four sizes, so it stays sharp on large screens. The details are in the [asset guide](assets.md).
- **Header:** the menu items are further apart on wider screens (the same as before at 1280px, where there is no room), and a gold line slides out from the middle under the item you point at. The page you are on keeps its solid gold line.
- **Home notice:** the notice banner shows whenever a Priesthood or Melake Berhan notice is live (see the [notice guide](parish-notices-google-sheets.md)). While the site runs on a computer for editing (`npm run dev`) and no real notice is live, a made-up sample shows in its place so the design can be seen. It never appears on the live site.
- **Our Faith:** the Creed and the five mysteries book is now on warm vellum, bound in deep red cloth with a gold edge and stacked page edges. The earlier dark version is kept on the preview page `/faith-preview`, next to the new one; the book takes `variant="dark"` to draw it.

## 23 December 2026

- **Header:** the menu items sit closer together, and a **Become a member** button (to the Membership page) is next to Give, in the mobile menu too. The full menu now shows from 1280px wide; narrower screens use the menu button.
- **Home:** the picture sits higher so the heads of the Holy Trinity are no longer cut off, and the line “በስመ አብ ወወልድ ወመንፈስ ቅዱስ” under the name is removed.
- **Our Faith:** the Creed and the five mysteries are now one section, drawn as an open book. The Creed is the first page, and six ribbon bookmarks (or the arrows, the keyboard, or a swipe) turn to the mysteries. A link such as `/faith#baptism` opens the book at that page. Edit the text and pictures in [`FiveMysteries.astro`](../src/components/faith/FiveMysteries.astro).
- **Our Faith calendar:** on phones and narrow tablets the whole week now fits on screen, with coloured dots (green for a feast, red for a fast, a gold diamond for a parish event) and the details in the panel for the chosen day. A key explains the large and small dates. The chosen day and today are now announced to screen readers. An event with no separate end time shows only its start.
- **Services:** “Hall rental” is now “Table and chairs rental”, in the menu, the tiles, the request form and the page text.
- No em dash characters anywhere on the website, in English or Amharic.

## 11 December 2026

- **Home:** the church name is larger, and “በስመ አብ ወወልድ ወመንፈስ ቅዱስ” replaces the address and service time under it. The name in the header is larger too.
- **Website credits & licences:** the footer's “Crafted by” line and “Image credits & licences” link are replaced by one link to a redesigned page. It says the site was built by Senbet members with the help of the Sebeka Gubae, dated December 2026, names each builder with a link where there is one, and lists the free software and fonts it uses and their licences. Edit it in [`src/data/credits.ts`](../src/data/credits.ts).
- **Removed for the parish presentation:** the credits and licence line under every Sacred Art picture, the list of image credits, the “Design sample” notice in the footer, the “awaiting confirmation” notes on the Visit page, and the “photo coming soon” note on the Departments page. The records of the pictures that were credited are kept in [`archive/images/credits-at-removal.json`](../archive/images/README.md).
- Fixed the Visit page, which scrolled sideways on narrow phones.
- The footer links are easier to tap on phones: each link now has a tap area of at least 24px, and the footer looks the same.
- The credits page no longer has an “Images” note about photographs and AI-enhanced pictures. The list of enhanced pictures stays in the [asset guide](assets.md#ai-enhanced-images).
- **Sacred Art page archived** as not needed for now. `/sacred-art` and the old `/gallery` forward to the Sacred art section of Our Faith, and the footer and Our Faith links to the page were removed. How to bring it back is in the [archive notes](../archive/README.md#bringing-the-sacred-art-page-back).
- **Services & events:** the home page's “Sunday morning” section now shows the coming week, day by day, from the parish’s [Google Calendar](parish-calendar.md): Sunday, and also a Saturday event, a weekday service or a feast. A Saturday-night vigil stays with Sunday. Events that do not repeat weekly, up to 60 days ahead, are listed under “Coming up later”. Until the calendar is connected it shows the usual Sunday times.
- **Services & events arrows:** two small round arrows in the card's header move through the next weeks and back, and the header does not move while they do. The week is named (“The coming week”, “Next week”, then dates), and “Coming up later” drops what the arrows have already passed.
- **Our Faith calendar:** a gold diamond marks each day that has a service or event on the parish Google Calendar, and choosing the day lists them, with times, under the feasts and fasts. The Amharic for the new text is best-effort and needs the parish's review.
- **Our Faith:** the pictures are back. The Creed and the five mysteries each have their Ethiopian icon again, as lighter copies of the files in the archive (the Creed's Greek caption is cropped away). The Creed now has its own panel above the slider, and the slider holds the five mysteries only, all the same height, so the page no longer jumps when the slide changes.
- **Parish journal sheet simplified:** the sheet is now `Date`, both titles, both summaries, `Image URL`, `Facebook Post URL` and `Google Post URL`. There are no Publish or Pinned ticks any more: every row is shown, newest first, and a row is deleted to take a post down. **Read more** can point to a Facebook post or a Google Doc. `Publish` and `Pinned` still work if someone adds them. See the [journal guide](parish-journal-google-sheets.md).
- **Membership:** a new section on the Give page lists what members receive, states the $50 monthly membership, and has a three-step application beside a membership card. It is a preview until it is connected to Google Forms. The Membership page links to it.
- **Services:** reorganised into prayer and memorial, baptism and marriage, spiritual guidance, teaching and learning, and hall rental, with photographs and one request form. The volunteer form was removed; the membership application asks where a person would like to serve.
- **Amharic** for all of the new text.
- Fixed the desktop header, which was taller than intended because of the Departments menu.

## 5 December 2026

### Website

- **Menu:** About · Our Faith · Services · Departments · Visit · Give. Departments replaces Community.
- **Services** now holds the former Community page: pastoral care, the two enquiry forms, and the first-visit questions.
- **Church Departments** is a new section with a page each for the Sebeka Gubae, Sebkete Wengel, Senbet Timhirt Bet, and Hisanat Kifel.
- **The Mezemeran** are now a section of the Senbet Timhirt Bet page.
- **Header:** the parish emblem, with the name “Hamere Noh Kidanemeheret Sioux Falls”.
- **Old addresses** for Community, Sebeka Gubae, Sunday School, and Mezemeran forward to the new pages.
- **Admin:** the unfinished `/admin` dashboard and its sign-in page are no longer published.

### Project

- Source reorganised: components grouped by feature, parish facts in `src/data/`, journal code in `src/lib/journal/`.
- Parish photographs given descriptive names.
- Unused code, images, and documents moved to the [archive](../archive/README.md).
- Guides written for editors and developers.
- The unused Playwright dependency and the admin setting were removed.

### Still to confirm

The department descriptions follow the Church's parish council regulation, not the parish's own account. This and other open points are on the [launch checklist](launch-checklist.md).

## 4 December 2026

- Fixed the church calendar, the feast countdown, the parish journal, the giving preview, and links and images on GitHub Pages.
