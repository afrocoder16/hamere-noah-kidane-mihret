/**
 * parse-ics.ts: turns the parish's Google Calendar feed (iCal) into the services
 * and events of the coming weeks, a short list of what is further ahead, and an
 * agenda of every day with something on. Pure functions only, so they can be
 * tested without a build. load.ts does the fetching.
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

/** One day of the calendar, with its entries earliest first. */
export interface DayProgram {
  /** as "2026-12-13" */
  date: string;
  entries: ProgramEntry[];
}

/** Something further ahead than the week shown, listed on its own. */
export interface LaterEvent extends ProgramEntry {
  date: string;
}

/** Seven days, from `from` to `to` (both included). */
export interface CalendarWeek {
  from: string;
  to: string;
  /** Days with something on, in order. Days with nothing on are left out. */
  days: DayProgram[];
}

/** Every day with something on between two dates, for the calendar on Our Faith. */
export interface CalendarAgenda {
  from: string;
  to: string;
  days: DayProgram[];
}

export interface ParishCalendarData {
  /** The first week: the same as `weeks[0].days`. */
  days: DayProgram[];
  /** The first week, then the weeks after it, up to the last one that has something on. */
  weeks: CalendarWeek[];
  later: LaterEvent[];
  agenda: CalendarAgenda;
}

/** How many days the week view covers, counting the first. */
export const WEEK_DAYS = 7;
/** How far ahead the "later" list looks. */
export const LATER_DAYS = 60;
export const LATER_LIMIT = 6;
/** The week view can be paged this far ahead, which covers the "later" list. */
export const WEEKS_AHEAD = Math.ceil(LATER_DAYS / WEEK_DAYS);
/** The agenda runs from this many days ago to this many days ahead. */
export const AGENDA_BEFORE = 31;
export const AGENDA_AFTER = 183;

interface Stamp { day: string; time: string }

interface Occurrence {
  title: string;
  description?: string;
  allDay: boolean;
  start: Stamp;
  end: Stamp;
  /** the real moment it ends, to tell whether it is over */
  endsAt: number;
  /** part of a daily or weekly series, which the week view already shows each week */
  repeats: boolean;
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

export function addDays(day: string, count: number): string {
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

function toOccurrence(event: ICAL.Event, start: ICAL.Time, end: ICAL.Time, repeats: boolean): Occurrence | null {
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
    repeats,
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
  const addSingle = (event: ICAL.Event) => all.push(toOccurrence(event, event.startDate, event.endDate, false));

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

    const frequency = String((master.getFirstPropertyValue('rrule') as ICAL.Recur | null)?.freq ?? '');
    const repeats = frequency === 'DAILY' || frequency === 'WEEKLY';

    // One week can be moved to an earlier date, so look a while past the end.
    const stopAfter = addDays(lastDay, 60);
    const iterator = event.iterator();
    for (let count = 0; count < 20_000; count += 1) {
      const next = iterator.next();
      if (!next || dayOf(next) > stopAfter) break;
      const { item, startDate, endDate } = event.getOccurrenceDetails(next);
      all.push(toOccurrence(item, startDate, endDate, repeats));
    }
  }

  return all.filter((entry) => entry !== null);
}

const isSunday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay() === 0;

/**
 * The day an entry is listed under: the day it starts, except that a night vigil
 * beginning on Saturday evening and running into Sunday belongs to Sunday.
 */
function homeDay(entry: Occurrence): string {
  const vigil = !entry.allDay && entry.start.time >= '18:00'
    && entry.end.day === addDays(entry.start.day, 1) && entry.end.time > '00:00' && isSunday(entry.end.day);
  return vigil ? entry.end.day : entry.start.day;
}

/** An all-day entry is listed on every day it covers. */
function happensOn(entry: Occurrence, day: string): boolean {
  if (entry.allDay) return entry.start.day <= day && day < entry.end.day;
  return homeDay(entry) === day;
}

// By when it really starts, so a vigil that began on Saturday evening comes first on Sunday.
const order = (entry: Occurrence) => (entry.allDay ? '' : `${entry.start.day} ${entry.start.time}`);
const toEntry = ({ title, description, allDay, start, end }: Occurrence): ProgramEntry => ({
  title,
  description,
  ...(allDay ? {} : { start: start.time, end: end.time }),
});

/**
 * The coming week: the next seven days, each with its entries earliest first,
 * followed by the weeks after it. Today counts until its last service has ended,
 * then the week starts tomorrow. `later` lists single events and monthly ones up
 * to sixty days ahead; the weekly services are left out because the week view
 * already shows them. `agenda` lists every day with something on, from a month
 * ago to about six months ahead, without the descriptions.
 * Returns null when the text is not a calendar.
 */
export function readParishCalendar(ics: string, now = new Date()): ParishCalendarData | null {
  if (!ics.includes('BEGIN:VCALENDAR')) return null;

  const calendar = new ICAL.Component(ICAL.parse(ics));
  for (const zone of calendar.getAllSubcomponents('vtimezone')) ICAL.TimezoneService.register(zone);

  const today = parishStamp(now).day;
  const all = occurrences(calendar, addDays(today, AGENDA_AFTER));
  const on = (day: string) => all.filter((entry) => happensOn(entry, day)).sort((a, b) => order(a).localeCompare(order(b)));

  const timedToday = on(today).filter((entry) => !entry.allDay);
  const first = timedToday.length > 0 && timedToday.every((entry) => entry.endsAt <= now.getTime()) ? addDays(today, 1) : today;

  const daysBetween = (from: string, count: number, describe: (entry: Occurrence) => ProgramEntry): DayProgram[] => {
    const found: DayProgram[] = [];
    for (let offset = 0; offset < count; offset += 1) {
      const date = addDays(from, offset);
      const entries = on(date).map(describe);
      if (entries.length > 0) found.push({ date, entries });
    }
    return found;
  };

  const weeks: CalendarWeek[] = [];
  for (let week = 0; week < WEEKS_AHEAD; week += 1) {
    const from = addDays(first, week * WEEK_DAYS);
    weeks.push({ from, to: addDays(from, WEEK_DAYS - 1), days: daysBetween(from, WEEK_DAYS, toEntry) });
  }
  // Nobody needs to page through empty weeks at the end.
  while (weeks.length > 1 && weeks[weeks.length - 1].days.length === 0) weeks.pop();

  const laterFrom = addDays(first, WEEK_DAYS);
  const laterTo = addDays(first, LATER_DAYS);
  const later = all
    .filter((entry) => !entry.repeats && homeDay(entry) >= laterFrom && homeDay(entry) <= laterTo)
    .sort((a, b) => `${a.start.day} ${a.start.time}`.localeCompare(`${b.start.day} ${b.start.time}`))
    .slice(0, LATER_LIMIT)
    .map((entry) => ({ date: homeDay(entry), ...toEntry(entry) }));

  const agendaFrom = addDays(today, -AGENDA_BEFORE);
  const agenda: CalendarAgenda = {
    from: agendaFrom,
    to: addDays(today, AGENDA_AFTER),
    days: daysBetween(agendaFrom, AGENDA_BEFORE + AGENDA_AFTER + 1, ({ title, allDay, start, end }) => ({
      title,
      ...(allDay ? {} : { start: start.time, end: end.time }),
    })),
  };

  return { days: weeks[0].days, weeks, later, agenda };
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
