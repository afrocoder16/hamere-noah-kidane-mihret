# Parish journal Google Sheets connection

The website uses a compact nine-column sheet. Editors add one row for each post and check `Publish` when it is ready. They can paste a Facebook post link when one is available. The website reads published rows during the next site build.

## The nine columns

| Column | How to fill it |
| --- | --- |
| `Publish` | Checkbox. Turn on when the post is ready for the website. |
| `Date` | Publication date. `YYYY-MM-DD` is safest; `Oct 5, 2026` and `10/5/2026` also work. |
| `Title (Amharic)` | Amharic title. At least one of the two title columns must be filled in. |
| `Title (English)` | English title. Both titles appear on every card when filled in; one title is enough for a post. |
| `Summary (Amharic)` | Amharic text for the card. |
| `Summary (English)` | English text for the card. Both summaries appear when filled in. |
| `Image URL` | Optional. Paste a public image URL, a site path such as `/images/parish/church/hero-church.webp`, or the full Google Drive **Copy link** URL. A filename alone cannot load an image. A blank or broken image uses `/images/parish/church/hero-church.webp`. For Drive images, set General access to **Anyone with the link**. |
| `Facebook Post URL` | Optional link to the full post on the parish Facebook page. **Read more** appears only when this link is filled in. |
| `Pinned` | Checkbox. Turn on for the lead story. If several are checked, the newest one leads. |

The date and at least one title are needed for a row to appear. Posts are ordered by date, newest first, wherever the row sits in the sheet, and the pinned post comes before the rest. The home page shows three; **See all parish news** opens `/journal`, which lists every published row. When a row needs attention (no title, an unreadable date, or an image or Facebook cell that cannot be used), the build log names the sheet row. Rows can appear without an image or Facebook URL. Every card shows the Amharic and English titles and summaries when those cells are filled in; an empty language cell is omitted. Preview words flow naturally, even when a sheet cell contains line breaks. Combined summaries longer than 320 characters show a short excerpt of each language so both are visible, and **Show more** reveals the full text in both languages, including the original line breaks. **Read more** opens the Facebook post link in a new tab when one is provided.

Use **Insert → Checkbox** on the `Publish` and `Pinned` columns after importing the template. The sheet currently supports one image per post. External image links must be public. Google Drive images need **Anyone with the link** access so visitors can see them.

The site downloads linked Drive images during each build and serves them from the website, so visitors do not need to load images directly from Drive. Existing Sheet cells with older site paths such as `/pics/running.jpg`, `/pics/community/running.jpg`, or `/art/gondar-wall.jpg` are mapped to the new image folders automatically.

## Publish and connect

1. Create a Google Sheet and import [`parish-journal-template.csv`](./parish-journal-template.csv). Keep the nine headers in row 1.
2. Add posts as rows. Publish each full post on Facebook and paste its Facebook post URL into `Facebook Post URL`.
3. In Google Sheets, choose **File → Share → Publish to web**. Publish this sheet as **Comma-separated values (.csv)** and copy the published CSV URL.
4. For local development, add `PARISH_JOURNAL_SHEET_CSV_URL=<published CSV URL>` to `.env`.
5. For GitHub Pages, add a repository Actions variable named `PARISH_JOURNAL_SHEET_CSV_URL` with the same URL. The deploy workflow reads it on each build.
6. The site is scheduled to rebuild every hour, but GitHub delays scheduled runs: in November 2026 they came about every 8 hours, sometimes a day apart. For a prompt update, open the repository's **Actions** tab, choose **Deploy to GitHub Pages**, and select **Run workflow**. Allow a few minutes for Google to refresh its published copy first.

If the sheet cannot be read during a build on GitHub, the build fails and the website keeps its last published version.

The published sheet is public on the web. Put only public announcements, summaries, image URLs, and Facebook post links in it. Editors continue to manage the spreadsheet itself; the website stores no Google credentials.

## Optional: a "Publish now" button in the sheet

This adds a **Website** menu to the sheet that starts a rebuild, so editors do not need a GitHub account.

1. In GitHub, create a fine-grained personal access token limited to this repository, with **Actions: Read and write**.
2. In the sheet, open **Extensions → Apps Script**. Under **Project Settings → Script properties**, add `GITHUB_TOKEN` with that token. Anyone who can edit the script can read the token, so keep sheet editors to trusted people.
3. Paste this into the script editor, save, and reload the sheet.

```js
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Website').addItem('Publish now', 'publishWebsite').addToUi();
}

function publishWebsite() {
  const token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
  UrlFetchApp.fetch('https://api.github.com/repos/afrocoder16/hamere-noah-kidane-mihret/actions/workflows/deploy.yml/dispatches', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
    payload: JSON.stringify({ ref: 'main' }),
  });
  SpreadsheetApp.getActive().toast('The website is rebuilding. Allow a few minutes.');
}
```
