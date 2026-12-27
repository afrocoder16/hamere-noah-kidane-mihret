/**
 * check.ts: has a Google Form changed since the website's copy of it was made?
 * A changed form could refuse what the website sends, and the browser is not told,
 * so the build looks and falls back to a link to the Google Form.
 */
import type { Question } from '../../data/forms.ts';

/** The questions on a form's public page, or null when the page holds none. */
export function readQuestions(html: string): Question[] | null {
  const found = html.match(/FB_PUBLIC_LOAD_DATA_ = ([\s\S]*?);\s*<\/script>/);
  if (!found) return null;
  let items: any[];
  try {
    items = JSON.parse(found[1])[1][1] ?? [];
  } catch {
    return null;
  }
  let page = 0;
  return items.flatMap((item) => {
    if (item[3] === 8) page += 1; // a new section
    const answer = item[4]?.[0];
    if (!answer) return [];
    return [{ entry: answer[0], page, required: Boolean(answer[2]), options: answer[1]?.map((option: unknown[]) => option[0]) }];
  });
}

/** What would now go wrong; empty when the website's copy still fits. */
export function formProblems(live: Question[], ours: Question[]): string[] {
  const problems: string[] = [];
  const known = new Map(ours.map((question) => [question.entry, question]));
  for (const question of live) {
    if (question.required && !known.get(question.entry)?.required) {
      problems.push(`question ${question.entry} is required and the website does not require it`);
    }
  }
  const found = new Map(live.map((question) => [question.entry, question]));
  for (const question of ours) {
    const now = found.get(question.entry);
    if (!now) problems.push(`question ${question.entry} is gone`);
    else if (now.page !== question.page) problems.push(`question ${question.entry} moved to another section`);
    else if (question.options?.some((option) => !now.options?.includes(option))) problems.push(`question ${question.entry} has different choices`);
  }
  return problems;
}
