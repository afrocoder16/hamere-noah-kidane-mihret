import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_JOURNAL_IMAGE, imageSource, parseJournalCsv, parseJournalDate } from '../src/lib/journal/parse-csv.ts';

// The sheet as the parish keeps it: no Publish or Pinned columns, two link columns.
const HEADER = 'Date,Title (Amharic),Title (English),Summary (Amharic),Summary (English),Image URL,Facebook Post URL,Google Post URL';
const row = (date: string, title: string, { image = '', facebook = '', google = '' } = {}) =>
  `"${date}",,${title},,,${image},${facebook},${google}`;
const parse = (...rows: string[]) => parseJournalCsv([HEADER, ...rows].join('\r\n'))!;
const titles = (...rows: string[]) => parse(...rows).updates.map((u) => u.data.titleEnglish);

// The earlier layout, with Publish and Pinned ticks, keeps working.
const TICKED_HEADER = 'Publish,Date,Title (Amharic),Title (English),Summary (Amharic),Summary (English),Image URL,Facebook Post URL,Pinned';
const tickedRow = (date: string, title: string, { publish = 'TRUE', pinned = 'FALSE' } = {}) =>
  `${publish},"${date}",,${title},,,,,${pinned}`;
const parseTicked = (...rows: string[]) => parseJournalCsv([TICKED_HEADER, ...rows].join('\r\n'))!;

test('every row is kept, newest first, whatever the sheet order', () => {
  assert.deepEqual(
    titles(row('2026-09-08', 'a'), row('2026-09-17', 'b'), row('2026-09-10', 'c'), row('2026-09-24', 'd')),
    ['d', 'b', 'c', 'a'],
  );
});

test('with no Publish column every row is shown, and nothing is labelled pinned', () => {
  const { updates, warnings } = parse(row('2026-05-01', 'a'), row('2026-06-01', 'b'));
  assert.equal(updates.length, 2);
  assert.equal(updates.some((u) => u.data.pinned), false);
  assert.deepEqual(warnings, []);
});

test('columns a Google Form adds, such as Timestamp, are ignored', () => {
  const csv = ['Timestamp,Email Address,' + HEADER, '9/8/2026 10:00:00,someone@example.org,"9/8/2026",,Parish run,,,,,'].join('\r\n');
  const parsed = parseJournalCsv(csv)!;
  assert.deepEqual(parsed.updates.map((u) => u.data.titleEnglish), ['Parish run']);
  assert.equal(parsed.updates[0].data.publicationDate.toISOString(), '2026-09-08T00:00:00.000Z');
});

test('the earlier layout: only ticked rows are shown, and the newest pinned row leads', () => {
  const { updates } = parseTicked(
    tickedRow('2026-01-01', 'old pin', { pinned: 'TRUE' }),
    tickedRow('2026-03-01', 'new pin', { pinned: 'TRUE' }),
    tickedRow('2026-05-01', 'latest'),
    tickedRow('2026-09-30', 'draft', { publish: 'FALSE' }),
  );
  assert.deepEqual(updates.map((u) => [u.data.titleEnglish, u.data.pinned]), [['new pin', true], ['latest', false], ['old pin', false]]);
});

test('Read more goes to the Facebook or Google link, and the Google link comes first', () => {
  const facebook = 'https://www.facebook.com/share/p/1P9vLACKL7/';
  const doc = 'https://docs.google.com/document/d/abc123/pub';
  const link = (...rows: string[]) => parse(...rows).updates[0].data.link;
  assert.equal(link(row('2026-09-08', 'a', { facebook })), facebook);
  assert.equal(link(row('2026-09-08', 'a', { google: doc })), doc);
  assert.equal(link(row('2026-09-08', 'a', { facebook, google: doc })), doc);
  assert.equal(link(row('2026-09-08', 'a')), undefined);
});

test('a link that is not secure is ignored and reported', () => {
  const { updates, warnings } = parse(
    row('2026-09-09', 'b', { google: 'javascript:alert(1)' }),
    row('2026-09-10', 'c', { facebook: 'http://www.facebook.com/post' }),
  );
  assert.deepEqual(updates.map((u) => u.data.link), [undefined, undefined]);
  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /Sheet row 2: "javascript:alert\(1\)" is not a secure \(https\) link/);
});

test('every secure link is kept: both columns, several in a cell, and any website', () => {
  const pdf = 'https://example.org/bulletin.pdf';
  const drive = 'https://drive.google.com/file/d/abc123/view';
  const facebook = 'https://www.facebook.com/share/p/1P9vLACKL7/';
  const { updates, warnings } = parse(row('2026-09-08', 'a', { google: `${pdf} ${drive}`, facebook }));
  assert.deepEqual(updates[0].data.links, [pdf, drive, facebook]);
  assert.equal(updates[0].data.link, pdf);
  assert.deepEqual(warnings, []);
});

test('a PDF put in the image cell becomes a link, and the default photo is used', () => {
  const pdf = 'https://example.org/program.pdf';
  const { updates, warnings } = parse(row('2026-09-08', 'a', { image: pdf }));
  assert.deepEqual(updates[0].data.links, [pdf]);
  assert.equal(updates[0].data.photos[0].src, DEFAULT_JOURNAL_IMAGE);
  assert.deepEqual(warnings, []);
});

test('on the same date the row added later comes first', () => {
  assert.deepEqual(titles(row('2026-05-01', 'first'), row('2026-05-01', 'second')), ['second', 'first']);
});

test('the date formats editors use all mean the same calendar day', () => {
  for (const text of ['2026-10-05', 'Oct 5, 2026', '10/5/2026', 'October 5, 2026']) {
    assert.equal(parseJournalDate(text)?.toISOString(), '2026-10-05T00:00:00.000Z', text);
  }
  for (const text of ['', 'soon', '2026-13-01', '2026-02-30']) assert.equal(parseJournalDate(text), null, text);
});

test('rows an editor needs to fix are reported', () => {
  const { updates, warnings } = parse(
    row('2026-09-17', 'bare file name', { image: '830179270_n.jpg' }),
    row('someday', 'bad date'),
  );
  assert.equal(updates.length, 1);
  assert.equal(updates[0].data.photos[0].src, DEFAULT_JOURNAL_IMAGE);
  assert.match(warnings.join('\n'), /Sheet row 2: Image URL "830179270_n\.jpg"/);
  assert.match(warnings.join('\n'), /Sheet row 3 is not shown/);
});

test('blank rows keep later row numbers right and are not reported', () => {
  const { warnings } = parse(row('2026-09-17', 'a'), '', ',,,,,,,', row('bad', 'b'));
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /Sheet row 5 /);
});

test('a row with a photo but no title is reported, not shown', () => {
  const { updates, warnings } = parse(row('2026-09-17', 'a'), ',,,,,https://drive.google.com/file/d/abc/view,,');
  assert.equal(updates.length, 1);
  assert.match(warnings[0], /Sheet row 3 is not shown: it has no title/);
});

test('a page that is not the journal sheet is rejected', () => {
  assert.equal(parseJournalCsv('<!doctype html><title>Sign in</title>'), null);
  assert.equal(parseJournalCsv(''), null);
});

test('Drive share links become image links', () => {
  assert.equal(
    imageSource('https://drive.google.com/file/d/abc123/view?usp=sharing'),
    'https://drive.usercontent.google.com/download?id=abc123&export=view',
  );
  // What a Google Form's photo upload leaves in the sheet.
  assert.equal(
    imageSource('https://drive.google.com/open?id=abc123'),
    'https://drive.usercontent.google.com/download?id=abc123&export=view',
  );
  assert.equal(imageSource('http://example.org/a.jpg'), null);
});

test('a site image path is used as typed, and other site paths are refused', () => {
  assert.equal(imageSource('/images/parish/church/nave.webp'), '/images/parish/church/nave.webp');
  assert.equal(imageSource('/pics/running.jpg'), null);
  assert.equal(imageSource('/documents/report.pdf'), null);
});
