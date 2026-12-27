import { createHash } from 'node:crypto';
import { linksInCell } from '../links.ts';
import { parseSheetDate, readCsvColumns } from '../sheet-csv.ts';

export interface ParishNotice {
  id: string;
  date: Date;
  writer: string;
  titleEnglish: string;
  titleAmharic: string;
  bodyEnglish: string;
  bodyAmharic: string;
  /** the first link in the URL cell */
  url?: string;
  /** every link in the URL cell */
  links?: string[];
}

const REQUIRED_COLUMNS = [
  ['date'], ['titleenglish'], ['titleamharic'],
  ['summaryenglish', 'bodyenglish'], ['summaryamharic', 'bodyamharic'],
];

const WRITERS: Record<string, string> = {
  priesthood: 'Priesthood',
  melakeberhan: 'Melake Berhan',
  sebekagubaye: 'Sebeka Gubaye',
  sebekagubae: 'Sebeka Gubaye',
};

/** Every row with a date and title in a public notices tab is ready to display. */
export function parseNoticesCsv(csv: string, tabId?: string) {
  const { headers, rows, column } = readCsvColumns(csv);
  if (headers.every((header) => !header) && rows.every((row) => row.every((cell) => !cell))) {
    return { notices: [], warnings: [] };
  }
  if (!REQUIRED_COLUMNS.every((aliases) => aliases.some((name) => headers.includes(name)))) return null;

  const notices: ParishNotice[] = [];
  const warnings: string[] = [];
  const idCounts = new Map<string, number>();
  for (const [index, row] of rows.entries()) {
    if (row.every((cell) => !cell)) continue;

    const titleEnglish = column(row, 'titleenglish');
    const titleAmharic = column(row, 'titleamharic');
    const date = parseSheetDate(column(row, 'date'));
    if (!date || !(titleEnglish || titleAmharic)) {
      warnings.push(`Public sheet row ${index + 2} was skipped. Enter a valid date and a title in at least one language.`);
      continue;
    }

    const writerCell = column(row, 'writer');
    const writerKey = writerCell.toLowerCase().replace(/[\s_-]+/g, '');
    const writer = Object.hasOwn(WRITERS, writerKey) ? WRITERS[writerKey] : writerCell;
    // Keep links distinct across tabs and stable when an editor changes the notice text.
    const identity = [date, writer, titleEnglish, titleAmharic];
    if (tabId) identity.push(tabId);
    const key = createHash('sha256').update(JSON.stringify(identity)).digest('hex').slice(0, 12);
    const count = (idCounts.get(key) ?? 0) + 1;
    idCounts.set(key, count);
    const id = count === 1 ? `notice-${key}` : `notice-${key}-${count}`;

    const { links, bad } = linksInCell(column(row, 'url'));
    if (bad.length > 0) warnings.push(`Public sheet row ${index + 2} has an invalid URL. Use a public HTTPS link.`);

    notices.push({
      id, date, writer, titleEnglish, titleAmharic,
      bodyEnglish: column(row, 'summaryenglish', 'bodyenglish'),
      bodyAmharic: column(row, 'summaryamharic', 'bodyamharic'),
      url: links[0],
      links,
    });
  }

  return {
    notices: notices.reverse().sort((a, b) => b.date.getTime() - a.date.getTime()),
    warnings,
  };
}
