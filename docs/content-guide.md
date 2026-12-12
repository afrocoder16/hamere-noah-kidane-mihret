# Content guide

For the parish office and volunteers: how to change what the website says and shows.

## Where content lives

| Content | Where you change it | How soon it appears |
| --- | --- | --- |
| News, announcements, celebrations | The parish Google Sheet. See the [journal guide](parish-journal-google-sheets.md). | At the next rebuild. |
| Services and events on the home page | The parish Google Calendar. See the [calendar guide](parish-calendar.md). | At the next rebuild. |
| Everything else | Files in the website's GitHub repository, as described below. | A few minutes after you save. |

## Editing a file on GitHub

You need a GitHub account with permission to edit the repository.

1. Open the repository on GitHub and browse to the file.
2. Choose the pencil icon (**Edit this file**).
3. Change only the text between quotation marks. Keep the quotes, commas, and brackets as they are.
4. Choose **Commit changes**, describe the change in a few words, and save to `main`.
5. Open the **Actions** tab. A green tick means the change is published. A red cross means something is wrong, usually a missing quote or comma. The website keeps showing the previous version until the error is fixed.

If your text contains an apostrophe, use the curly one (`’`) so that it does not end the quoted text.

## Parish details

File: [`src/data/parish.ts`](../src/data/parish.ts)

| To change | Edit | Note |
| --- | --- | --- |
| Telephone | `phone` and `phoneHref` | Change both. `phoneHref` is the number dialled, written `tel:+1` followed by ten digits. |
| Email | `email` | Currently awaiting confirmation. |
| Street address | `address` | Also update the `maps` link. |
| Name beside the emblem in the header | `brandName` | The line under it is written in [`src/components/layout/Nav.astro`](../src/components/layout/Nav.astro). |
| Service times | `SERVICES` | Write times like `6:30 PM`. The Ethiopian time is calculated for you. |
| Sacraments | `SACRAMENTS` | Shown on Our Faith. |
| Usual Sunday times | `SUNDAY_USUAL_TIMES` | Shown on Home only until the [Google Calendar](parish-calendar.md) is connected. |
| Explanation of each part of Sunday | `SUNDAY_PARTS` | Shown on Home under a matching calendar title. |
| Meaning of the parish name | `NAME_MEANING` | Shown on Home. |
| Department names | `DEPARTMENTS` | Used by the menu and the Church Departments page. |
| Monthly membership fee | `MEMBERSHIP_MONTHLY_FEE` | Shown on Give and Membership. Three Amharic sentences in `src/i18n/am-overrides.ts` also contain the amount; search for `$50`. |

Lines marked `TODO` still need confirmation from the parish office.

**When service times change:**

- Keep the Sunday Liturgy's `title` beginning with the word `Kidase`. The Home and Visit pages look for it, and the build fails without it.
- Two sentences mention the times in their own words and must be edited separately: the answer to “What time should I come?” in [`src/pages/services.astro`](../src/pages/services.astro), and “Arriving at 8:00 rather than 6:00” in [`src/pages/visit.astro`](../src/pages/visit.astro).

## Online giving

The Give page is a preview. It takes no card payments.

`GIVING_HANDLES` in [`src/data/parish.ts`](../src/data/parish.ts) holds the Zelle, Cash App, and Venmo details. While a handle is empty, the page shows “To be confirmed”.

> **Do not fill these in yet.** The square code beside each handle is a decoration that cannot be scanned, but the instructions that appear with a handle say “or scan the code”. A developer needs to fix that first. It is on the [launch checklist](launch-checklist.md).

Only enter details that the parish council has confirmed. A wrong handle sends gifts to a stranger.

## Membership form

The application is in the membership section of the Give page. It is a **preview**: it sends and saves nothing, and tells the visitor to telephone.

To connect it, make a Google Form in the parish's own Google account with one question for each line below, then give its link to a developer. Member details are personal, so limit who can open the responses.

| Question | Name in the code | Required |
| --- | --- | --- |
| Full name | `fullName` | Yes |
| Christian (baptismal) name | `christianName` | |
| Telephone | `phone` | Yes |
| Email | `email` | |
| Home address | `address` | |
| Marital status | `maritalStatus` | |
| Spouse's full name | `spouseName` | |
| Spouse's Christian name | `spouseChristianName` | |
| Children, with ages | `children` | |
| Father confessor's name | `confessor` | |
| Needs help finding a father confessor | `needsConfessor` | |
| Where they would like to serve (several answers) | `serve` | |
| Agrees to the monthly membership | `agree` | Yes |

The benefits listed above the form are in [`src/components/give/MembershipSection.astro`](../src/components/give/MembershipSection.astro), list `BENEFITS`.

## Clergy

File: [`src/data/parish.ts`](../src/data/parish.ts), list `CLERGY`. It is shown on About, and the Sebkete Wengel page shows the person whose `role` is `Director of Evangelism`. Keep that wording, or the build fails.

Each entry has the name and role in English (`name`, `role`) and Amharic (`nameAm`, `roleAm`), a photograph (`image`), and a short description of the photograph for screen readers (`alt`).

## Church departments

The **Departments** menu and the Church Departments page (`/departments`) introduce four departments.

| Department | Page file in `src/pages/departments/` |
| --- | --- |
| Sebeka Gubae (ሰበካ ጉባኤ), the parish council | `sebeka-gubae.astro` |
| Sebkete Wengel (ስብከተ ወንጌል), preaching of the Gospel | `sebkete-wengel.astro` |
| Senbet Timhirt Bet (ሰንበት ትምህርት ቤት), Sunday school, with the Mezemeran | `senbet-timhirt-bet.astro` |
| Hisanat Kifel (ሕፃናት ክፍል), the children’s department | `hisanat-kifel.astro` |

The descriptions follow the Church's parish council regulation, the [Qale Awadi](https://eotceth.org/reference/kale-awadi-en.pdf). Ask each department head to read their page and correct it to match how the parish works.

- **To rename a department,** edit `DEPARTMENTS` in `src/data/parish.ts`, then the same name in its page file and in [`src/i18n/am-overrides.ts`](../src/i18n/am-overrides.ts).
- **To add one** (a developer's task), add it to `DEPARTMENTS`, create its page, add its introduction to `FEATURES` in [`src/pages/departments.astro`](../src/pages/departments.astro) in the same position, and update the sentences there that say there are four.

## Photographs

Parish photographs are in [`public/images/parish/`](../public/images/parish/), sorted into `church`, `clergy`, `community`, `ministries`, and `decorative`.

- **To replace a photograph:** upload the new file with exactly the same name. Nothing else needs to change.
- **To add a photograph:** upload it with a short lowercase name such as `timket-2027.jpg`, then add its address (`/images/parish/community/timket-2027.jpg`) where it should appear. The automatic checks stop publication if the name does not match a file.
- Aim for at least 1600 pixels on the longer side, and keep each file under about 500 KB.
- Share photographs of people only with their permission, and take particular care with children.

See the [asset guide](assets.md) for more.

## Parish council documents

Upload approved PDF files to [`public/documents/`](../public/documents/). The Sebeka Gubae page lists them automatically after the next build.

The file name becomes the title, with hyphens and underscores shown as spaces: `Annual-report-2026.pdf` appears as “Annual report 2026”. Everything in this folder is public. Upload only documents cleared for anyone to read.

## Other page text

| Page or section | File | List to edit |
| --- | --- | --- |
| About: Church history | `src/pages/about.astro` | `TIMELINE` |
| Our Faith: Creed and five mysteries, with their pictures | `src/components/faith/FiveMysteries.astro` | `CREED` (shown in its own panel), `MYSTERIES` (the five slides) |
| Services: each service and its description | `src/pages/services.astro` | `GROUPS` |
| Services: first-visit questions | `src/pages/services.astro` | `EXPECT` |
| Membership benefits and form | `src/components/give/MembershipSection.astro` | `BENEFITS`, `SERVE` |
| Church Departments: the four introductions | `src/pages/departments.astro` | `FEATURES` |
| Sebeka Gubae | `src/pages/departments/sebeka-gubae.astro` | `COUNCIL_WORK` |
| Sebkete Wengel | `src/pages/departments/sebkete-wengel.astro` | `WORK` |
| Senbet Timhirt Bet and Mezemeran | `src/pages/departments/senbet-timhirt-bet.astro` | `LEARNING`, `PHOTOS`, `MEZEMERAN_PHOTOS` |
| Hisanat Kifel | `src/pages/departments/hisanat-kifel.astro` | `LEARNING`, `PHOTOS` |
| Membership | `src/pages/membership.astro` | `STEPS`, `RECORDS` |
| Visit: contact cards | `src/pages/visit.astro` | `CONTACTS` |
| Top menu | `src/components/layout/Nav.astro` | `LINKS` |
| Bottom of every page | `src/components/layout/Footer.astro` | `COLS` |

Headings and paragraphs that are not in a list are written directly in the page file under `src/pages/`.

## Amharic

The Amharic button works by looking up the exact English sentence. If you change an English sentence, its Amharic version stops appearing until the translation is updated too. See [Translations](translations.md).

## Website credits

File: [`src/data/credits.ts`](../src/data/credits.ts)

| To change | Edit | Note |
| --- | --- | --- |
| Who built the site | `BUILDERS` | One line per person. Write the name as it should appear. |
| A person's link | `links` on that person's line | Give each link a `label` (for example `LinkedIn` or `Portfolio`) and its web address. A person with a link becomes a clickable card; a person without one shows as a name. More than one link is allowed. |
| Software and fonts | `LICENCE_GROUPS` | Add a line when the site starts using another library or font. |

The page is [`src/pages/credits.astro`](../src/pages/credits.astro) and the footer links to it from every page. The images are not credited on the site.

## Feasts and fasts

These are calculated, not typed in. See the [church calendar guide](calendar.md).
