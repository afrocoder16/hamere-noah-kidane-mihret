/**
 * board.ts: the dates behind the News & Events board. Which years its picker
 * offers, and which days have services or events.
 * Pure functions only, so they can be tested without a build.
 */
import type { ParishCalendarData, ProgramEntry } from '../calendar/parse-ics.ts';
import { toEthiopic } from '../ethiopic.ts';

/** A sheet date as "2026-12-13". Sheet dates are kept at midnight UTC. */
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);

// Noon, so the day is the same whatever time zone the build runs in.
const atNoon = (day: string) => new Date(`${day}T12:00:00`);

/** A day as the Ethiopian calendar counts it, "2019-04-24", to match by year or month like an ISO day. */
export function ethiopianDay(day: string) {
  const { year, month, day: date } = toEthiopic(atNoon(day));
  return `${year}-${String(month).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
}

export interface PickerYear {
  /** "2026" */
  year: string;
  /** the Ethiopian years it runs across: "2018–19" */
  ethiopian: string;
}

/** Newest first: 2016 to 2030, reaching further if anything is dated outside those years. */
export function pickerYears(days: readonly string[], first = 2016, last = 2030): PickerYear[] {
  const held = days.map((day) => Number(day.slice(0, 4)));
  const from = Math.min(first, ...held);
  const to = Math.max(last, ...held);
  return Array.from({ length: to - from + 1 }, (_, index) => {
    const year = to - index;
    const [start, end] = [`${year}-01-01`, `${year}-12-31`].map((day) => toEthiopic(atNoon(day)).year);
    return { year: String(year), ethiopian: `${start}–${String(end).slice(2)}` };
  });
}

export interface EventDay {
  date: string;
  entries: ProgramEntry[];
}

/**
 * Each day with a service or event, in date order. The agenda reaches furthest
 * back and ahead; the coming weeks also carry the descriptions, so they win.
 */
export function eventDays(calendar: ParishCalendarData | null): EventDay[] {
  if (!calendar) return [];
  const byDate = new Map<string, ProgramEntry[]>();
  for (const day of calendar.agenda.days) byDate.set(day.date, day.entries);
  for (const week of calendar.weeks) {
    for (const day of week.days) byDate.set(day.date, day.entries);
  }
  return [...byDate]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, entries]) => ({ date, entries }));
}
