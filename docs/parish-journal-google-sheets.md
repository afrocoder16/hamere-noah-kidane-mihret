# Parish journal Google Sheets connection

The website uses a compact nine-column sheet. Editors add one row for each post and check `Publish` when it is ready. They can paste a Facebook post link when one is available. The home page reads published rows during the next site build.

## The nine columns

| Column | How to fill it |
| --- | --- |
| `Publish` | Checkbox. Turn on when the post is ready for the website. |
| `Date` | Publication date, preferably `YYYY-MM-DD`. |
| `Title (Amharic)` | Amharic title. At least one of the two title columns must be filled in. |
| `Title (English)` | English title. Both titles appear on every card when filled in; one title is enough for a post. |
| `Summary (Amharic)` | Amharic text for the card. |
| `Summary (English)` | English text for the card. Both summaries appear when filled in. |
| `Image URL` | Optional. Paste a public image URL, a site path such as `/images/parish/church/hero-church.png`, or the full Google Drive **Copy link** URL. A filename alone cannot load an image. A blank or broken image uses `/images/parish/church/hero-church.png`. For Drive images, set General access to **Anyone with the link**. |
| `Facebook Post URL` | Optional link to the full post on the parish Facebook page. **Read more** appears only when this link is filled in. |
| `Pinned` | Checkbox. Turn on for the lead story; only the newest checked row is featured. |

The date and at least one title are needed for a row to appear. The home page shows the first three published rows in sheet order, with a pinned row moved to the front. If no row is pinned, the first published row leads. Rows can appear without an image or Facebook URL. Every card shows the Amharic and English titles and summaries when those cells are filled in; an empty language cell is omitted. Preview words flow naturally, even when a sheet cell contains line breaks. Combined summaries longer than 320 characters show a short excerpt of each language so both are visible, and **Show more** reveals the full text in both languages, including the original line breaks. **Read more** opens the Facebook post link in a new tab when one is provided.

Use **Insert → Checkbox** on the `Publish` and `Pinned` columns after importing the template. The sheet currently supports one image per post. External image links must be public. Google Drive images need **Anyone with the link** access so visitors can see them.

The site downloads linked Drive images during each build and serves them from the website, so visitors do not need to load images directly from Drive. Existing Sheet cells with older site paths such as `/pics/running.jpg`, `/pics/community/running.jpg`, or `/art/gondar-wall.jpg` are mapped to the new image folders automatically.

## Publish and connect

1. Create a Google Sheet and import [`parish-journal-template.csv`](./parish-journal-template.csv). Keep the nine headers in row 1.
2. Add posts as rows. Publish each full post on Facebook and paste its Facebook post URL into `Facebook Post URL`.
3. In Google Sheets, choose **File → Share → Publish to web**. Publish this sheet as **Comma-separated values (.csv)** and copy the published CSV URL.
4. For local development, add `PARISH_JOURNAL_SHEET_CSV_URL=<published CSV URL>` to `.env`.
5. For GitHub Pages, add a repository Actions variable named `PARISH_JOURNAL_SHEET_CSV_URL` with the same URL. The deploy workflow reads it on each build.
6. The site rebuilds from the sheet every hour. Changes appear after Google refreshes its published copy and the next hourly build completes; you can also run the deploy workflow manually for an immediate refresh.

The published sheet is public on the web. Put only public announcements, summaries, image URLs, and Facebook post links in it. Editors continue to manage the spreadsheet itself; the website stores no Google credentials.
