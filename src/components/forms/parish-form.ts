/**
 * The behaviour both parish forms share: one step at a time, then send to Google.
 * Google does not let the browser read its reply, so "sent" means the answers left
 * this device; the thank-you says how to make sure.
 */
import { todayIn } from '../../lib/forms/today';

export function wireParishForm(root: HTMLElement, body: () => URLSearchParams, changed: () => void = () => {}) {
  const form = root.querySelector<HTMLFormElement>('form');
  if (!form) return; // the fallback link is showing instead
  const pick = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const marks = [...form.querySelectorAll<HTMLElement>('[data-progress]')];
  const back = pick<HTMLButtonElement>('[data-back]');
  const next = pick<HTMLButtonElement>('[data-next]');
  const send = pick<HTMLButtonElement>('[data-send]');
  const failed = pick<HTMLElement>('[data-failed]');
  const done = pick<HTMLElement>('[data-done]');
  let current = 0;
  let sending = false;

  const show = (index: number) => {
    current = index;
    steps.forEach((step, i) => (step.hidden = i !== current));
    marks.forEach((mark, i) => {
      mark.classList.toggle('is-done', i < current);
      if (i === current) mark.setAttribute('aria-current', 'step');
      else mark.removeAttribute('aria-current');
    });
    back.hidden = current === 0;
    next.hidden = current === steps.length - 1;
    send.hidden = current !== steps.length - 1;
  };

  // When something is missing, the browser points at it and we stay.
  const complete = () => [...steps[current].querySelectorAll<HTMLInputElement>('input')].every((field) => field.reportValidity());

  const go = (index: number) => {
    show(index);
    const top = form.getBoundingClientRect().top;
    if (top < 80) window.scrollBy({ top: top - 110 });
    steps[index].querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
  };

  const today = () => form.querySelectorAll<HTMLInputElement>('input[data-today]').forEach((field) => { field.value ||= todayIn(); });

  next.addEventListener('click', () => complete() && go(current + 1));
  back.addEventListener('click', () => go(current - 1));
  form.addEventListener('input', changed);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !complete()) return;
    // Enter pressed on an earlier step moves on instead of sending.
    if (current < steps.length - 1) return go(current + 1);
    sending = true;
    send.disabled = true;
    failed.hidden = true;
    try {
      await fetch(form.dataset.action!, { method: 'POST', mode: 'no-cors', body: body() });
      root.classList.add('is-sent');
      form.hidden = true;
      done.hidden = false;
      // Bring the top into view, so the thank-you (and the sealed card) is seen.
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
      done.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
    } catch {
      failed.hidden = false; // no connection: everything typed stays
    }
    sending = false;
    send.disabled = false;
  });

  pick<HTMLButtonElement>('[data-again]').addEventListener('click', () => {
    form.reset();
    root.classList.remove('is-sent');
    done.hidden = true;
    form.hidden = false;
    form.dispatchEvent(new CustomEvent('parish-form:cleared'));
    today();
    changed();
    show(0);
  });

  // We check one step at a time. Left on, the browser would also check the hidden
  // steps when Enter is pressed, and silently do nothing.
  form.noValidate = true;
  // Disabled in the markup so that, without this script, nothing typed can be
  // submitted into the page address.
  send.disabled = false;
  today();
  show(0);
  changed();
}
