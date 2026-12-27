import { readSheet } from '../read-sheet';
import { parseNoticesCsv, type ParishNotice } from './parse-csv';

const WORKBOOK = 'https://docs.google.com/spreadsheets/d/1digIz3JcwAgjwpW9ANe0vTPDfoCciqSxKGaNc5PlclI/gviz/tq';
// The tab IDs stay the same when an editor renames a month.
const MONTH_TABS = [
  ['November', '77493385'],
  ['December', '0'],
  ['January', '1567449580'],
  ['February', '707909980'],
  ['March', '1187360727'],
  ['April', '2047646439'],
  ['May', '1330635834'],
] as const;

async function readParishNotices(): Promise<ParishNotice[]> {
  const override = import.meta.env.PARISH_NOTICES_SHEET_CSV_URL?.trim();
  const sources = override
    ? [{ url: override, label: 'CSV feed', id: undefined }]
    : MONTH_TABS.map(([label, id]) => {
        const params = new URLSearchParams({ gid: id, range: 'A:H', headers: '1', tqx: 'out:csv' });
        return { url: `${WORKBOOK}?${params}`, label, id };
      });

  try {
    const months = await Promise.all(sources.map(async ({ url, label, id }) => {
      const { notices, warnings } = await readSheet(
        url,
        (csv) => parseNoticesCsv(csv, id),
        `The ${label} notices tab is missing required columns.`,
      );
      for (const warning of warnings) console.warn(`[parish notices, ${label}] ${warning}`);
      return notices;
    }));
    return months.flat().sort((a, b) => b.date.getTime() - a.date.getTime());
  } catch (error) {
    if (process.env.CI) {
      throw new Error('[parish notices] Google Sheets could not be read, so the build stops.', { cause: error });
    }
    console.warn('[parish notices] Google Sheets could not be read.', error);
    return [];
  }
}

let buildRead: Promise<ParishNotice[]> | undefined;

/** Share one snapshot between the Home banner and its destination on News & Events. */
export function loadParishNotices(): Promise<ParishNotice[]> {
  if (import.meta.env.DEV) return readParishNotices();
  return (buildRead ??= readParishNotices());
}
