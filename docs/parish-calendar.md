# Services, events and Google Calendar

The **Services & events** section of the home page shows the coming week, day by day, from a Google Calendar: the Sunday services, a Saturday event, a weekday service, a feast. Two small arrows in its header page forward to the weeks after, and back. The calendar on the **Our Faith** page marks the days that have something on. Change the calendar and the website follows. No code is needed.

Until a calendar is [connected](#connect-the-calendar-once), the website shows the usual Sunday times written in `SUNDAY_USUAL_TIMES` in [`src/data/parish.ts`](../src/data/parish.ts).

## Change the times

In Google Calendar, on the church's services calendar:

| To | Do this |
| --- | --- |
| Add something that happens every Sunday | Create an event on a Sunday and set it to repeat **Weekly on Sunday**. |
| Add an event on another day, such as a Saturday or a Wednesday | Create it on that day. For something every week, set it to repeat **Weekly on Saturday** (or the day you chose). For one day only, leave it as **Does not repeat**. |
| Add a feast, a meeting or any event on one date | Create it on that date and leave it as **Does not repeat**. It appears in the week when its day comes, and in **Coming up later** before that. |
| Change one day only | Edit that event and choose **This event**. |
| Change this day and all later ones | Edit the event and choose **This and following events**. |
| Cancel one day | Delete that event and choose **This event**. |

## What the website shows

- **The coming week:** the next seven days, starting with today. Each day that has events gets its own heading, with its date in both languages, and its events in order of time. Sunday's heading is gold. A day with nothing on it is left out. Once every timed event today has ended, the list starts tomorrow.
- A vigil that begins on Saturday at 6 pm or later and ends on Sunday is listed under **Sunday**, so the night service stays with the Sunday it belongs to. Any other event is listed on the day it starts. An all-day event is listed on every day it covers, marked **All day**.
- **The arrows:** the round arrows at the left and right of the header move one week back or forward, up to about nine weeks ahead, or to the last week that has something on. The heading names the week: “The coming week”, “Next week”, then dates such as “Dec 27 – Jan 2”. A week with nothing on says so.
- **Coming up later:** events that do not repeat every day or every week (a feast, a monthly event such as Kidane Mihret, a one-time meeting), from the eighth day up to 60 days ahead, at most six, earliest first. Events that repeat weekly are not listed there: they appear in the week when their day comes. Once the arrows have moved past an event, it leaves this list.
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

## The calendar on Our Faith

The Ethiopian month calendar on the Our Faith page also reads this Google Calendar.

- A small gold diamond marks every day that has something on, from about a month ago to about six months ahead.
- Choosing a day lists its services and events under **Parish services & events** in the side panel, with their times, below that day's feasts and fasts. A day with nothing on says so.
- Beyond that period the panel says nothing, because the calendar was not read for those days.
- Only the time and the title are shown there, not the description. The title appears as typed.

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
| “No services or events are listed for the coming week” | The calendar has nothing on in the next seven days. Add the events, or check that the calendar is the one connected. |
| An event is missing from the week | It may start after the seventh day. Press the right arrow, or look under **Coming up later**. |
| A day on the Our Faith calendar has no diamond | The event is outside the period above, or the website has not rebuilt since it was added. |
| Only some of the usual events appear | The missing ones were created for a single day. Open each one, change **Does not repeat** to **Weekly on Sunday** (or its own day), and save. |
| The heading still says “Our usual times” | The address has not been added on GitHub, or the website has not rebuilt since. |
| A red cross in **Actions** mentioning `[parish calendar]` | Google could not be read. Check that the calendar is still public and the address is the iCal one. The website keeps its previous version until this is fixed. |
