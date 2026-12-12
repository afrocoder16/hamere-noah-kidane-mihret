# Changelog

Notable changes to the website, newest first, described as a visitor or editor would notice them. The complete record is the Git history.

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
