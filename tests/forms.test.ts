import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FAMILY_CARD_FORM, FAMILY_MEMBERS, SUNDAY_SCHOOL_FORM } from '../src/data/forms.ts';
import { formProblems, readQuestions } from '../src/lib/forms/check.ts';
import { familyCardBody, sundaySchoolBody, type Member } from '../src/lib/forms/google-form.ts';

const family = FAMILY_CARD_FORM.questions;
const member = (name: string): Member => ({ name, christianName: '', relation: 'ልጅ' });

test('a family with no one to add goes straight to the last section', () => {
  const body = familyCardBody({ name: 'A', confirm: 'on' }, []);
  assert.equal(body.get('pageHistory'), '0,11');
  assert.equal(body.get(`entry.${family.addsFamily.entry}`), 'አይ');
  assert.equal(body.get(`entry.${family.confirm.entry}`), 'ከዚህ በላይ የጻፍኩት ትክክል ነው።');
});

test('each family member takes a section, and only the last says no more', () => {
  const body = familyCardBody({}, [member('One'), member('  '), member('Two')]);
  assert.equal(body.get('pageHistory'), '0,1,2,11');
  assert.equal(body.get(`entry.${family.addsFamily.entry}`), 'አዎ');
  assert.equal(body.get(`entry.${FAMILY_MEMBERS[0].another!.entry}`), 'አዎ');
  assert.equal(body.get(`entry.${FAMILY_MEMBERS[1].name.entry}`), 'Two');
  assert.equal(body.get(`entry.${FAMILY_MEMBERS[1].another!.entry}`), 'አይ');
  assert.equal(body.has(`entry.${FAMILY_MEMBERS[2].name.entry}`), false);
});

test('ten family members fill every section and no more are sent', () => {
  const body = familyCardBody({}, Array.from({ length: 12 }, (_, i) => member(`Child ${i + 1}`)));
  assert.equal(body.get('pageHistory'), '0,1,2,3,4,5,6,7,8,9,10,11');
  assert.equal(body.get(`entry.${FAMILY_MEMBERS[9].name.entry}`), 'Child 10');
});

test('dates go in three parts, choices repeat and empty answers are left out', () => {
  const q = SUNDAY_SCHOOL_FORM.questions;
  const body = sundaySchoolBody({ name: ' A ', christianName: '', date: '2026-03-05', interests: [q.interests.options![0], q.interests.options![2]] });
  assert.equal(body.get('pageHistory'), '0');
  assert.equal(body.get(`entry.${q.name.entry}`), 'A');
  assert.equal(body.has(`entry.${q.christianName.entry}`), false);
  assert.deepEqual(['year', 'month', 'day'].map((part) => body.get(`entry.${q.date.entry}_${part}`)), ['2026', '3', '5']);
  assert.equal(body.getAll(`entry.${q.interests.entry}`).length, 2);
  // an unticked promise sends nothing, so Google would refuse it too
  assert.equal(body.has(`entry.${q.promise.entry}`), false);
});

const page = (items: unknown[]) => `<script>var FB_PUBLIC_LOAD_DATA_ = ${JSON.stringify([null, [null, items]])};</script>`;

test('a form page gives up its questions and their sections', () => {
  const html = page([[1, 'Name', null, 0, [[10, null, 1]]], [2, 'Next', null, 8], [3, 'Pick', null, 2, [[11, [['yes'], ['no']], 0]]]]);
  assert.deepEqual(readQuestions(html), [
    { entry: 10, page: 0, required: true, options: undefined },
    { entry: 11, page: 1, required: false, options: ['yes', 'no'] },
  ]);
  assert.equal(readQuestions('<p>This form is closed</p>'), null);
});

test('changes that would lose answers are noticed; a new optional question is not', () => {
  const ours = [{ entry: 1, page: 0, required: true }, { entry: 2, page: 0, required: false, options: ['a'] }];
  assert.deepEqual(formProblems([...ours, { entry: 3, page: 0, required: false }], ours), []);
  assert.equal(formProblems([...ours, { entry: 3, page: 0, required: true }], ours).length, 1);
  assert.equal(formProblems([ours[0]], ours).length, 1);
  assert.equal(formProblems([ours[0], { ...ours[1], options: ['b'] }], ours).length, 1);
  assert.equal(formProblems([ours[0], { ...ours[1], required: true }], ours).length, 1);
});
