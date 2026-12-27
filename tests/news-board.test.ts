import assert from 'node:assert/strict';
import { test } from 'node:test';
import { eventDays, isoDay, pickerYears } from '../src/lib/news/board.ts';

test('the year picker runs from 2030 down to 2016, each with its Ethiopian years', () => {
  const years = pickerYears(['2026-12-17']);
  assert.equal(years.length, 15);
  assert.deepEqual(years[0], { year: '2030', ethiopian: '2022–23' });
  assert.deepEqual(years.at(-1), { year: '2016', ethiopian: '2008–09' });
});

test('the year picker grows to reach a date outside its usual years', () => {
  const years = pickerYears(['2014-05-01', '2032-01-01']);
  assert.deepEqual([years[0].year, years.at(-1)!.year, years.length], ['2032', '2014', 19]);
});

test('a sheet date keeps its day', () => {
  assert.equal(isoDay(new Date('2026-12-17T00:00:00Z')), '2026-12-17');
});

test('event days are in date order and the coming weeks keep their descriptions', () => {
  const calendar = {
    days: [],
    later: [],
    weeks: [{ from: '2026-12-20', to: '2026-12-26', days: [{ date: '2026-12-20', entries: [{ title: 'Kidase', description: 'Liturgy' }] }] }],
    agenda: { from: '2026-12-01', to: '2027-01-01', days: [
      { date: '2026-12-20', entries: [{ title: 'Kidase' }] },
      { date: '2026-12-06', entries: [{ title: 'Kidase' }] },
    ] },
  };
  assert.deepEqual(eventDays(calendar), [
    { date: '2026-12-06', entries: [{ title: 'Kidase' }] },
    { date: '2026-12-20', entries: [{ title: 'Kidase', description: 'Liturgy' }] },
  ]);
  assert.deepEqual(eventDays(null), []);
});
