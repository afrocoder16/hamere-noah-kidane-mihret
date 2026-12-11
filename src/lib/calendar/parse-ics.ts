/**
 * parse-ics.ts: turns the parish's Google Calendar feed (iCal) into the times of
 * the coming Sunday. Pure functions only, so they can be tested without a build.
 * load.ts does the fetching.
 */
import ICAL from 'ical.js';

export const PARISH_TIME_ZONE = 'America/Chicago';

export interface ProgramEntry {
  title: string;
  description?: string;
  /** "06:00" on the parish's clock. Both are left out for an all-day entry. */
  start?: string;
  end?: string;
}

export interface SundayProgramData {
  /** the Sunday being shown, as "2026-12-13" */
  date: string;
  entries: ProgramEntry[];
}

interface Stamp { day: string; time: string }

interface Occurrence {
  title: string;
  description?: string;
  allDay: boolean;
  start: Stamp;
  end: Stamp;
  /** the real moment it ends, to tell whether it is over */
  endsAt: number;
}

const parishClock = new Intl.DateTimeFormat('en-US', {
  timeZone: PARISH_TIME_ZONE,
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

/** The day and time a moment reads as in Sioux Falls, wherever the build runs. */
function parishStamp(moment: Date): Stamp {
  const part = Object.fromEntries(parishClock.formatToParts(moment).map(({ type, value }) => [type, value]));
  return { day: `${part.year}-${part.month}-${part.day}`, time: `${part.hour}:${part.minute}` };
}

function addDays(day: string, count: number): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

const dayOf = (time: ICAL.Time) =>
  `${time.year}-${String(time.month).padStart(2, '0')}-${String(time.day).padStart(2, '0')}`;

/** Google saves formatted descriptions as HTML; the page shows plain text. */
function plainText(value: string): string {
  return value
    .replace(/<(br|\/p|\/div|\/li)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function toOccurrence(event: ICAL.Event, start: ICAL.Time, end: ICAL.Time): Occurrence | null {
  const status = String(event.component.getFirstPropertyValue('status') ?? '').toUpperCase();
  const title = (event.summary ?? '').trim();
  if (status === 'CANCELLED' || !title) return null;

  const allDay = start.isDate;
  return {
    title,
    description: plainText(event.description ?? '') || undefined,
    allDay,
    start: allDay ? { day: dayOf(start), time: '' } : parishStamp(start.toJSDate()),
    end: allDay ? { day: dayOf(end), time: '' } : parishStamp(end.toJSDate()),
    endsAt: end.toJSDate().getTime(),
  };
}

/** Every entry up to `lastDay`, with repeating events written out one by one. */
function occurrences(calendar: ICAL.Component, lastDay: string): Occurrence[] {
  // A repeating event is one master plus a separate record for each changed week.
  const series = new Map<string, { master?: ICAL.Component; changes: ICAL.Component[] }>();
  for (const component of calendar.getAllSubcomponents('vevent')) {
    const uid = String(component.getFirstPropertyValue('uid'));
    const found = series.get(uid) ?? { changes: [] };
    if (component.hasProperty('recurrence-id')) found.changes.push(component);
    else found.master = component;
    series.set(uid, found);
  }

  const all: Array<Occurrence | null> = [];
  const addSingle = (event: ICAL.Event) => all.push(toOccurrence(event, event.startDate, event.endDate));

  for (const { master, changes } of series.values()) {
    if (!master) {
      changes.forEach((change) => addSingle(new ICAL.Event(change)));
      continue;
    }

    const event = new ICAL.Event(master, { exceptions: changes });
    if (!event.isRecurring()) {
      addSingle(event);
      continue;
    }

    // One week can be moved to an earlier date, so look a while past the end.
    const stopAfter = addDays(lastDay, 60);
    const iterator = event.iterator();
    for (let count = 0; count < 20_000; count += 1) {
      const next = iterator.next();
      if (!next || dayOf(next) > stopAfter) break;
      const { item, startDate, endDate } = event.getOccurrenceDetails(next);
      all.push(toOccurrence(item, startDate, endDate));
    }
  }

  return all.filter((entry) => entry !== null);
}

function happensOn(entry: Occurrence, day: string): boolean {
  if (entry.allDay) return entry.start.day <= day && day < entry.end.day;
  if (entry.start.day === day) return true;
  // A night vigil that begins on Saturday evening belongs to Sunday.
  return entry.start.day === addDays(day, -1) && entry.start.time >= '18:00'
    && entry.end.day === day && entry.end.time > '00:00';
}

const order = (entry: Occurrence) => (entry.allDay ? '' : `${entry.start.day} ${entry.start.time}`);

/**
 * The coming Sunday's entries, earliest first. On a Sunday that is today, until
 * its last service ends. Returns null when the text is not a calendar.
 */
export function readSundayProgram(ics: string, now = new Date()): SundayProgramData | null {
  if (!ics.includes('BEGIN:VCALENDAR')) return null;

  const calendar = new ICAL.Component(ICAL.parse(ics));
  for (const zone of calendar.getAllSubcomponents('vtimezone')) ICAL.TimezoneService.register(zone);

  const today = parishStamp(now).day;
  let sunday = addDays(today, (7 - new Date(`${today}T00:00:00Z`).getUTCDay()) % 7);
  const all = occurrences(calendar, addDays(sunday, 7));
  let onTheDay = all.filter((entry) => happensOn(entry, sunday));

  const timed = onTheDay.filter((entry) => !entry.allDay);
  if (sunday === today && timed.length > 0 && timed.every((entry) => entry.endsAt <= now.getTime())) {
    sunday = addDays(sunday, 7);
    onTheDay = all.filter((entry) => happensOn(entry, sunday));
  }

  return {
    date: sunday,
    entries: onTheDay
      .sort((a, b) => order(a).localeCompare(order(b)))
      .map(({ title, description, allDay, start, end }) => ({
        title,
        description,
        ...(allDay ? {} : { start: start.time, end: end.time }),
      })),
  };
}

const words = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

/**
 * Which known part of Sunday a calendar title is about, matching whole words so
 * that "Kidane Mihret" is not read as "Kidan". `exact` means the title is only
 * the part's name, so the page can show its proper Ge'ez spelling.
 */
export function findPart<T extends { names: readonly string[] }>(title: string, parts: readonly T[]) {
  const text = words(title);
  const part = parts.find((candidate) => candidate.names.some((name) => ` ${text} `.includes(` ${words(name)} `)));
  return part && { part, exact: part.names.some((name) => words(name) === text) };
}
