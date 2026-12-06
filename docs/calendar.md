# Church calendar

The site calculates the Ethiopian date, the day's commemoration, the fasts, and the feasts. Nothing is typed in year by year. All of it is in [`src/lib/ethiopic.ts`](../src/lib/ethiopic.ts).

## Where it appears

| Place | What it shows |
| --- | --- |
| Home, “today” strip | Today's Ethiopian date, commemoration, fast status, and the next feast with a countdown |
| Our Faith, calendar | A month at a time, with feasts and fast days |
| Service times | The same time read on the Ethiopian clock |

The date is taken from the visitor's own device.

## How dates are worked out

- **Calendar.** Thirteen months: twelve of 30 days and Pagume of 5, or 6 in the year before a Gregorian leap year.
- **Easter (Fasika).** The Julian calculation, converted to the civil calendar. The conversion used is valid through 2099.
- **Movable feasts and fasts.** Counted in days from Fasika, in `movableFeasts`.
- **Fixed feasts.** Listed by Ethiopian month and day in `FIXED`.
- **Genna.** Tahsas 29, or Tahsas 28 in the year after a six-day Pagume, so that it stays on 7 January.
- **Monthly commemorations.** One for each day of the month, in `MONTHLY`.
- **Clock.** Ethiopian hours are counted from dawn: 7:00 AM is 1 o'clock in the morning.

## Fast days

The first rule that applies decides:

1. Great Lent (the 55 days before Fasika) and the Fast of Nineveh are fasts.
2. The 50 days from Fasika are not, including Wednesdays and Fridays.
3. The Apostles' Fast runs from the day after Pentecost to Hamle 5.
4. The Fast of the Assumption (Filseta) runs from Nehase 1 to 16.
5. Genna and Timket are never fasts.
6. The eve of Timket is Gahad.
7. The Fast of the Prophets runs from Hidar 15 to the eve of Genna.
8. Otherwise, Wednesdays and Fridays are fasts.

## To be confirmed by the clergy

A priest should check these against the parish's practice:

| Item | The site currently shows |
| --- | --- |
| Birth of St John the Baptist | Sene 30 |
| Medhane Alem | Megabit 27 |
| Gahad | Kept on the eve of Timket, Tir 10 |

The whole list of fixed feasts is worth one reading by someone who keeps the calendar.

## Adding or correcting a feast

Add or edit a line in `FIXED`:

```ts
// month, day, Ge'ez name, transliteration, English name, kind, rank, optional note
[9, 1, 'ልደታ ለማርያም', 'Lideta LeMariam', 'Nativity of Our Lady', 'feast', 'major'],
```

| Field | Values |
| --- | --- |
| kind | `feast`, `patronal`, `fast`, `fast-start` |
| rank | `great`, `major`, `minor` |

Only `feast` and `patronal` entries are counted down to and listed under the month's feasts. Adding a fast here names it on the calendar; whether a day counts as a fast is decided in `fastStatus`.

After any change run `npm test`, and add a test in [`tests/ethiopic.test.ts`](../tests/ethiopic.test.ts) for the date you corrected.
