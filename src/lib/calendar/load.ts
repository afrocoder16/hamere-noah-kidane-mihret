/** load.ts: reads the parish's public Google Calendar at build time. */
import { readSundayProgram, type SundayProgramData } from './parse-ics';

async function readFeed(feedUrl: string): Promise<SundayProgramData> {
  // A build gets three tries; the dev server answers at once.
  const delays = import.meta.env.DEV ? [0] : [0, 2_000, 5_000];
  let failure: unknown;

  for (const delay of delays) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    try {
      const response = await fetch(feedUrl, { signal: AbortSignal.timeout(10_000) });
      if (!response.ok) throw new Error(`Google Calendar returned ${response.status}`);
      const program = readSundayProgram(await response.text());
      if (!program) throw new Error('The address did not return a calendar. Use the public address in iCal format.');
      return program;
    } catch (error) {
      failure = error;
    }
  }

  throw failure;
}

/** The coming Sunday from the calendar, or null when no calendar is connected. */
export async function loadSundayProgram(): Promise<SundayProgramData | null> {
  const feedUrl = import.meta.env.PARISH_CALENDAR_ICS_URL?.trim();

  if (!feedUrl) return null;

  try {
    return await readFeed(feedUrl.replace(/^webcal:/i, 'https:'));
  } catch (error) {
    // On the build server a failed read has to stop the deploy. Publishing anyway
    // could put the wrong times on the live site.
    if (process.env.CI) {
      throw new Error('[parish calendar] Google Calendar could not be read, so the build stops and the published site stays as it is.', { cause: error });
    }
    console.warn('[parish calendar] Google Calendar could not be read.', error);
    return null;
  }
}
