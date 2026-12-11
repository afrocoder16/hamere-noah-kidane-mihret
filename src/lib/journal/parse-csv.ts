/**
 * parse-csv.ts: turns the published Google Sheet into journal posts.
 * Pure functions only, so they can be tested without a build.
 * load.ts does the fetching.
 */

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
    /** Where Read more goes: a Facebook post or a Google Doc. */
    link?: string;
    pinned: boolean;
  };
}

export interface ParsedJournal {
  updates: JournalUpdate[];
  /** things an editor should correct in the sheet */
  warnings: string[];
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
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  row.push(cell.trim());
  rows.push(row);
  return rows;
}

/**
 * Sheets hands dates back as they were typed or formatted: 2026-09-08, 9/8/2026
 * and "Oct 5, 2026" all occur. Only the calendar day matters, so it is pinned to
 * midnight UTC and reads the same in every time zone.
 */
export function parseJournalDate(text: string): Date | null {
  const value = text.trim();
  if (!/\d{4}/.test(value)) return null;

  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value);
  if (iso) {
    const [year, month, day] = iso.slice(1).map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
  }

  const local = new Date(value);
  if (Number.isNaN(local.getTime())) return null;
  return new Date(Date.UTC(local.getFullYear(), local.getMonth(), local.getDate()));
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

/** A link a post may point to: a Facebook post, or a Google Doc, Drive file or Site. */
export function isPostLink(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:'
      && /(^|\.)(facebook\.com|fb\.watch|docs\.google\.com|drive\.google\.com|sites\.google\.com)$/i.test(url.hostname);
  } catch {
    return false;
  }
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
  const [rawHeaders, ...rows] = parseCsv(csv);
  const headers = rawHeaders.map((header) => header.replace(/^﻿/, '').toLowerCase().replace(/[^a-z0-9]/g, ''));
  const column = (record: string[], ...names: string[]) => {
    const index = names.map((name) => headers.indexOf(name)).find((candidate) => candidate >= 0);
    return index === undefined ? '' : record[index]?.trim() ?? '';
  };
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
    const photo = photoCell ? imageSource(photoCell) : null;
    if (photoCell && !photo) {
      warnings.push(`${row}: Image URL "${photoCell}" is not a link or site path, so the default photo is used.`);
    }

    // A post has one Read more link. The Google post link comes first, because a
    // Google Doc is usually the full version of what was posted on Facebook.
    const linkCells = [
      column(record, 'googleposturl', 'googledocurl'),
      column(record, 'facebookposturl', 'facebookurl'),
    ].filter(Boolean);
    for (const cell of linkCells.filter((value) => !isPostLink(value))) {
      warnings.push(`${row}: "${cell}" is not a Facebook or Google link, so it is ignored.`);
    }
    const link = linkCells.find(isPostLink)?.trim();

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
        link,
        pinned: ['true', 'yes', '1', 'pinned'].includes(column(record, 'pinned').toLowerCase()),
      },
    });
  }

  return { updates: orderUpdates(updates), warnings };
}
