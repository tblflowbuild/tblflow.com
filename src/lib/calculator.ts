/**
 * Re-keying calculator of /v2: pure maths and formatting, shared by the server
 * render (default values readable without JavaScript) and the browser script.
 * Hours = quotes × re-keys per quote × minutes per re-key ÷ 60; cost = hours × hourly rate.
 */
import { HREFLANG, type Locale } from '@/config';

export interface CalculatorInputs {
  readonly quotes: number;
  readonly redo: number;
  readonly minutes: number;
  readonly rate: number;
}

export interface CalculatorResult {
  readonly hours: number;
  readonly cost: number;
}

/**
 * Starting values only, to be replaced by the visitor's own. The hourly rate is
 * an assumption (not a market statistic) and is labelled as such on the page.
 */
export const DEFAULT_INPUTS: CalculatorInputs = { quotes: 40, redo: 3, minutes: 5, rate: 30 };

/** Upper bounds that keep absurd entries from producing absurd results. */
export const INPUT_MAX: CalculatorInputs = { quotes: 100000, redo: 100, minutes: 600, rate: 1000 };

export const MINUTES_PER_HOUR = 60;

export function isValidValue(key: keyof CalculatorInputs, value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= INPUT_MAX[key];
}

export function isValidInputs(inputs: CalculatorInputs): boolean {
  return (Object.keys(INPUT_MAX) as (keyof CalculatorInputs)[]).every((key) => isValidValue(key, inputs[key]));
}

export function computeLoss({ quotes, redo, minutes, rate }: CalculatorInputs): CalculatorResult {
  const hours = (quotes * redo * minutes) / MINUTES_PER_HOUR;
  return { hours, cost: hours * rate };
}

export function formatNumber(locale: Locale, value: number, maximumFractionDigits = 1): string {
  return new Intl.NumberFormat(HREFLANG[locale], { maximumFractionDigits }).format(value);
}

export function formatEuros(locale: Locale, value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat(HREFLANG[locale], {
    style: 'currency',
    currency: 'EUR',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(value);
}

/** Replaces `{key}` placeholders; unknown keys are left untouched. */
export function fillTemplate(template: string, values: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);
}
