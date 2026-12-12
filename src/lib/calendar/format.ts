/** format.ts: how the calendar's times are written on the pages. */
import type { ProgramEntry } from './parse-ics';

/** "06:00" → "6:00 AM" */
export function westernTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

/** One line, "6:00 AM – 9:30 AM", so the start and the end are the same size. */
export function timeSpan(entry: Pick<ProgramEntry, 'start' | 'end'>): string {
  return entry.start && entry.end ? `${westernTime(entry.start)} – ${westernTime(entry.end)}` : 'All day';
}
