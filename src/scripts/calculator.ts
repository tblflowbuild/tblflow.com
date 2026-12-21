/**
 * Live behaviour of the /v2 calculator (Calculator.astro). The server already
 * rendered the default values; this recomputes on input. The visible figures
 * update at once, the screen-reader announcement waits for a pause in typing
 * so a number typed digit by digit is read once, not once per digit.
 */
import type { Locale } from '@/config';
import {
  computeLoss,
  fillTemplate,
  formatEuros,
  formatNumber,
  isValidInputs,
  isValidValue,
  type CalculatorInputs,
} from '@/lib/calculator';

const ANNOUNCE_DELAY_MS = 700;
const KEYS = ['quotes', 'redo', 'minutes', 'rate'] as const;

function setup(root: HTMLElement): void {
  const locale = (root.dataset.locale ?? 'fr') as Locale;
  const hoursFormat = root.dataset.hoursFormat ?? '{h}';
  const inputs = Object.fromEntries(
    KEYS.map((key) => [key, root.querySelector<HTMLInputElement>(`[data-input="${key}"]`)]),
  ) as Record<(typeof KEYS)[number], HTMLInputElement | null>;
  const invalidNote = root.querySelector<HTMLElement>('[data-invalid]');
  const results = root.querySelector<HTMLElement>('[data-results]');
  const hoursOut = root.querySelector<HTMLElement>('[data-result="hours"]');
  const costOut = root.querySelector<HTMLElement>('[data-result="cost"]');
  const status = root.querySelector<HTMLElement>('[data-status]');
  const formulaSpans = root.querySelectorAll<HTMLElement>('[data-f]');
  if (KEYS.some((key) => !inputs[key]) || !hoursOut || !costOut || !results) return;

  let announceTimer: ReturnType<typeof setTimeout> | undefined;

  const read = (): CalculatorInputs => ({
    quotes: inputs.quotes!.valueAsNumber,
    redo: inputs.redo!.valueAsNumber,
    minutes: inputs.minutes!.valueAsNumber,
    rate: inputs.rate!.valueAsNumber,
  });

  const announce = (text: string): void => {
    if (!status) return;
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      status.textContent = text;
    }, ANNOUNCE_DELAY_MS);
  };

  const update = (): void => {
    const values = read();
    const valid = isValidInputs(values);
    KEYS.forEach((key) => inputs[key]!.setAttribute('aria-invalid', String(!isValidValue(key, values[key]))));
    invalidNote?.classList.toggle('hidden', valid);
    results.classList.toggle('opacity-50', !valid);
    if (!valid) {
      announce(invalidNote?.textContent ?? '');
      return;
    }
    const { hours, cost } = computeLoss(values);
    const tokens: Record<string, string> = {
      q: formatNumber(locale, values.quotes),
      r: formatNumber(locale, values.redo),
      m: formatNumber(locale, values.minutes),
      h: formatNumber(locale, hours),
      rate: formatEuros(locale, values.rate, 2),
      c: formatEuros(locale, cost),
    };
    hoursOut.textContent = fillTemplate(hoursFormat, { h: tokens.h });
    costOut.textContent = tokens.c;
    formulaSpans.forEach((span) => {
      span.textContent = tokens[span.dataset.f ?? ''] ?? span.textContent;
    });
    const labels = root.querySelectorAll('dt');
    announce(`${labels[0]?.textContent}: ${hoursOut.textContent}. ${labels[1]?.textContent}: ${tokens.c}.`);
  };

  root.addEventListener('input', update);
}

document.querySelectorAll<HTMLElement>('[data-calculator]').forEach(setup);
