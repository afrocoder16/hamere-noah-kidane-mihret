# Technical reference: Hamere Noah Kidane Mihret website

**Last updated:** 2026-12-15

This is the technical reference in Midvora's two-file format. It points to the guides already in this folder instead of repeating them. The guides are listed in [README.md](README.md).

> Maintenance rule: whenever any section changes, update **Last updated** and add a dated changelog entry at the top. Never delete older entries.

## Changelog

- **2026-12-15** — Added the open tasks for Samson (section 9).
- **2026-12-15** — Created. Checked the repository, its GitHub settings, the live site and the build, and recorded what was found in the known-issues table. No website code was changed.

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

Stack and versions: [`package.json`](../package.json). Node.js `>=22.22.0` is required. Astro is pinned to 7.4.1 on purpose, see [development.md](development.md#dependencies). Code layout and data flow: [architecture.md](architecture.md).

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
| K6 | Content | Four pictures were enhanced with AI and no page says so ([assets.md](assets.md#ai-enhanced-images)) | Open. Decision for Samson and the parish |
| K7 | Info | `.claude/` and `.vscode/settings.json` sit untracked in the laptop folder. Do not commit them | Open |

## 9. Open tasks for Samson

Do these the next time you work on the church site. None is urgent.

1. **Update Astro** (known issue K3).
   1. Upgrade Node.js to 22.23.4 or newer on every machine that builds the site. The laptop's default is 22.22.3; Node 24.15.0 is also installed there. The workflow already uses the newest Node 22. The home lab's Node version is unconfirmed, needs verification.
   2. Run `npm install astro@latest`, then change `engines.node` in `package.json` to match, and keep Astro pinned to the exact version as it is now.
   3. Run `npm run check && npm test && npm run build`, then push to `main`.
   - Tried on 2026-12-15 with Astro 7.5.1 on Node 24.15.0 and then undone: the type check, tests and build all passed. The four audit warnings stayed, so this will not clear them.
2. **Decide about the photo credits** (K1). Either restore them or leave them off. The records are in `archive/images/credits-at-removal.json`.
3. **Back up the originals** in `archive/` outside the repository, then decide what to delete (K2, and the [launch checklist](launch-checklist.md#before-publishing)).
4. **Switch on Dependabot alerts** in the repository's GitHub settings (K4). It needs your login.
5. **Confirm the facts** in the [launch checklist](launch-checklist.md) with the parish office (K5).

## 10. Resolved

None recorded yet.
