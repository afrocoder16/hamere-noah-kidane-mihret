/** format.ts: how the calendar's times are written on the pages. */
import type { ProgramEntry } from './parse-ics';

/** "06:00" → "6:00 AM" */
export function westernTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

/**
 * One line, "6:00 AM – 9:30 AM", so the start and the end are the same size. An entry with a
 * start and no separate end (a calendar event saved without an end time) shows just its start.
 */
export function timeSpan(entry: Pick<ProgramEntry, 'start' | 'end'>): string {
  if (!entry.start) return 'All day';
  if (!entry.end || entry.end === entry.start) return westernTime(entry.start);
  return `${westernTime(entry.start)} – ${westernTime(entry.end)}`;
}
