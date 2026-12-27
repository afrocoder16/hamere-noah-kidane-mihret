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
export function parseSheetDate(text: string): Date | null {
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

export function readCsvColumns(csv: string) {
  const [rawHeaders, ...rows] = parseCsv(csv);
  const headers = rawHeaders.map((header) => header.replace(/^\uFEFF/, '').toLowerCase().replace(/[^a-z0-9]/g, ''));
  const column = (record: string[], ...names: string[]) => {
    const index = names.map((name) => headers.indexOf(name)).find((candidate) => candidate >= 0);
    return index === undefined ? '' : record[index]?.trim() ?? '';
  };
  return { headers, rows, column };
}
