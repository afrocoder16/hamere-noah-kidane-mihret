/**
 * google-form.ts: turns what a visitor typed into what Google Forms expects.
 * Pure functions only, so they can be tested without a browser.
 */
import {
  FAMILY_CARD_FORM, FAMILY_CARD_LAST_PAGE, FAMILY_MEMBERS, SUNDAY_SCHOOL_FORM, type Question,
} from '../../data/forms.ts';

export const formUrl = (id: string) => `https://docs.google.com/forms/d/e/${id}/viewform`;
export const submitUrl = (id: string) => `https://docs.google.com/forms/d/e/${id}/formResponse`;

export type Answers = Record<string, string | string[] | undefined>;
export interface Member { name: string; christianName: string; relation: string }

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Adds one answer. An empty one is left out; a date goes in three parts. */
function add(body: URLSearchParams, question: Question, answer: string | string[] | undefined) {
  for (const value of [answer].flat()) {
    const text = value?.trim();
    if (!text) continue;
    const date = DATE.exec(text);
    if (date) {
      body.append(`entry.${question.entry}_year`, date[1]);
      body.append(`entry.${question.entry}_month`, String(Number(date[2])));
      body.append(`entry.${question.entry}_day`, String(Number(date[3])));
    } else body.append(`entry.${question.entry}`, text);
  }
}

/** A tick box stands for the one sentence Google holds for it. */
const ticked = (question: Question, answer: Answers[string]) => (answer ? question.options?.[0] : undefined);

/** Google wants the sections the visitor passed through, in order. */
const start = (pages: number[]) => new URLSearchParams({ fvv: '1', pageHistory: pages.join(',') });

export function sundaySchoolBody(answers: Answers): URLSearchParams {
  const body = start([0]);
  for (const [name, question] of Object.entries(SUNDAY_SCHOOL_FORM.questions)) {
    add(body, question, name === 'promise' ? ticked(question, answers[name]) : answers[name]);
  }
  return body;
}

export function familyCardBody(answers: Answers, members: Member[]): URLSearchParams {
  const listed = members.filter((member) => member.name.trim()).slice(0, FAMILY_MEMBERS.length);
  const body = start([0, ...listed.map((_, index) => index + 1), FAMILY_CARD_LAST_PAGE]);
  const { questions } = FAMILY_CARD_FORM;
  const yesNo = (question: Question, yes: boolean) => add(body, question, question.options![yes ? 0 : 1]);

  for (const [name, question] of Object.entries(questions)) {
    if (name === 'addsFamily') yesNo(question, listed.length > 0);
    else add(body, question, name === 'confirm' ? ticked(question, answers[name]) : answers[name]);
  }
  listed.forEach((member, index) => {
    const section = FAMILY_MEMBERS[index];
    add(body, section.name, member.name);
    add(body, section.christianName, member.christianName);
    add(body, section.relation, member.relation);
    if (section.another) yesNo(section.another, index < listed.length - 1);
  });
  return body;
}
