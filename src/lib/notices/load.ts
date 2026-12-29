import { readSheet } from '../read-sheet';
import { parseNoticesCsv, type ParishNotice } from './parse-csv';

const WORKBOOK = 'https://docs.google.com/spreadsheets/d/1digIz3JcwAgjwpW9ANe0vTPDfoCciqSxKGaNc5PlclI/gviz/tq';
// Every month's notices are rows in the one "Data" tab. Google answers an unknown tab ID with
// the first tab instead of an error, so asking for several tabs can repeat every notice.
const DATA_TAB = '0';

async function readParishNotices(): Promise<ParishNotice[]> {
  const override = import.meta.env.PARISH_NOTICES_SHEET_CSV_URL?.trim();
  const params = new URLSearchParams({ gid: DATA_TAB, range: 'A:H', headers: '1', tqx: 'out:csv' });
  const { url, label, id } = override
    ? { url: override, label: 'CSV feed', id: undefined }
    : { url: `${WORKBOOK}?${params}`, label: 'Data tab', id: DATA_TAB };

  try {
    const { notices, warnings } = await readSheet(
      url,
      (csv) => parseNoticesCsv(csv, id),
      `The notices ${label} is missing required columns.`,
    );
    for (const warning of warnings) console.warn(`[parish notices, ${label}] ${warning}`);
    return notices;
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
