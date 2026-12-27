/** load.ts: reads the published Google Sheet for the parish journal at build time. */
import { readSheet } from '../read-sheet';
import { DEFAULT_JOURNAL_IMAGE, parseJournalCsv, type JournalUpdate } from './parse-csv';

export type { JournalUpdate };

async function withAvailableDriveImages(updates: JournalUpdate[]): Promise<JournalUpdate[]> {
  const driveUrls = [...new Set(updates.flatMap((update) => update.data.photos.map((photo) => photo.src)))]
    .filter((src) => src.startsWith('https://drive.usercontent.google.com/download?'));
  const availability = new Map(await Promise.all(driveUrls.map(async (src) => {
    try {
      const response = await fetch(src, { method: 'HEAD', signal: AbortSignal.timeout(10_000) });
      const type = response.headers.get('content-type') ?? '';
      return [src, { picture: response.ok && type.startsWith('image/'), file: response.ok && /^(application|audio|video)\//.test(type) }] as const;
    } catch {
      return [src, { picture: false, file: false }] as const;
    }
  })));

  return updates.map((update) => {
    const files = update.data.photos
      .filter((photo) => availability.get(photo.src)?.file)
      .map((photo) => `https://drive.google.com/file/d/${new URL(photo.src).searchParams.get('id')}/view`);
    const links = [...new Set([...update.data.links, ...files])];
    return {
      ...update,
      data: {
        ...update.data,
        link: links[0],
        links,
        photos: update.data.photos.map((photo) => ({
          ...photo,
          src: availability.get(photo.src)?.picture === false ? DEFAULT_JOURNAL_IMAGE : photo.src,
        })),
      },
    };
  });
}

async function readParishJournal(): Promise<JournalUpdate[]> {
  const sheetUrl = import.meta.env.PARISH_JOURNAL_SHEET_CSV_URL?.trim();

  if (!sheetUrl) return [];

  try {
    const { updates, warnings } = await readSheet(
      sheetUrl, parseJournalCsv, 'The published sheet is missing required journal columns.',
    );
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
