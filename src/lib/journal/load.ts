/** load.ts: reads the published Google Sheet for the parish journal at build time. */
import { DEFAULT_JOURNAL_IMAGE, parseJournalCsv, type JournalUpdate, type ParsedJournal } from './parse-csv';

export type { JournalUpdate };

async function readSheet(sheetUrl: string): Promise<ParsedJournal> {
  // A build gets three tries; the dev server answers at once.
  const delays = import.meta.env.DEV ? [0] : [0, 2_000, 5_000];
  let failure: unknown;

  for (const delay of delays) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    try {
      const response = await fetch(sheetUrl, { signal: AbortSignal.timeout(10_000) });
      if (!response.ok) throw new Error(`Google Sheets returned ${response.status}`);
      const parsed = parseJournalCsv(await response.text());
      if (!parsed) throw new Error('The published sheet is missing required journal columns.');
      return parsed;
    } catch (error) {
      failure = error;
    }
  }

  throw failure;
}

async function withAvailableDriveImages(updates: JournalUpdate[]): Promise<JournalUpdate[]> {
  const driveUrls = [...new Set(updates.flatMap((update) => update.data.photos.map((photo) => photo.src)))]
    .filter((src) => src.startsWith('https://drive.usercontent.google.com/download?'));
  const availability = new Map(await Promise.all(driveUrls.map(async (src) => {
    try {
      const response = await fetch(src, { method: 'HEAD', signal: AbortSignal.timeout(10_000) });
      return [src, response.ok && response.headers.get('content-type')?.startsWith('image/') === true] as const;
    } catch {
      return [src, false] as const;
    }
  })));

  return updates.map((update) => ({
    ...update,
    data: {
      ...update.data,
      photos: update.data.photos.map((photo) => ({
        ...photo,
        src: availability.get(photo.src) === false ? DEFAULT_JOURNAL_IMAGE : photo.src,
      })),
    },
  }));
}

async function readParishJournal(): Promise<JournalUpdate[]> {
  const sheetUrl = import.meta.env.PARISH_JOURNAL_SHEET_CSV_URL?.trim();

  if (!sheetUrl) return [];

  try {
    const { updates, warnings } = await readSheet(sheetUrl);
    for (const warning of warnings) console.warn(`[parish journal] ${warning}`);
    return await withAvailableDriveImages(updates);
  } catch (error) {
    // On the build server a failed read has to stop the deploy. Publishing anyway
    // would replace the live journal with an empty one.
    if (process.env.CI) {
      throw new Error('[parish journal] Google Sheets could not be read, so the build stops and the published site stays as it is.', { cause: error });
    }
    console.warn('[parish journal] Google Sheets could not be read.', error);
    return [];
  }
}

let buildRead: Promise<JournalUpdate[]> | undefined;

/** One read per build, so every page shows the same posts. Dev re-reads each time. */
export function loadParishJournal(): Promise<JournalUpdate[]> {
  if (import.meta.env.DEV) return readParishJournal();
  return (buildRead ??= readParishJournal());
}
