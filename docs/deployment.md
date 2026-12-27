# Deployment

The website is published to GitHub Pages by the workflow in [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).

## When it runs

| Trigger | Use |
| --- | --- |
| A push to `main` | Publishes your change. |
| **Run workflow** in the **Actions** tab | Rebuilds on demand, for example to pick up new journal posts. |
| A schedule (hourly, at 17 minutes past) | Picks up journal edits. GitHub often delays scheduled runs by hours. |

## What it does

1. **build:** installs the locked dependencies, type checks, tests, and builds the site.
2. **deploy:** publishes `dist/`.
3. **keep-schedule-alive** (scheduled runs only): re-enables the workflow through GitHub's API. GitHub switches off schedules in a public repository after 60 days without activity, and this step is there to prevent it.

If any step of **build** fails, nothing is published and the previous version stays online. Only one deployment runs at a time.

## Repository settings

| Setting | Value |
| --- | --- |
| **Settings → Pages → Source** | GitHub Actions |
| **Actions variable** `PARISH_JOURNAL_SHEET_CSV_URL` | Published CSV address of the journal sheet |
| **Actions variable** `PARISH_NOTICES_SHEET_CSV_URL` | Optional override for the parish notices workbook. See [Church news and notices](parish-notices-google-sheets.md#where-the-site-reads-notices) |
| **Actions variable** `PARISH_CALENDAR_ICS_URL` | Public iCal address of the parish calendar. See the [calendar guide](parish-calendar.md#connect-the-calendar-once) |

Variables are under **Settings → Secrets and variables → Actions → Variables**.

## Publishing a change

1. Work on a branch.
2. Run `npm run check && npm test && npm run build`.
3. Open a pull request, review it, and merge it into `main`.
4. Watch the run in the **Actions** tab.
5. Open the website and check the pages you changed. A browser may show the old version for a few minutes.

## Rolling back

Revert the faulty commit and push:

```bash
git revert <commit>
git push
```

Re-running an older workflow run is not enough: the next scheduled run builds the latest `main` again.

## When a build fails

| Message | Meaning | Action |
| --- | --- | --- |
| `Google Sheets could not be read, so the build stops` | The sheet could not be downloaded, or its headings changed. | Check that it is still published as CSV and has the nine headings, then run the workflow again. |
| A failure in **Type check** or **Test** | A code or content edit is invalid. | Open the step to see the file and line. |
| A failure in **Install** | `package.json` and `package-lock.json` disagree. | Run `npm install` locally and commit both files. |

If scheduled runs stop altogether, open the **Actions** tab, select the workflow, and enable it again.

## Moving to a domain name

1. In **Settings → Pages → Custom domain**, enter the domain and add the DNS records GitHub shows. Turn on **Enforce HTTPS** when it becomes available. With a GitHub Actions deployment no `CNAME` file is needed.
2. In [`astro.config.mjs`](../astro.config.mjs), set `site` to `https://your-domain` and `base` to `'/'`.
3. Update the website address in the [root README](../README.md).
4. After publishing, check the links, the images, and how a shared link looks on Facebook.

## Hosting elsewhere

`npm run build` produces a self-contained `dist/` folder that any static host can serve. Outside GitHub Actions the site is built for the root of a domain. Set `site` in `astro.config.mjs` to the real address, define `CI=true` on a build server so that an unreadable sheet stops the build, and arrange scheduled rebuilds to pick up journal posts.
