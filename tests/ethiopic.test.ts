import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  countdownLabel, daysUntil, fasika, fastStatus, fixedFeasts, fromEthiopic, isEthiopicLeap, nextFeast, toEthiopic,
} from '../src/lib/ethiopic.ts';

const day = (y: number, m: number, d: number, hour = 0) => new Date(y, m - 1, d, hour);
const same = (actual: Date, expected: Date) => assert.equal(actual.toDateString(), expected.toDateString());
const feast = (ethYear: number, tr: string) => fixedFeasts(ethYear).find((o) => o.tr === tr)!.date;

test('New Year and Easter fall on their known Gregorian dates', () => {
  same(fromEthiopic({ year: 2016, month: 1, day: 1 }), day(2023, 9, 12));
  same(fromEthiopic({ year: 2019, month: 1, day: 1 }), day(2026, 9, 11));
  same(fasika(2024), day(2024, 5, 5));
  same(fasika(2025), day(2025, 4, 20));
  same(fasika(2026), day(2026, 4, 12));
  same(fasika(2027), day(2027, 5, 2));
});

test('dates survive the round trip through the Ethiopian calendar', () => {
  for (const date = day(2000, 1, 1); date.getFullYear() < 2060; date.setDate(date.getDate() + 1)) {
    same(fromEthiopic(toEthiopic(date)), date);
  }
});

test('Genna is January 7 every year, including after a six-day Pagume', () => {
  for (let ethYear = 2014; ethYear <= 2040; ethYear += 1) {
    const genna = feast(ethYear, 'Ledet · Genna');
    assert.deepEqual([genna.getMonth() + 1, genna.getDate()], [1, 7], `Ethiopian year ${ethYear}`);
  }
});

test('Genna and Timket are never fast days', () => {
  for (let ethYear = 2014; ethYear <= 2040; ethYear += 1) {
    for (const tr of ['Ledet · Genna', 'Timket']) {
      assert.equal(fastStatus(feast(ethYear, tr)).fasting, false, `${tr} ${ethYear}`);
    }
  }
});

test('Advent runs to the eve of Genna, and the eve of Timket is Gahad', () => {
  assert.equal(fastStatus(day(2027, 1, 6)).tr, 'Tsome Nebiyat');
  assert.equal(fastStatus(day(2028, 1, 6)).tr, 'Tsome Nebiyat');
  assert.equal(fastStatus(day(2028, 1, 7)).fasting, false);
  assert.equal(fastStatus(day(2027, 1, 18)).tr, 'Tsome Gahad');
});

test('the weekly fast still applies on an ordinary Wednesday', () => {
  assert.equal(fastStatus(day(2027, 1, 13)).tr, 'Tsome Dihnet');
});

test('fixed feasts that were corrected sit on their days', () => {
  same(feast(2019, 'Medhane Alem'), fromEthiopic({ year: 2019, month: 7, day: 27 }));
  assert.equal(fixedFeasts(2019).find((o) => o.tr === 'Kidus Yohannes')!.en, 'Birth of St John the Baptist');
});

test('the countdown counts calendar days at any hour', () => {
  for (const hour of [0, 11, 13, 23]) {
    assert.equal(daysUntil(day(2027, 1, 7), day(2026, 12, 9, hour)), 29, `hour ${hour}`);
    assert.equal(daysUntil(day(2027, 1, 7), day(2027, 1, 6, hour)), 1, `eve, hour ${hour}`);
  }
  assert.equal(countdownLabel(0), 'today');
  assert.equal(countdownLabel(1), 'tomorrow');
  assert.equal(countdownLabel(29), 'in 29 days');
});

test('the next feast is never a fast', () => {
  // after Cana the Fast of Nineveh comes first, but it is not a feast
  assert.equal(nextFeast(day(2027, 1, 21))!.kind === 'feast' || nextFeast(day(2027, 1, 21))!.kind === 'patronal', true);
  assert.notEqual(nextFeast(day(2027, 1, 21))!.tr, 'Tsome Nenewe');
  assert.equal(nextFeast(day(2027, 1, 7, 15))!.tr, 'Ledet · Genna');
});

test('every Ethiopian month runs into the next, and Pagume has the days the calendar page draws', () => {
  for (let year = 2010; year <= 2045; year += 1) {
    const pagume = isEthiopicLeap(year) ? 6 : 5;
    // the last day of Pagume is followed by New Year, and one day more would not be Pagume
    const last = fromEthiopic({ year, month: 13, day: pagume });
    const after = new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1);
    assert.deepEqual(toEthiopic(after), { year: year + 1, month: 1, day: 1 }, `Pagume ${year}`);
    // each of the twelve months of thirty days leads into the next
    for (let month = 1; month <= 12; month += 1) {
      const end = fromEthiopic({ year, month, day: 30 });
      const next = toEthiopic(new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1));
      assert.deepEqual(next, month === 12 ? { year, month: 13, day: 1 } : { year, month: month + 1, day: 1 });
    }
  }
});

test('today, as written on the calendar page, is Tahsas 14, 2019 on December 23, 2026', () => {
  assert.deepEqual(toEthiopic(day(2026, 12, 23)), { year: 2019, month: 4, day: 14 });
  assert.equal(fastStatus(day(2026, 12, 23)).tr, 'Tsome Nebiyat');
});

