import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SUNDAY_PARTS, SUNDAY_USUAL_TIMES } from '../src/data/parish.ts';
import { timeSpan, westernTime } from '../src/lib/calendar/format.ts';
import { addDays, AGENDA_AFTER, AGENDA_BEFORE, findPart, LATER_LIMIT, readParishCalendar, WEEKS_AHEAD } from '../src/lib/calendar/parse-ics.ts';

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
/** a weekly event on another day: 20261007 is a Wednesday, 20261009 a Friday, 20261003 a Saturday */
const weeklyOn = (uid: string, title: string, firstDay: string, byDay: string, from: string, to: string) =>
  event(uid, local('DTSTART', `${firstDay}T${from}00`), local('DTEND', `${firstDay}T${to}00`), `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`, `SUMMARY:${title}`);
const once = (uid: string, title: string, day: string, from: string, to: string, ...more: string[]) =>
  event(uid, local('DTSTART', `${day}T${from}00`), local('DTEND', `${day}T${to}00`), `SUMMARY:${title}`, ...more);

// Friday 11 December 2026, midday in Sioux Falls
const FRIDAY = new Date('2026-12-11T18:00:00Z');
const read = (ics: string, now = FRIDAY) => readParishCalendar(ics, now)!;
const dates = (ics: string, now = FRIDAY) => read(ics, now).days.map((d) => d.date);
/** "01:00-05:00 ማኅሌት" for each entry of one day */
const shown = (ics: string, day: string, now = FRIDAY) =>
  (read(ics, now).days.find((d) => d.date === day)?.entries ?? []).map((e) => `${e.start}-${e.end} ${e.title}`);

const morning = [
  weekly('c', 'ቅዳሴ', '0600', '0930'),
  weekly('a', 'ማኅሌት', '0100', '0500'),
  weekly('d', 'ስብከት', '0930', '1000'),
  weekly('b', 'Kidan', '0500', '0600'),
];

test('weekly entries appear on the coming Sunday, earliest first, on the parish clock', () => {
  assert.deepEqual(dates(feed(...morning)), ['2026-12-13']);
  assert.deepEqual(shown(feed(...morning), '2026-12-13'), ['01:00-05:00 ማኅሌት', '05:00-06:00 Kidan', '06:00-09:30 ቅዳሴ', '09:30-10:00 ስብከት']);
});

test('the times stay the same when the clocks change', () => {
  assert.deepEqual(shown(feed(weekly('c', 'Kidase', '0600', '0930')), '2027-06-06', new Date('2027-06-03T12:00:00Z')), ['06:00-09:30 Kidase']);
});

test('today is shown until the last service ends, then the week starts tomorrow', () => {
  assert.deepEqual(dates(feed(...morning), new Date('2026-12-13T15:30:00Z')), ['2026-12-13']); // 9:30 AM
  assert.deepEqual(dates(feed(...morning), new Date('2026-12-13T16:30:00Z')), ['2026-12-20']); // 10:30 AM
});

test('services on other days are shown on their own days, in date order', () => {
  const ics = feed(
    ...morning,
    weeklyOn('w', 'Evening Prayer', '20261007', 'WE', '1830', '1930'),
    weeklyOn('f', 'Prayer of the Cross', '20261009', 'FR', '1830', '1930'),
    weeklyOn('s', 'Vespers', '20261003', 'SA', '1700', '1800'),
  );
  // Friday 11 December: Friday itself comes first, then Saturday, Sunday, and Wednesday of the next week
  assert.deepEqual(dates(ics), ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-16']);
  assert.deepEqual(shown(ics, '2026-12-11'), ['18:30-19:30 Prayer of the Cross']);
  assert.deepEqual(shown(ics, '2026-12-12'), ['17:00-18:00 Vespers']);
  assert.deepEqual(shown(ics, '2026-12-16'), ['18:30-19:30 Evening Prayer']);
});

test('only seven days are shown, and days with nothing on are left out', () => {
  const ics = feed(once('a', 'Soon', '20261217', '1000', '1100'), once('b', 'Too far', '20261218', '1000', '1100'));
  assert.deepEqual(dates(ics), ['2026-12-17']);
});

test('changing or deleting a single week is followed', () => {
  const changed = feed(
    weekly('c', 'Kidase', '0600', '0930'),
    event('c', local('RECURRENCE-ID', '20261213T060000'), local('DTSTART', '20261213T070000'), local('DTEND', '20261213T103000'), 'SUMMARY:Kidase (late)'),
    weekly('d', 'Sibket', '0930', '1000', local('EXDATE', '20261213T093000')),
  );
  assert.deepEqual(shown(changed, '2026-12-13'), ['07:00-10:30 Kidase (late)']);
  assert.deepEqual(shown(changed, '2026-12-20', new Date('2026-12-15T12:00:00Z')), ['06:00-09:30 Kidase', '09:30-10:00 Sibket']);
});

test('one-off, all-day and Saturday night entries are included; cancelled ones are not', () => {
  const ics = feed(
    event('utc', 'DTSTART:20261213T170000Z', 'DTEND:20261213T180000Z', 'SUMMARY:Parish meeting'),
    event('day', 'DTSTART;VALUE=DATE:20261213', 'DTEND;VALUE=DATE:20261214', 'SUMMARY:Feast day'),
    event('eve', local('DTSTART', '20261212T220000'), local('DTEND', '20261213T020000'), 'SUMMARY:Vigil'),
    event('sat', local('DTSTART', '20261212T170000'), local('DTEND', '20261212T180000'), 'SUMMARY:Saturday prayer'),
    event('mon', local('DTSTART', '20261214T180000'), local('DTEND', '20261214T190000'), 'SUMMARY:Monday class'),
    event('off', local('DTSTART', '20261213T120000'), local('DTEND', '20261213T130000'), 'SUMMARY:Cancelled', 'STATUS:CANCELLED'),
  );
  const titles = (day: string) => read(ics).days.find((d) => d.date === day)?.entries.map((e) => [e.title, e.start]);
  assert.deepEqual(titles('2026-12-12'), [['Saturday prayer', '17:00']]);
  // the vigil is listed on Sunday only, not also on the Saturday it began
  assert.deepEqual(titles('2026-12-13'), [['Feast day', undefined], ['Vigil', '22:00'], ['Parish meeting', '11:00']]);
  assert.deepEqual(titles('2026-12-14'), [['Monday class', '18:00']]);
});

test('only a Saturday night vigil moves to the next day', () => {
  const ics = feed(
    event('wed', local('DTSTART', '20261216T220000'), local('DTEND', '20261217T020000'), 'SUMMARY:Late Wednesday'),
    event('sun', local('DTSTART', '20261213T220000'), local('DTEND', '20261214T020000'), 'SUMMARY:Late Sunday'),
  );
  assert.deepEqual(dates(ics), ['2026-12-13', '2026-12-16']);
});

test('an all-day event that lasts several days is listed on each of them', () => {
  const ics = feed(event('retreat', 'DTSTART;VALUE=DATE:20261212', 'DTEND;VALUE=DATE:20261215', 'SUMMARY:Retreat'));
  assert.deepEqual(dates(ics), ['2026-12-12', '2026-12-13', '2026-12-14']);
});

test('later lists single and monthly events, not weekly services, and not the week already shown', () => {
  const ics = feed(
    ...morning,
    once('run', 'Parish run', '20270110', '1000', '1300'),
    event('month', local('DTSTART', '20261016T060000'), local('DTEND', '20261016T090000'), 'RRULE:FREQ=MONTHLY;BYMONTHDAY=16', 'SUMMARY:Kidane Mihret'),
    once('near', 'This week', '20261215', '1800', '1900'),
    once('far', 'Beyond sixty days', '20270601', '1000', '1100'),
  );
  const { days, later } = read(ics);
  // Kidane Mihret on the 16th falls inside the week, so it is in days; the next one is in later
  assert.deepEqual(days.map((d) => d.date), ['2026-12-13', '2026-12-15', '2026-12-16']);
  assert.deepEqual(later.map((e) => [e.date, e.title]), [['2027-01-10', 'Parish run'], ['2027-01-16', 'Kidane Mihret']]);
});

test('later is capped, earliest first', () => {
  const many = Array.from({ length: LATER_LIMIT + 3 }, (_, i) => once(`e${i}`, `Event ${i}`, `202701${String(10 + i).padStart(2, '0')}`, '1000', '1100'));
  const { later } = read(feed(...many));
  assert.equal(later.length, LATER_LIMIT);
  assert.equal(later[0].title, 'Event 0');
});

test('the weeks after the first can be paged through, seven days each, starting from the first day', () => {
  const { weeks, days } = read(feed(...morning));
  assert.equal(weeks.length, WEEKS_AHEAD);
  assert.deepEqual(weeks[0].days, days);
  assert.deepEqual([weeks[0].from, weeks[0].to, weeks[1].from, weeks[1].to], ['2026-12-11', '2026-12-17', '2026-12-18', '2026-12-24']);
  // the weekly Sunday services come back every week
  assert.deepEqual(weeks.slice(0, 4).map((week) => week.days.map((d) => d.date)), [['2026-12-13'], ['2026-12-20'], ['2026-12-27'], ['2027-01-03']]);
  assert.equal(weeks[1].days[0].entries.length, 4);
});

test('a week with something on stays when empty weeks come before it, but empty weeks at the end are dropped', () => {
  const { weeks } = read(feed(once('feast', 'Feast', '20261230', '1000', '1100')));
  assert.equal(weeks.length, 3);
  assert.deepEqual(weeks.map((week) => week.days.length), [0, 0, 1]);
  assert.equal(read(feed()).weeks.length, 1);
});

test('the agenda lists every day with something on, from a month ago to about six months ahead, without descriptions', () => {
  const ics = feed(
    weekly('c', 'Kidase', '0600', '0930', 'DESCRIPTION:Long explanation'),
    once('old', 'Last month', '20261120', '1000', '1100'),
    once('older', 'Long ago', '20261001', '1000', '1100'),
    event('day', 'DTSTART;VALUE=DATE:20270105', 'DTEND;VALUE=DATE:20270106', 'SUMMARY:Feast day'),
  );
  const { agenda } = read(ics);
  assert.equal(agenda.from, addDays('2026-12-11', -AGENDA_BEFORE));
  assert.equal(agenda.to, addDays('2026-12-11', AGENDA_AFTER));
  const dayList = agenda.days.map((d) => d.date);
  assert.ok(dayList.includes('2026-11-20') && !dayList.includes('2026-10-01'));
  assert.equal(dayList.at(-1), '2027-06-06'); // the last Sunday inside the window
  assert.deepEqual(agenda.days.find((d) => d.date === '2026-12-13')?.entries, [{ title: 'Kidase', start: '06:00', end: '09:30' }]);
  assert.deepEqual(agenda.days.find((d) => d.date === '2027-01-05')?.entries, [{ title: 'Feast day' }]);
});

test('a formatted description becomes plain text', () => {
  const ics = feed(weekly('c', 'Kidase', '0600', '0930', 'DESCRIPTION:<p>Please arrive early.</p><b>Fast</b> &amp\\; pray'));
  assert.equal(read(ics).days[0].entries[0].description, 'Please arrive early. Fast & pray');
});

test('an empty calendar gives an empty week, and a web page is rejected', () => {
  const empty = read(feed());
  assert.deepEqual([empty.days, empty.later, empty.agenda.days], [[], [], []]);
  assert.equal(empty.weeks.length, 1);
  assert.equal(readParishCalendar('<!doctype html><title>Sign in</title>'), null);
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

test('times are written on a twelve-hour clock, and an entry with no separate end shows only its start', () => {
  assert.equal(westernTime('00:30'), '12:30 AM');
  assert.equal(westernTime('12:00'), '12:00 PM');
  assert.equal(timeSpan({ start: '06:00', end: '09:30' }), '6:00 AM – 9:30 AM');
  assert.equal(timeSpan({ start: '18:00', end: '18:00' }), '6:00 PM');
  assert.equal(timeSpan({ start: '18:00' }), '6:00 PM');
  assert.equal(timeSpan({}), 'All day');
});
