# Launch checklist

Open items before the website is announced as the parish's official site. Status as of 5 December 2026. Tick each one as it is settled.

## Facts to confirm

| ✔ | Item | Who | Where to change it |
| --- | --- | --- | --- |
| ☐ | All service times | Parish office | `SERVICES` in `src/data/parish.ts`, plus the two sentences listed in the [content guide](content-guide.md#parish-details) |
| ☐ | Email address `office@hamerenoah.org`, and that the parish controls that domain | Parish office | `src/data/parish.ts` |
| ☐ | Birth of St John on Sene 30, Medhane Alem on Megabit 27, Gahad on Tir 10 | Clergy | [Church calendar](calendar.md#to-be-confirmed-by-the-clergy) |
| ☐ | What each church department does here. The descriptions follow the Church's parish council regulation, the [Qale Awadi](https://eotceth.org/reference/kale-awadi-en.pdf), not the parish's own account | Department heads | `src/pages/departments/` |
| ☐ | The Sebkete Wengel page introduces the Director of Evangelism named on the About page. Confirm that this person leads the department | Parish council | `CLERGY` in `src/data/parish.ts` |
| ☐ | Hisanat Kifel: ages and activities. The regulation names no separate children's department and places children from age 4 under Sunday school | Department head | `src/pages/departments/hisanat-kifel.astro` |
| ☐ | The parish name's spelling: the header says “Noh Kidanemeheret”, the rest of the site “Noah Kidane Mihret” | Parish council | `PARISH` in `src/data/parish.ts`, and page text |

Once the times and email are confirmed, remove the two notes on the Visit page that say they are awaiting confirmation (`src/pages/visit.astro`).

## Decisions

| ✔ | Question | Options |
| --- | --- | --- |
| ☐ | Online giving | Keep the preview, remove the page, or connect a payment processor. |
| ☐ | The two forms on Services and the Membership form, which send nothing | Connect a form service, or replace them with the office telephone and email. |
| ☐ | A domain name | Stay on the GitHub address, or [move to a domain](deployment.md#moving-to-a-domain-name). |

## Fixes needed

| ✔ | Issue | Detail |
| --- | --- | --- |
| ☐ | Giving instructions mention a code that cannot be scanned | The square code on the Give page is a decoration. When a handle is entered, its steps say “or scan the code”. Fix this before entering any handle (`src/pages/give.astro`). |
| ☐ | Eight ministry photographs are very small | `mahlet-1` to `-4` and `sunday-school-1` to `-4` are 206 × 206 pixels and look blurred. The originals are needed. |
| ☐ | The Credits page mentions artwork the site does not show | It refers to a drawn “plan of the three chambers” / “church plan”. |
| ☐ | Two cherub pictures have no recorded source | `decorative/cherub.webp` and `decorative/cherub-frieze.webp` on the home page. Record where they came from, or replace them. The Credits page describes the site's ornament as drawn for it. |
| ☐ | One news post shows the default photograph | The 17 September row in the sheet has only a file name in `Image URL`. Paste a Drive link. |
| ☐ | Amharic review | Known: the Visit introduction writes 6:00 AM in a way that reads as noon; “Sioux Falls” is partly translated in places; much of the pastoral care section on Services stays in English; the new department paragraphs have no translation yet; some newer sentences have none either. See [Translations](translations.md). |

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
| ☐ | Share the address in a private message and check the preview picture and title. |
| ☐ | A week later, confirm in the **Actions** tab that scheduled rebuilds are still running. |

## Maintenance

| ✔ | Item |
| --- | --- |
| ☐ | Upgrade Node.js to 22.23.4 or newer, then [update Astro](development.md#dependencies). |
