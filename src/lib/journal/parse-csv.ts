/**
 * parse-csv.ts: turns the published Google Sheet into journal posts.
 * Pure functions only, so they can be tested without a build.
 * load.ts does the fetching.
 */

import { describeLink, linksInCell, safeLink } from '../links.ts';
import { parseSheetDate as parseJournalDate, readCsvColumns } from '../sheet-csv.ts';

export { parseJournalDate };

export const DEFAULT_JOURNAL_IMAGE = '/images/parish/church/hero-church.webp';

export interface JournalUpdate {
  id: string;
  data: {
    publicationDate: Date;
    titleAmharic: string;
    titleEnglish: string;
    summaryAmharic?: string;
    summaryEnglish?: string;
    photos: Array<{ src: string; alt: string; caption?: string; position?: string }>;
    /** Where Read more goes on the Home page: the first of the links below. */
    link?: string;
    /** Every link on the row: posts, documents, PDFs and other public pages. */
    links: string[];
    pinned: boolean;
  };
}

export interface ParsedJournal {
  updates: JournalUpdate[];
  /** things an editor should correct in the sheet */
  warnings: string[];
}

/**
 * Newest first. Pinned is an optional column: when it exists, the newest row with it
 * checked leads, and only that row is labelled.
 */
export function orderUpdates(updates: JournalUpdate[]): JournalUpdate[] {
  // Reversed first, so that on equal dates the row added later comes first.
  const newestFirst = [...updates]
    .reverse()
    .sort((a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime());
  const lead = newestFirst.find((entry) => entry.data.pinned);
  const marked = newestFirst.map((entry) => ({ ...entry, data: { ...entry.data, pinned: entry === lead } }));
  return [...marked.filter((entry) => entry.data.pinned), ...marked.filter((entry) => !entry.data.pinned)];
}

/** The photo a filled-in cell points to, or null when it cannot load anything. */
export function imageSource(value: string): string | null {
  const source = value.trim();
  if (/^\/images\/(?:parish|heritage)\/.+\.(?:avif|gif|jpe?g|png|svg|webp)(?:\?.*)?$/i.test(source)) {
    return source;
  }

  // Drive share URLs render an HTML viewer. Its export=view endpoint serves the
  // image bytes for files shared with anyone who has the link.
  try {
    const url = new URL(source);
    if (url.protocol !== 'https:') return null;
    if (/(^|\.)drive\.google\.com$/i.test(url.hostname)) {
      const fileId = url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ?? url.searchParams.get('id');
      return fileId
        ? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=view`
        : null;
    }
    return source;
  } catch {
    return null;
  }
}

/** Returns null when the text is not the journal sheet (a required column is missing). */
export function parseJournalCsv(csv: string): ParsedJournal | null {
  const { headers, rows, column } = readCsvColumns(csv);
  // Publish, Pinned and the two link columns are optional, and so is any column a
  // Google Form adds, such as Timestamp: columns are found by their heading.
  if (![
    ['date', 'publicationdate'], ['titleamharic'], ['titleenglish'],
    ['summaryamharic'], ['summaryenglish'], ['imageurl', 'photourl'],
  ].every((aliases) => aliases.some((alias) => headers.includes(alias)))) return null;

  // With a Publish column, only ticked rows are shown. Without one, every row is.
  const hasPublishColumn = headers.includes('publish');

  const updates: JournalUpdate[] = [];
  const warnings: string[] = [];
  for (const [rowIndex, record] of rows.entries()) {
    if (record.every((cell) => !cell.trim())) continue;
    if (hasPublishColumn && !['true', 'yes', '1', 'published', 'live'].includes(column(record, 'publish').toLowerCase())) continue;

    const row = `Sheet row ${rowIndex + 2}`;
    const titleAmharic = column(record, 'titleamharic');
    const titleEnglish = column(record, 'titleenglish');
    const dateText = column(record, 'date', 'publicationdate');
    const publicationDate = parseJournalDate(dateText);
    if (!(titleAmharic || titleEnglish)) {
      warnings.push(`${row} is not shown: it has no title.`);
      continue;
    }
    if (!publicationDate) {
      warnings.push(`${row} is not shown: "${dateText}" is not a date. Use YYYY-MM-DD.`);
      continue;
    }

    const photoCell = column(record, 'imageurl', 'photourl');
    // A PDF or document put in the image cell is shared as a link, not drawn as a photo.
    const imageLink = safeLink(photoCell);
    const misplaced = imageLink && !['web', 'image', 'drive'].includes(describeLink(imageLink).kind) ? imageLink : undefined;
    const photo = photoCell && !misplaced ? imageSource(photoCell) : null;
    if (photoCell && !misplaced && !photo) {
      warnings.push(`${row}: Image URL "${photoCell}" is not a link or site path, so the default photo is used.`);
    }

    // Every link is kept. The Google post link comes first, because a Google Doc
    // is usually the full version of what was posted on Facebook.
    const cells = linksInCell([
      column(record, 'googleposturl', 'googledocurl'),
      column(record, 'facebookposturl', 'facebookurl'),
    ].join('\n'));
    for (const value of cells.bad) {
      warnings.push(`${row}: "${value}" is not a secure (https) link, so it is ignored.`);
    }
    const links = [...new Set([...cells.links, ...(misplaced ? [misplaced] : [])])];

    updates.push({
      id: column(record, 'id') || `sheet-${rowIndex + 2}`,
      data: {
        publicationDate,
        titleAmharic,
        titleEnglish,
        summaryAmharic: column(record, 'summaryamharic') || undefined,
        summaryEnglish: column(record, 'summaryenglish') || undefined,
        photos: [{
          src: photo ?? DEFAULT_JOURNAL_IMAGE,
          alt: titleEnglish || titleAmharic,
          position: 'center center',
        }],
        link: links[0],
        links,
        pinned: ['true', 'yes', '1', 'pinned'].includes(column(record, 'pinned').toLowerCase()),
      },
    });
  }

  return { updates: orderUpdates(updates), warnings };
}
