# Parish journal and Google Sheets

News on the website comes from one Google Sheet. Each row is one post. The first part of this guide is for editors; the last two sections are for whoever sets up or maintains the connection.

## Posting news

1. Add a new row.
2. Fill in the date, at least one title, and any summary, image, and Facebook link.
3. Tick `Publish`.
4. The post appears at the next rebuild. See [When it appears](#when-it-appears).

To hide a post, untick `Publish`.

## The nine columns

| Column | How to fill it |
| --- | --- |
| `Publish` | Checkbox. Tick when the post is ready for the website. |
| `Date` | Publication date. `YYYY-MM-DD` is safest; `Oct 5, 2026` and `10/5/2026` (month first) also work. |
| `Title (Amharic)` | At least one of the two titles must be filled in. |
| `Title (English)` | Both titles appear on the card when both are filled in. |
| `Summary (Amharic)` | Optional text for the card. |
| `Summary (English)` | Optional text for the card. |
| `Image URL` | Optional. See [Images](#images). |
| `Facebook Post URL` | Optional link to the full post. **Read more** appears only when it is filled in. |
| `Pinned` | Checkbox. Tick to make this the lead story. If several are ticked, the newest one leads. |

## How posts are shown

- The pinned post comes first, then the others by date, newest first. The order of rows in the sheet does not matter. Posts with the same date show the lower row first.
- The home page shows three. **See all parish news** opens the `/journal` page, which lists every published post.
- A card shows both languages when both are filled in, and leaves out an empty one.
- When the summaries together run longer than 320 characters, the card shows the beginning of each and a **Show more** button that reveals the full text with its line breaks.
- Each post has one image.

## Images

The `Image URL` cell accepts:

- **A Google Drive link.** In Drive, set the file's **General access** to **Anyone with the link**, then paste the **Copy link** address. This is the usual choice.
- **A public web address** beginning with `https://` that points to an image.
- **A photograph already on the website**, such as `/images/parish/church/hero-church.webp`.

A file name on its own, such as `IMG_2041.jpg`, cannot be loaded. When the cell is empty, or the image cannot be used, the card shows the parish's sanctuary photograph.

Drive images are copied into the website during each build, so visitors do not load them from Drive.

## When it appears

The website reads the sheet only when it is rebuilt. A rebuild is scheduled every hour, but GitHub often delays it: in practice rebuilds have come several hours apart, sometimes a day.

For a prompt update:

1. Wait a few minutes for Google to refresh the published copy of the sheet.
2. On GitHub, open the **Actions** tab, choose **Deploy to GitHub Pages**, and select **Run workflow**.

Editors without a GitHub account can use the [Publish now button](#optional-a-publish-now-button-in-the-sheet).

## When something does not show

Open the latest run in the **Actions** tab, open the **build** job, and read the **Build** step. Rows that need attention are named there, for example `Sheet row 4: Image URL "photo.jpg" is not a link or site path`.

| Problem | Cause |
| --- | --- |
| A post is missing | `Publish` is not ticked, both titles are empty, or the date cannot be read. |
| The default photograph appears | The image cell is empty, is only a file name, or the Drive file is not shared with anyone who has the link. |
| No **Read more** button | The link is empty or is not an `https://` Facebook address. |
| Nothing has changed | The site has not rebuilt since you edited the sheet. |

## Connecting the sheet

This is needed once.

1. Create a Google Sheet and import [`parish-journal-template.csv`](parish-journal-template.csv). Keep the nine headings in row 1.
2. Select the `Publish` and `Pinned` columns and choose **Insert → Checkbox**.
3. Choose **File → Share → Publish to web**, publish the sheet as **Comma-separated values (.csv)**, and copy the address.
4. For work on your own computer, add `PARISH_JOURNAL_SHEET_CSV_URL=<address>` to the `.env` file.
5. For the live website, add a repository **Actions variable** named `PARISH_JOURNAL_SHEET_CSV_URL` with the same address (**Settings → Secrets and variables → Actions → Variables**).

The published sheet can be read by anyone who has its address. Put only public announcements in it. The website stores no Google password or credential.

If the sheet cannot be read during a build on GitHub, the build fails on purpose and the website keeps its last published version.

## Optional: a “Publish now” button in the sheet

This adds a **Website** menu to the sheet that starts a rebuild.

1. In GitHub, create a fine-grained personal access token limited to the website repository, with the permission **Actions: Read and write**. Note its expiry date; the button stops working then.
2. In the sheet, open **Extensions → Apps Script**. Under **Project Settings → Script properties**, add `GITHUB_TOKEN` with that token. Anyone who can edit the script can read the token, so limit sheet editors to trusted people.
3. Paste the code below into the script editor, save, and reload the sheet.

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
