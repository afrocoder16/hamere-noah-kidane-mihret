# Church news and notices

Not sure whether to post a notice or a journal post? See [Notices or journal](notices-or-journal.md).

Post in a month tab of the **Notices** workbook. Every row with a valid date and a title appears under **Notices** on **News & Events** after the next site rebuild. That page opens on the current month, so a notice shows there in the month of its date, and under **All dates** at any time.

## Post a notice

1. Enter the publication date, writer, and a title in English, Amharic, or both. Add the notice text in the matching **Summary** columns. To share a PDF, a Google Doc, a form or another page, paste its public HTTPS address in **URL** (see [Links and files](#links-and-files)).
2. For **Writer**, use `Priesthood`, `Melake Berhan`, or `Sebeka Gubaye`. The existing `sebeka_Gubaye` spelling also works.
3. Add rows when they are ready for the public. To take a notice down, remove its row from the workbook.

The newest notice from **Priesthood** or **Melake Berhan** appears below the Home hero for three Sioux Falls calendar days, starting on the date in the row. A notice dated December 24 can appear on Home December 24, 25, and 26. Only one notice shows on Home at a time: if a newer one is posted while an older one is still live, the newer one takes its place, and the older one stays on **News & Events**. The notice is a small white sheet of paper that holds the **whole** summary and every file or link from the **URL** column, because readers will not click to find out more. So write the summary in full: there is no limit and nothing is cut short. On Home the **title is not shown**, only the summary (so the summary should say everything, in the priest's own words), and a blank line between paragraphs leaves no gap: the words run on as one piece. (If a notice has a title but no summary, the title is shown instead.) A red stamp on the sheet says how many days are left (for example **2 days left**, then **Last day**), with a candle flame for each day. A **More notices** link above the sheet goes to every other notice. The notice comes down on its own day. On **News & Events** the notice still shows its title and keeps its paragraphs. Write the Amharic summary as fully as the English: the board shows the language the visitor has chosen (Amharic when they have not chosen), and falls back to English when the Amharic is empty. **Sebeka Gubaye** notices appear only on **News & Events**, where every notice also shows in full. The notice stays there after it leaves Home.

## Links and files

**URL** takes any secure (`https://`) address, and more than one: separate them with a space or a new line. An address typed into the notice text becomes a link too. On Home and on **News & Events** the notice names each one (for example **PDF document**) and a tap opens it.

A file in Google Drive must be shared first: set **General access** to **Anyone with the link**. Otherwise visitors are asked to sign in.

## Where the site reads notices

The website reads the November through May tabs directly from the parish’s shared workbook. Keep general access set to **Anyone with the link → Viewer** so the build can read it. Parish staff with editing access can post by adding or changing rows. [Notices workbook](https://docs.google.com/spreadsheets/d/1digIz3JcwAgjwpW9ANe0vTPDfoCciqSxKGaNc5PlclI/edit) · [Google Sheets data access](https://developers.google.com/chart/interactive/docs/spreadsheets)

Reuse existing tabs for later years by entering the full date. When adding a new month tab, copy the headings from [the CSV template](parish-notices-template.csv) and add the tab’s `gid` to the list in [the notices loader](../src/lib/notices/load.ts).

To test an alternative CSV, set `PARISH_NOTICES_SHEET_CSV_URL`. The site accepts the earlier **Body** headings as well as **Summary**. If CI cannot read a feed, the build stops and the previous site stays online.

## Moving to the church’s Google account

While the site is being tested, the Notices workbook belongs to a personal Google account. Before launch it must belong to the church, so the site does not depend on one person’s login.

1. In the church’s Google account, make a copy of the workbook (**File → Make a copy**), or create a new one with the same headings and the month tabs.
2. Set **General access** to **Anyone with the link → Viewer**, and give the church’s editors **Editor** access.
3. In [`src/lib/notices/load.ts`](../src/lib/notices/load.ts), replace the address in `WORKBOOK` with the new workbook’s address, and the numbers in `MONTH_TABS` with the new tabs’ `gid` values (the number after `gid=` in each tab’s address).
4. Run `npm run build`, check that the notices appear, then push to `main`.
5. Make the old workbook private, so nobody keeps posting to it.

Files that notices link to in Google Drive must be moved or shared again from the church’s account, or their links stop working when the old account is closed.
