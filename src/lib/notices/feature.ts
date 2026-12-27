import { addDays, PARISH_TIME_ZONE } from '../calendar/parse-ics.ts';
import type { ParishNotice } from './parse-csv.ts';

const FEATURED_WRITERS = new Set(['Priesthood', 'Melake Berhan']);
/** How many parish days a notice stays on Home, its own day included. */
export const FEATURE_DAYS = 3;
const parishDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: PARISH_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** First parish date when the notice should no longer appear on Home. */
export function noticeExpiresOn(date: Date) {
  return addDays(date.toISOString().slice(0, 10), FEATURE_DAYS);
}

/** Every notice that is on Home today, newest first: three parish calendar days, including its date. */
export function liveParishNotices(notices: ParishNotice[], now = new Date()) {
  const today = parishDay.format(now);
  return notices.filter(({ writer, date }) =>
    FEATURED_WRITERS.has(writer) && date.toISOString().slice(0, 10) <= today && today < noticeExpiresOn(date),
  );
}

/** Notices are newest first. The newest live one is the one featured. */
export function featuredParishNotice(notices: ParishNotice[], now = new Date()) {
  return liveParishNotices(notices, now)[0];
}

/** Parish days still left on Home, counting today (1 on the last day). */
export function daysLeftOnHome(date: Date, now = new Date()) {
  const [from, to] = [parishDay.format(now), noticeExpiresOn(date)].map((day) => Date.parse(`${day}T00:00:00Z`));
  return Math.round((to - from) / 86_400_000);
}
