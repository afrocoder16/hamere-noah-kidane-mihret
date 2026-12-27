# Launch checklist

Open items before the website is announced as the parish's official site. Status as of 11 December 2026. Tick each one as it is settled.

## Facts to confirm

| ✔ | Item | Who | Where to change it |
| --- | --- | --- | --- |
| ☐ | All service times. The Visit page no longer says they are unconfirmed. The Home page’s usual times end the Kidase at 9:30; the Visit page says 10:30 | Parish office | `SERVICES` and `SUNDAY_USUAL_TIMES` in `src/data/parish.ts`, plus the two sentences listed in the [content guide](content-guide.md#parish-details) |
| ☐ | Email address `office@hamerenoah.org`, and that the parish controls that domain. The Visit page no longer says it is unconfirmed | Parish office | `src/data/parish.ts` |
| ☐ | Membership: the five benefits listed, and whether $50 a month is per person or per household | Parish council | `BENEFITS` in `src/components/give/MembershipSection.astro` |
| ☐ | The description of each service, especially who may take deacon training and when memorials are held | Clergy | `GROUPS` in `src/pages/services.astro` |
| ☐ | Table and chairs rental: price, rules, and how they are collected or delivered | Parish office | `src/pages/services.astro` |
| ☐ | Birth of St John on Sene 30, Medhane Alem on Megabit 27, Gahad on Tir 10 | Clergy | [Church calendar](calendar.md#to-be-confirmed-by-the-clergy) |
| ☐ | What each church department does here. The descriptions follow the Church's parish council regulation, the [Qale Awadi](https://eotceth.org/reference/kale-awadi-en.pdf), not the parish's own account | Department heads | `src/pages/departments/` |
| ☐ | The Sebkete Wengel page introduces the Director of Evangelism named on the About page. Confirm that this person leads the department | Parish council | `CLERGY` in `src/data/parish.ts` |
| ☐ | Hisanat Kifel: ages and activities. The regulation names no separate children's department and places children from age 4 under Sunday school | Department head | `src/pages/departments/hisanat-kifel.astro` |
| ☐ | The parish name's spelling: the header says “Noh Kidanemeheret”, the rest of the site “Noah Kidane Mihret” | Parish council | `PARISH` in `src/data/parish.ts`, and page text |

The notes that said the Visit page's times and email were awaiting confirmation, and the “Design sample” notice in the footer, were removed on 11 December 2026 for the presentation to the parish office. The times and email therefore now appear as settled, so confirm them before the site is announced.

## Decisions

| ✔ | Question | Options |
| --- | --- | --- |
| ☐ | Online giving | The Give page keeps its preview giving form for now. When the Zeffy key arrives, connect it, replace the sample figures and sample codes with real ones, and confirm the Zelle, Cash App and Venmo handles. |
| ☐ | The services and events on the home page | [Connect the parish’s Google Calendar](parish-calendar.md#connect-the-calendar-once). |
| ☐ | The service request form | It is a preview that sends nothing and says so. Connect it to a Google Form when the parish has made one. |
| ☐ | The family card and Sunday school forms | In each Google Form keep **View results summary** off; decide whether the family card should ask for a telephone number (it asks for none); check the English under each question. See the [content guide](content-guide.md#registration-forms). |
| ☐ | A domain name | Stay on the GitHub address, or [move to a domain](deployment.md#moving-to-a-domain-name). |

## Fixes needed

| ✔ | Issue | Detail |
| --- | --- | --- |
| ☐ | Giving instructions mention a code that cannot be scanned | The square code on the Give page is a decoration. When a handle is entered, its steps say “or scan the code”. Fix this before entering any handle (`src/pages/give.astro`). |
| ☐ | Eight ministry photographs are very small | `mahlet-1` to `-4` and `sunday-school-1` to `-4` are 206 × 206 pixels and look blurred. The originals are needed. |
| ☐ | Test rows in the Google Sheets | The notices and journal sheets still hold rows titled "Lorem Ipsum" (seen 25 December 2026) and possibly other tests such as "Happy Meskel". They appear on Home and News & Events as soon as the site is built. Delete the test rows, or the public sees them. |
| ☐ | Move the Notices and Journal sheets to the church’s Google account | While the site is tested, both sheets (and any Drive photos or PDFs their rows link to) belong to a personal Google account. Before launch the church should own them. Steps: [notices](parish-notices-google-sheets.md#moving-to-the-churchs-google-account) and [journal](parish-journal-google-sheets.md#moving-to-the-churchs-google-account). Also check who owns the Google Calendar and the Google Forms the site uses, and move those too if they are personal. |
| ☐ | Amharic review, added 25 December 2026 | Written by Claude and not yet read by a speaker: the four department pages (Hisanat Kifel, Sebeka Gubae, Sebkete Wengel, Senbet Timhirt Bet), the Faith introduction and picture captions, the notes under the Give preview, the 404 page, "Show less". The parish writes Sioux Falls in Amharic as ሱ ፎልስ (confirmed 26 December 2026) and the site uses it everywhere. The entries are the last block in `src/i18n/am-overrides.ts` and the end of `src/i18n/am-give.ts`. |
| ☐ | One news post shows the default photograph | The 17 September row in the sheet has only a file name in `Image URL`. Paste a Drive link. |
| ☐ | The gold cross on the About page | Supplied by Samson with the background removed. Confirm where the artwork came from and that the parish may use it (see [assets](assets.md#special-files)). |
| ☐ | Amharic review | Known: the Visit introduction writes 6:00 AM in a way that reads as noon; “Sioux Falls” is partly translated in places; the Amharic written for Services and membership needs a reader’s check, and so does what was added when the site began opening in Amharic (25 December 2026: the Home notice heading, its “More notices” link and its days-left stamp (“ቀሪ 2 ቀናት”, “የመጨረሻ ቀን”), the Today strip countdown “ከ13 ቀን በኋላ”, the four department introductions, and the Home journal heading); a few lines that come from the Google Calendar and the journal sheet are shown as written there. Because the site now opens in Amharic, this review matters more than before. See [Translations](translations.md). |

## Before publishing

| ✔ | Item |
| --- | --- |
| ☐ | Permission to publish every photograph of parishioners, especially of children. |
| ☐ | Back up `archive/images/originals/` outside the repository, then delete what is no longer wanted from the [archive](../archive/README.md). |
| ☐ | `npm run check`, `npm test`, and `npm run build` pass. |

## After publishing

| ✔ | Item |
| --- | --- |
| ☐ | Open each page on a phone and a computer. |
| ☐ | Run [PageSpeed Insights](https://pagespeed.web.dev/) on the Home, Faith and Services addresses, on mobile. The speed work so far was measured on one laptop only. |
| ☐ | On an iPhone, tap Share then Add to Home Screen: the cross icon and the parish name should show. |
| ☐ | If the site moves to its own domain: set `site` and `base` in `astro.config.mjs`, then submit `sitemap.xml` in Google Search Console. |
| ☐ | Share the address in a private message and check the preview picture and title. |
| ☐ | A week later, confirm in the **Actions** tab that scheduled rebuilds are still running. |

## Maintenance

| ✔ | Item |
| --- | --- |
| ☐ | Upgrade Node.js to 22.23.4 or newer, then [update Astro](development.md#dependencies). |
