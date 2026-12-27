# Parish journal and Google Sheets

Not sure whether to post a journal post or a notice? See [Notices or journal](notices-or-journal.md).

News on the website comes from one Google Sheet. Each row is one post. The first part of this guide is for editors; the last sections are for whoever sets up or maintains the connection.

## Posting news

1. Add a new row.
2. Fill in the date, at least one title, and any summary, image and link.
3. The post appears at the next rebuild. See [When it appears](#when-it-appears).

There is no approval step: a row goes live at the next rebuild. To take a post down, delete its row.

The sheet is also public to anyone who has its address (see [Connecting the sheet](#connecting-the-sheet)), so put only announcements in it that are ready to be read.

## The eight columns

| Column | How to fill it |
| --- | --- |
| `Date` | Publication date. `YYYY-MM-DD` is safest; `Oct 5, 2026` and `10/5/2026` (month first) also work. |
| `Title (Amharic)` | At least one of the two titles must be filled in. |
| `Title (English)` | Both titles appear on the card when both are filled in. |
| `Summary (Amharic)` | Optional. A sentence or two is enough: the full post lives behind the link. |
| `Summary (English)` | Optional. Same. |
| `Image URL` | Optional. See [Images](#images). |
| `Facebook Post URL` | Optional link. Usually the post on Facebook. |
| `Google Post URL` | Optional link. Usually a Google Doc, or a PDF or other file in Google Drive. |

See [Links and files](#links-and-files).

Columns are found by their heading, so their order does not matter and extra columns, such as the `Timestamp` a Google Form adds, are ignored. Rows that are completely empty are skipped.

### Optional extra columns

These two older columns still work if you add them. Without them, every row is shown and nothing is pinned.

| Column | What it does |
| --- | --- |
| `Publish` | Checkbox. When this column exists, only ticked rows are shown, so you can keep drafts in the sheet. |
| `Pinned` | Checkbox. Tick to make a post the lead story. If several are ticked, the newest one leads. |

## Links and files

To share a PDF, a Google Doc, a form or any other page, paste its address into either link column. Any secure address (beginning `https://`) works. To put two or more in one cell, separate them with a space or a new line. An address typed into a summary is picked up too.

On **News & Events**, every link is shown: the card names each one (for example **PDF**), and opening the post shows where it goes. Google Docs, Sheets, Slides, Forms and Drive files can also be previewed there. The card on the Home page has one **Read more** link: the first link in `Google Post URL`, or else in `Facebook Post URL`.

A file in Google Drive must be shared first: in Drive, set **General access** to **Anyone with the link**. Otherwise visitors are asked to sign in, and the build log warns about it.

## How posts are shown

- Posts are shown by date, newest first. The order of rows in the sheet does not matter. Posts with the same date show the lower row first. With the optional `Pinned` column, the pinned post comes first.
- The home page shows three. **See the Parish Journal** opens the Parish Journal section of **News & Events**, which lists every post.
- A card shows both languages when both are filled in, and leaves out an empty one.
- When the summaries together run longer than 320 characters, the card shows the beginning of each and a **Show more** button that reveals the full text with its line breaks.
- Each post has one image.

## Images

The `Image URL` cell accepts:

- **A Google Drive link.** In Drive, set the file's **General access** to **Anyone with the link**, then paste the **Copy link** address. This is the usual choice.
- **A public web address** beginning with `https://` that points to an image.
- **A photograph already on the website**, such as `/images/parish/church/hero-church.webp`.

A PDF or other document put in this cell is shown as a link instead, and the card uses the sanctuary photograph.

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
| A post is missing | Both titles are empty, or the date cannot be read. If you added the optional `Publish` column, it is not ticked. |
| The default photograph appears | The image cell is empty, is only a file name, or the Drive file is not shared with anyone who has the link. |
| A link is missing | The address is not a secure (`https://`) one. The build log names the row. |
| A link asks visitors to sign in | The Drive file is not shared with **Anyone with the link**. |
| Nothing has changed | The site has not rebuilt since you edited the sheet. |

## Connecting the sheet

This is needed once.

1. Create a Google Sheet and import [`parish-journal-template.csv`](parish-journal-template.csv). Keep the eight headings in row 1.
2. Choose **File → Share → Publish to web**, publish the sheet as **Comma-separated values (.csv)**, and copy the address.
3. For work on your own computer, add `PARISH_JOURNAL_SHEET_CSV_URL=<address>` to the `.env` file.
4. For the live website, add a repository **Actions variable** named `PARISH_JOURNAL_SHEET_CSV_URL` with the same address (**Settings → Secrets and variables → Actions → Variables**).

The published sheet can be read by anyone who has its address. Put only public announcements in it. The website stores no Google password or credential.

### Posting through a Google Form (optional)

A Google Form can fill in the sheet, so editors never type into cells. This has not yet been tried with the live sheet, so check the first test post.

- Name each question exactly like the sheet heading it fills (`Date`, `Title (English)` and so on). The Form adds its own `Timestamp` column, which the website ignores.
- A Form saves answers on its own tab, called `Form Responses 1`. **Publish to web** applies to one tab at a time, so publish that tab and use its address for `PARISH_JOURNAL_SHEET_CSV_URL`.
- For the photo, use a **File upload** question that allows **1 file**. Uploads go to a Drive folder, and the website can show a photo only if its Drive file is shared with **Anyone with the link**. If the card shows the default photograph, check that first.
- Nothing is approved before it appears. Keep the Form link to the people who post.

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

## Moving to the church’s Google account

While the site is being tested, the journal sheet belongs to a personal Google account. Before launch it must belong to the church.

1. In the church’s Google account, make a copy of the sheet (**File → Make a copy**), or create a new one from [`parish-journal-template.csv`](parish-journal-template.csv).
2. Choose **File → Share → Publish to web**, publish it as **Comma-separated values (.csv)**, and copy the new address.
3. In GitHub, open **Settings → Secrets and variables → Actions → Variables** and change `PARISH_JOURNAL_SHEET_CSV_URL` to the new address. Change it in the `.env` file too, on any computer that builds the site.
4. Run the **Deploy to GitHub Pages** workflow and check that the posts appear.
5. Stop publishing the old sheet (**File → Share → Publish to web → Stop publishing**).

Photos and PDFs in the `Image URL` and link columns are Google Drive files in the old account. Move them to the church’s Drive, share them with **Anyone with the link**, and paste the new links into the rows. Otherwise they break when the old account is closed.
