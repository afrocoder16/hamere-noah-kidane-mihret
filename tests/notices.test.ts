import assert from 'node:assert/strict';
import test from 'node:test';
import { parseNoticesCsv } from '../src/lib/notices/parse-csv.ts';
import { daysLeftOnHome, featuredParishNotice, liveParishNotices } from '../src/lib/notices/feature.ts';
import { daysBetween, daysLeftText } from '../src/lib/notices/days-left.ts';

const headings = 'Date,Title (English),Title (Amharic),Body (English),Body (Amharic),URL';

test('every completed notice is visible, newest first, even if an old Publish column is unchecked', () => {
  const result = parseNoticesCsv([
    'Publish,' + headings,
    'TRUE,2026-12-14,Earlier notice,,,,',
    'FALSE,2026-12-17,Newest notice,,,,',
    ',2026-12-16,,ማስታወቂያ,"Line 1, with comma\nLine 2",,https://docs.google.com/document/d/example/edit',
    ',2026-12-16,Later row,,,,',
  ].join('\n'));
  assert.ok(result);
  assert.deepEqual(result.notices.map((notice) => notice.titleEnglish || notice.titleAmharic), [
    'Newest notice', 'Later row', 'ማስታወቂያ', 'Earlier notice',
  ]);
  assert.equal(result.notices[2].bodyEnglish, 'Line 1, with comma\nLine 2');
  assert.equal(result.notices[2].url, 'https://docs.google.com/document/d/example/edit');
  assert.deepEqual(result.warnings, []);
});

test('a bad date or missing title skips a notice; a bad link only drops the link', () => {
  const result = parseNoticesCsv([
    headings,
    '2026-02-31,Invalid date,,,,',
    '2026-12-14,,,Without a title,,',
    '2026-12-14,Keep the notice,,,,javascript:alert(1)',
  ].join('\n'));
  assert.ok(result);
  assert.deepEqual(result.notices.map((notice) => [notice.titleEnglish, notice.url]), [['Keep the notice', undefined]]);
  assert.deepEqual(result.warnings.map((warning) => warning.match(/row \d+/)?.[0]), ['row 2', 'row 3', 'row 4']);
});

test('empty notices tabs are valid and unexpected sheets are rejected', () => {
  assert.deepEqual(parseNoticesCsv(headings), { notices: [], warnings: [] });
  assert.deepEqual(parseNoticesCsv('"","",""'), { notices: [], warnings: [] });
  assert.equal(parseNoticesCsv(headings.replace('Date,', '')), null);
  assert.equal(parseNoticesCsv('<!doctype html>'), null);
});

const monthlyHeadings = 'Date,writer,Title (Amharic),Title (English),Summary (Amharic),Summary (English),URL';

test('the month tab keeps the author and summary and links stay stable when the summary changes', () => {
  const tab = [
    monthlyHeadings,
    '12/17/2026,sebeka_Gubaye,,Council report,,Full summary,',
    '12/16/2026, Melake   Berhan ,,Christmas notice,,Read this,',
  ].join('\n');
  const result = parseNoticesCsv(tab, '0');
  const revised = parseNoticesCsv(tab.replace('Read this', 'Updated summary'), '0');
  const otherTab = parseNoticesCsv(tab, '42');
  assert.ok(result && revised && otherTab);
  assert.deepEqual(result.notices.map(({ writer, bodyEnglish }) => [writer, bodyEnglish]), [
    ['Sebeka Gubaye', 'Full summary'],
    ['Melake Berhan', 'Read this'],
  ]);
  assert.equal(result.notices[1].id, revised.notices[1].id);
  assert.notEqual(result.notices[0].id, result.notices[1].id);
  assert.notEqual(result.notices[0].id, otherTab.notices[0].id);
});

test('the latest clergy notice appears on Home on its date and council notices stay in the archive', () => {
  const result = parseNoticesCsv([
    monthlyHeadings,
    '12/24/2026,Melake Berhan,,Notice 3,,,',
    '12/24/2026,sebeka_Gubaye,,Council notice,,,',
    '12/24/2026,Unrecognized writer,,Other notice,,,',
    '12/23/2026,Priesthood,,Priesthood notice,,,',
    '12/22/2026,Melake Berhan,,Earlier notice,,,',
  ].join('\n'));
  assert.ok(result);
  assert.equal(result.notices.length, 5);
  assert.equal(featuredParishNotice(result.notices, new Date('2026-12-24T05:59:59Z'))?.titleEnglish, 'Priesthood notice');
  assert.equal(featuredParishNotice(result.notices, new Date('2026-12-24T06:00:00Z'))?.titleEnglish, 'Notice 3');
});

test('the December 24 notice expires after December 26 in Sioux Falls and stays in News & Events', () => {
  const result = parseNoticesCsv([
    monthlyHeadings,
    '12/24/2026,Melake Berhan,,Parish notice,,,',
    '12/26/2026,sebeka_Gubaye,,Council notice,,,',
  ].join('\n'));
  assert.ok(result);
  assert.equal(featuredParishNotice(result.notices, new Date('2026-12-27T05:59:59Z'))?.titleEnglish, 'Parish notice');
  assert.equal(featuredParishNotice(result.notices, new Date('2026-12-27T06:00:00Z')), undefined);
  assert.equal(result.notices.length, 2);
});

test('Home counts the clergy notices still live and the parish days each has left', () => {
  const result = parseNoticesCsv([
    monthlyHeadings,
    '12/24/2026,Melake Berhan,,Notice 3,,,',
    '12/24/2026,sebeka_Gubaye,,Council notice,,,',
    '12/23/2026,Priesthood,,Priesthood notice,,,',
    '12/22/2026,Melake Berhan,,Earlier notice,,,',
    '12/21/2026,Priesthood,,Too old,,,',
  ].join('\n'));
  assert.ok(result);
  const noon = new Date('2026-12-24T18:00:00Z');
  const live = liveParishNotices(result.notices, noon);
  assert.deepEqual(live.map((notice) => notice.titleEnglish), ['Notice 3', 'Priesthood notice', 'Earlier notice']);
  assert.deepEqual(live.map((notice) => daysLeftOnHome(notice.date, noon)), [3, 2, 1]);
  // the last day is 1; the next parish day it has gone
  assert.equal(liveParishNotices(result.notices, new Date('2026-12-25T06:00:00Z')).length, 2);
});

test('the Home notice says how many days it has left, and "Last day" on the final one', () => {
  assert.deepEqual(daysLeftText(3), { en: '3 days left', am: 'ቀሪ 3 ቀናት' });
  assert.deepEqual(daysLeftText(2), { en: '2 days left', am: 'ቀሪ 2 ቀናት' });
  assert.deepEqual(daysLeftText(1), { en: 'Last day', am: 'የመጨረሻ ቀን' });
  assert.equal(daysBetween('2026-12-25', '2026-12-28'), 3);
  assert.equal(daysBetween('2026-12-27', '2026-12-28'), 1);
  // across a month and a year
  assert.equal(daysBetween('2026-12-30', '2027-01-02'), 3);
});
