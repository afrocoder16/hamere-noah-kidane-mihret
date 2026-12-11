import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SUNDAY_PARTS, SUNDAY_USUAL_TIMES } from '../src/data/parish.ts';
import { findPart, readSundayProgram } from '../src/lib/calendar/parse-ics.ts';

// The shape of a Google Calendar feed.
const CHICAGO = `BEGIN:VTIMEZONE
TZID:America/Chicago
BEGIN:DAYLIGHT
TZOFFSETFROM:-0600
TZOFFSETTO:-0500
TZNAME:CDT
DTSTART:19700308T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:-0500
TZOFFSETTO:-0600
TZNAME:CST
DTSTART:19701101T020000
RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU
END:STANDARD
END:VTIMEZONE`;

const feed = (...events: string[]) =>
  ['BEGIN:VCALENDAR', 'VERSION:2.0', CHICAGO, ...events, 'END:VCALENDAR'].join('\n').replace(/\n/g, '\r\n');
const event = (uid: string, ...lines: string[]) => ['BEGIN:VEVENT', `UID:${uid}`, ...lines, 'END:VEVENT'].join('\n');
const local = (name: string, stamp: string) => `${name};TZID=America/Chicago:${stamp}`;
const weekly = (uid: string, title: string, from: string, to: string, ...more: string[]) =>
  event(uid, local('DTSTART', `20261004T${from}00`), local('DTEND', `20261004T${to}00`), 'RRULE:FREQ=WEEKLY;BYDAY=SU', `SUMMARY:${title}`, ...more);

// Friday 11 December 2026, midday in Sioux Falls
const FRIDAY = new Date('2026-12-11T18:00:00Z');
const read = (ics: string, now = FRIDAY) => readSundayProgram(ics, now)!;
const shown = (ics: string, now = FRIDAY) => read(ics, now).entries.map((e) => `${e.start}-${e.end} ${e.title}`);

const morning = [
  weekly('c', 'ቅዳሴ', '0600', '0930'),
  weekly('a', 'ማኅሌት', '0100', '0500'),
  weekly('d', 'ስብከት', '0930', '1000'),
  weekly('b', 'Kidan', '0500', '0600'),
];

test('weekly entries appear on the coming Sunday, earliest first, on the parish clock', () => {
  assert.equal(read(feed(...morning)).date, '2026-12-13');
  assert.deepEqual(shown(feed(...morning)), ['01:00-05:00 ማኅሌት', '05:00-06:00 Kidan', '06:00-09:30 ቅዳሴ', '09:30-10:00 ስብከት']);
});

test('the times stay the same when the clocks change', () => {
  assert.deepEqual(shown(feed(weekly('c', 'Kidase', '0600', '0930')), new Date('2027-06-03T12:00:00Z')), ['06:00-09:30 Kidase']);
});

test('today is shown until the last service ends, then next week', () => {
  assert.equal(read(feed(...morning), new Date('2026-12-13T15:30:00Z')).date, '2026-12-13'); // 9:30 AM
  assert.equal(read(feed(...morning), new Date('2026-12-13T16:30:00Z')).date, '2026-12-20'); // 10:30 AM
});

test('changing or deleting a single week is followed', () => {
  const changed = feed(
    weekly('c', 'Kidase', '0600', '0930'),
    event('c', local('RECURRENCE-ID', '20261213T060000'), local('DTSTART', '20261213T070000'), local('DTEND', '20261213T103000'), 'SUMMARY:Kidase (late)'),
    weekly('d', 'Sibket', '0930', '1000', local('EXDATE', '20261213T093000')),
  );
  assert.deepEqual(shown(changed), ['07:00-10:30 Kidase (late)']);
  assert.deepEqual(shown(changed, new Date('2026-12-15T12:00:00Z')), ['06:00-09:30 Kidase', '09:30-10:00 Sibket']);
});

test('one-off, all-day and Saturday night entries are included; cancelled and other days are not', () => {
  const ics = feed(
    event('utc', 'DTSTART:20261213T170000Z', 'DTEND:20261213T180000Z', 'SUMMARY:Parish meeting'),
    event('day', 'DTSTART;VALUE=DATE:20261213', 'DTEND;VALUE=DATE:20261214', 'SUMMARY:Feast day'),
    event('eve', local('DTSTART', '20261212T220000'), local('DTEND', '20261213T020000'), 'SUMMARY:Vigil'),
    event('sat', local('DTSTART', '20261212T170000'), local('DTEND', '20261212T180000'), 'SUMMARY:Saturday prayer'),
    event('mon', local('DTSTART', '20261214T180000'), local('DTEND', '20261214T190000'), 'SUMMARY:Monday class'),
    event('off', local('DTSTART', '20261213T120000'), local('DTEND', '20261213T130000'), 'SUMMARY:Cancelled', 'STATUS:CANCELLED'),
  );
  assert.deepEqual(read(ics).entries.map((e) => [e.title, e.start]), [
    ['Feast day', undefined], ['Vigil', '22:00'], ['Parish meeting', '11:00'],
  ]);
});

test('a formatted description becomes plain text', () => {
  const ics = feed(weekly('c', 'Kidase', '0600', '0930', 'DESCRIPTION:<p>Please arrive early.</p><b>Fast</b> &amp\\; pray'));
  assert.equal(read(ics).entries[0].description, 'Please arrive early. Fast & pray');
});

test('an empty calendar gives an empty Sunday, and a web page is rejected', () => {
  assert.deepEqual(read(feed()).entries, []);
  assert.equal(readSundayProgram('<!doctype html><title>Sign in</title>'), null);
});

test('titles are recognized in Amharic or English, by whole words', () => {
  const name = (title: string) => findPart(title, SUNDAY_PARTS)?.part.tr;
  assert.equal(name('Kidan'), 'Kidan');
  assert.equal(name('ቅዳሴ'), 'Kidase');
  assert.equal(name('ማህሌት'), 'Mahlet');
  assert.equal(name('ስብከተ ወንጌል'), 'Sibket');
  assert.equal(name('Kidane Mihret feast'), undefined);
  assert.equal(name('ኪዳነ ምሕረት'), undefined);
  assert.equal(findPart('kidase', SUNDAY_PARTS)?.exact, true);
  assert.equal(findPart('Kidase for the new year', SUNDAY_PARTS)?.exact, false);
});

test('every usual time shown before a calendar is connected has an explanation', () => {
  for (const { title } of SUNDAY_USUAL_TIMES) assert.ok(findPart(title, SUNDAY_PARTS), title);
});
