import { currentPublicImagePath } from './public-images';

const DEFAULT_JOURNAL_IMAGE = '/images/parish/church/hero-church.png';

export interface JournalUpdate {
  id: string;
  data: {
    publicationDate: Date;
    titleAmharic: string;
    titleEnglish: string;
    summaryAmharic?: string;
    summaryEnglish?: string;
    photos: Array<{ src: string; alt: string; caption?: string; position?: string }>;
    facebookUrl?: string;
    pinned: boolean;
  };
}

export interface ParishJournalResult {
  updates: JournalUpdate[];
  source: 'google-sheets' | 'unavailable';
  sheetConfigured: boolean;
}

function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (quoted) {
      if (char === '"' && input[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell.length === 0) {
      quoted = true;
    } else if (char === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && input[i + 1] === '\n') i += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function orderWithFeaturedPost(updates: JournalUpdate[]): JournalUpdate[] {
  const featuredId = [...updates]
    .filter((entry) => entry.data.pinned)
    .sort((a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime())[0]?.id
    ?? updates[0]?.id;
  const marked = updates.map((entry) => ({ ...entry, data: { ...entry.data, pinned: entry.id === featuredId } }));
  return [...marked.filter((entry) => entry.data.pinned), ...marked.filter((entry) => !entry.data.pinned)];
}

function isFacebookPostUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:'
      && (/(^|\.)facebook\.com$/i.test(url.hostname) || /(^|\.)fb\.watch$/i.test(url.hostname));
  } catch {
    return false;
  }
}

function imageSource(value: string): string {
  const source = value.trim();
  if (!source) return DEFAULT_JOURNAL_IMAGE;
  if (/^\/(?:pics|art|images\/(?:parish|heritage))\/.+\.(?:avif|gif|jpe?g|png|svg|webp)(?:\?.*)?$/i.test(source)) {
    return currentPublicImagePath(source);
  }

  // Drive share URLs render an HTML viewer. Its export=view endpoint serves the
  // image bytes for files shared with anyone who has the link.
  try {
    const url = new URL(source);
    if (url.protocol !== 'https:') return DEFAULT_JOURNAL_IMAGE;
    if (/(^|\.)drive\.google\.com$/i.test(url.hostname)) {
      const fileId = url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ?? url.searchParams.get('id');
      return fileId
        ? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=view`
        : DEFAULT_JOURNAL_IMAGE;
    }
    return source;
  } catch {
    return DEFAULT_JOURNAL_IMAGE;
  }
}

function csvUpdates(csv: string): JournalUpdate[] | null {
  const [rawHeaders, ...rows] = parseCsv(csv);
  if (!rawHeaders?.length) return null;

  const headers = rawHeaders.map((header) => header.replace(/^\uFEFF/, '').toLowerCase().replace(/[^a-z0-9]/g, ''));
  const column = (record: string[], ...names: string[]) => {
    const index = names.map((name) => headers.indexOf(name)).find((candidate) => candidate >= 0);
    return index === undefined ? '' : record[index]?.trim() ?? '';
  };
  if (![
    ['publish'], ['date', 'publicationdate'], ['titleamharic'], ['titleenglish'],
    ['summaryamharic'], ['summaryenglish'], ['imageurl', 'photourl'],
    ['facebookposturl', 'facebookurl'], ['pinned'],
  ].every((aliases) => aliases.some((alias) => headers.includes(alias)))) return null;

  const updates: JournalUpdate[] = [];
  for (const [rowIndex, record] of rows.entries()) {
    const titleAmharic = column(record, 'titleamharic');
    const titleEnglish = column(record, 'titleenglish');
    const dateText = column(record, 'date', 'publicationdate');
    const photoUrl = column(record, 'imageurl', 'photourl');
    const facebookLink = column(record, 'facebookposturl', 'facebookurl');
    const publicationDate = new Date(dateText);
    const publish = ['true', 'yes', '1', 'published', 'live'].includes(column(record, 'publish').toLowerCase());
    if (!publish || !(titleAmharic || titleEnglish) || !dateText || Number.isNaN(publicationDate.getTime())) continue;

    updates.push({
      id: column(record, 'id') || `sheet-${rowIndex + 2}`,
      data: {
        publicationDate,
        titleAmharic,
        titleEnglish,
        summaryAmharic: column(record, 'summaryamharic') || undefined,
        summaryEnglish: column(record, 'summaryenglish') || undefined,
        photos: [{
          src: imageSource(photoUrl),
          alt: titleEnglish || titleAmharic,
          position: 'center center',
        }],
        facebookUrl: isFacebookPostUrl(facebookLink) ? facebookLink : undefined,
        pinned: ['true', 'yes', '1', 'pinned'].includes(column(record, 'pinned').toLowerCase()),
      },
    });
  }

  return orderWithFeaturedPost(updates);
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

export async function loadParishJournal(): Promise<ParishJournalResult> {
  const sheetUrl = import.meta.env.PARISH_JOURNAL_SHEET_CSV_URL?.trim();

  if (!sheetUrl) return { updates: [], source: 'unavailable', sheetConfigured: false };

  try {
    const response = await fetch(sheetUrl, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`Google Sheets returned ${response.status}`);
    const updates = csvUpdates(await response.text());
    if (!updates) throw new Error('The published sheet is missing required journal columns.');
    return { updates: await withAvailableDriveImages(updates), source: 'google-sheets', sheetConfigured: true };
  } catch (error) {
    console.warn('[parish journal] Google Sheets could not be read.', error);
    return { updates: [], source: 'unavailable', sheetConfigured: true };
  }
}
