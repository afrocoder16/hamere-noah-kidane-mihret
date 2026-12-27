/** load.ts: looks at each Google Form once per build. */
import type { ParishForm, Question } from '../../data/forms';
import { formProblems, readQuestions } from './check';
import { formUrl } from './google-form';

async function look(form: ParishForm, extra: Question[]): Promise<boolean> {
  try {
    const response = await fetch(formUrl(form.id), { signal: AbortSignal.timeout(15_000) });
    // a busy or broken Google is passing; a deleted form (404) is not
    if (response.status >= 500 || response.status === 429) throw new Error(`status ${response.status}`);
    const live = response.ok ? readQuestions(await response.text()) : null;
    const problems = live ? formProblems(live, [...Object.values(form.questions), ...extra]) : ['the form is closed or cannot be read'];
    if (problems.length === 0) return true;
    console.warn(`[forms] ${formUrl(form.id)} no longer matches src/data/forms.ts, so the site links to Google Forms: ${problems.join('; ')}.`);
    return false;
  } catch (error) {
    // Google being out of reach for a moment should not take the form away.
    console.warn('[forms] A Google Form could not be checked.', error);
    return true;
  }
}

const looked = new Map<string, Promise<boolean>>();

/** True while the website's own design of a form can be trusted to send. */
export function formIsCurrent(form: ParishForm, extra: Question[] = []): Promise<boolean> {
  if (import.meta.env.DEV) return look(form, extra);
  if (!looked.has(form.id)) looked.set(form.id, look(form, extra));
  return looked.get(form.id)!;
}
