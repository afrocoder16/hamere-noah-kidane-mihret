# Sunday times and Google Calendar

The **Sunday morning** section of the home page shows the coming Sunday from a Google Calendar. Change the calendar and the website follows. No code is needed.

Until a calendar is [connected](#connect-the-calendar-once), the website shows the usual times written in `SUNDAY_USUAL_TIMES` in [`src/data/parish.ts`](../src/data/parish.ts).

## Change the times

In Google Calendar, on the church's services calendar:

| To | Do this |
| --- | --- |
| Add something that happens every Sunday | Create an event on a Sunday and set it to repeat **Weekly on Sunday**. |
| Change one Sunday only | Edit that event and choose **This event**. |
| Change this Sunday and all later ones | Edit the event and choose **This and following events**. |
| Cancel one Sunday | Delete that event and choose **This event**. |

## What the website shows

- Every event on the coming Sunday, in order of time. A vigil that begins on Saturday evening and runs into Sunday is included. Other days are not shown.
- Sioux Falls time, as typed in the calendar. The start and the end are shown the same size.
- The title you typed, in Amharic or English.
- A short explanation in both languages when the title names one of these:

  | Amharic | English |
  | --- | --- |
  | ማኅሌት | Mahlet |
  | ሰዓታት | Se’atat |
  | ኪዳን | Kidan |
  | ቅዳሴ | Kidase |
  | ቁርባን | Qurban |
  | ተአምረ ማርያም | Ta’amre Maryam |
  | ስብከት | Sibket |
  | ሰንበት ትምህርት ቤት | Sunday School |

- If you fill in the event's **Description**, it is shown instead of that explanation, exactly as typed and in that one language. Leave it empty to get the explanation in both languages.

The calendar is public. Do not put private details in it.

## When a change appears

At the website's next rebuild. GitHub runs one only a few times a day, so allow several hours, and occasionally a full day.

To publish a change at once, open the repository on GitHub, then **Actions → Deploy to GitHub Pages → Run workflow**. It takes a few minutes.

## Connect the calendar (once)

1. On a computer, open [Google Calendar](https://calendar.google.com/) signed in to the parish's Google account.
2. Beside **Other calendars**, choose **+**, then **Create new calendar**. Name it, for example, *Hamere Noah Services*, with the time zone set to Central Time. Use a new calendar: everything in it becomes public.
3. Open that calendar's settings. Under **Access permissions for events**, tick **Make available to public** and choose **See all event details**.
4. Under **Integrate calendar**, copy the **Public address in iCal format**. It ends in `/public/basic.ics`. Do not use the secret address.
5. On GitHub, open the repository's **Settings → Secrets and variables → Actions → Variables** and add a variable named `PARISH_CALENDAR_ICS_URL` with that address as its value.
6. Run the workflow as described [above](#when-a-change-appears).

To try it on your own computer, add the same name and address to `.env`.

## If something is wrong

| What you see | Cause and remedy |
| --- | --- |
| Every event is called “Busy” | The calendar shares only free or busy times. Choose **See all event details**. |
| “No times are listed for this Sunday yet” | The calendar has no events on that Sunday. |
| Only some of the usual events appear | The missing ones were created for a single day. Open each one, change **Does not repeat** to **Weekly on Sunday**, and save. |
| The heading still says “Our usual times” | The address has not been added on GitHub, or the website has not rebuilt since. |
| A red cross in **Actions** mentioning `[parish calendar]` | Google could not be read. Check that the calendar is still public and the address is the iCal one. The website keeps its previous version until this is fixed. |
