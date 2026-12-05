import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { DEFAULT_JOURNAL_IMAGE, imageSource, parseJournalCsv, parseJournalDate } from '../src/lib/journal-csv.ts';
import { currentPublicImagePath } from '../src/lib/public-images.ts';

const HEADER = 'Publish,Date,Title (Amharic),Title (English),Summary (Amharic),Summary (English),Image URL,Facebook Post URL,Pinned';
const row = (date: string, title: string, { publish = 'TRUE', image = '', pinned = 'FALSE' } = {}) =>
  `${publish},"${date}",,${title},,,${image},,${pinned}`;
const parse = (...rows: string[]) => parseJournalCsv([HEADER, ...rows].join('\r\n'))!;
const titles = (...rows: string[]) => parse(...rows).updates.map((u) => u.data.titleEnglish);

test('every published row is kept, newest first, whatever the sheet order', () => {
  assert.deepEqual(
    titles(row('2026-09-08', 'a'), row('2026-09-17', 'b'), row('2026-09-10', 'c'), row('2026-09-24', 'd'), row('2026-09-30', 'draft', { publish: 'FALSE' })),
    ['d', 'b', 'c', 'a'],
  );
});

test('the newest pinned row leads, and only it is labelled', () => {
  const { updates } = parse(
    row('2026-01-01', 'old pin', { pinned: 'TRUE' }),
    row('2026-03-01', 'new pin', { pinned: 'TRUE' }),
    row('2026-05-01', 'latest'),
  );
  assert.deepEqual(updates.map((u) => [u.data.titleEnglish, u.data.pinned]), [['new pin', true], ['latest', false], ['old pin', false]]);
});

test('with nothing pinned, nothing is labelled', () => {
  assert.equal(parse(row('2026-05-01', 'a'), row('2026-06-01', 'b')).updates.some((u) => u.data.pinned), false);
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

test('blank rows keep later row numbers right', () => {
  assert.match(parse(row('2026-09-17', 'a'), '', row('bad', 'b')).warnings[0], /Sheet row 4 /);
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
  assert.equal(imageSource('http://example.org/a.jpg'), null);
});

test('older image paths in the sheet still reach a real file', () => {
  for (const old of [
    '/pics/hero-church.png',
    '/images/parish/church/hero-church.png',
    '/images/parish/church/church1.png',
    '/pics/kidane_meheret-new.jpg',
    '/images/parish/decorative/angels%20winged%20cherub%20faces-Photoroom.png',
    '/pics/running.jpg',
    '/art/gondar-wall.jpg',
    DEFAULT_JOURNAL_IMAGE,
  ]) {
    const current = currentPublicImagePath(old);
    assert.ok(existsSync(`public${decodeURIComponent(current)}`), `${old} -> ${current}`);
  }
});
