/**
 * The words that say how long the Home notice stays up. This file imports nothing, so the Home
 * page's script can use it in the browser as well as the build.
 */

/** Whole days from one YYYY-MM-DD to another. */
export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** "2 days left", and "Last day" on the final one. Plain digits in both languages. */
export function daysLeftText(left: number) {
  return left <= 1
    ? { en: 'Last day', am: 'የመጨረሻ ቀን' }
    : { en: `${left} days left`, am: `ቀሪ ${left} ቀናት` };
}
