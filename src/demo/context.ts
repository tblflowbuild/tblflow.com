import { createContext, useContext, type RefObject } from 'react';
import type { Locale } from '@/config';
import type { DemoTexts } from '@/data/demo';
import { frenchSpaces } from '../../integrations/french-spaces.mjs';

export type TourId = 'base' | 'chat' | 'agents' | 'map';

/** What every tour gets from the demo frame. */
export interface Demo {
  locale: Locale;
  texts: DemoTexts;
  tour: TourId;
  /** The app area: hints and the end card are placed inside it. */
  stage: RefObject<HTMLDivElement | null>;
  /** Sign-up link tagged with the tour it comes from. */
  signupUrl: string;
  restart: () => void;
  /** Absent on the last tour. */
  next?: () => void;
  reducedMotion: boolean;
}

export const DemoContext = createContext<Demo | null>(null);

export function useDemo(): Demo {
  const demo = useContext(DemoContext);
  if (!demo) throw new Error('useDemo outside <DemoApp>');
  return demo;
}

/**
 * One language's words, with French non-breaking spaces applied: the build
 * applies them to server-rendered HTML only, and the demo renders in the browser.
 */
export function localize<T>(value: T, locale: Locale): T {
  if (locale !== 'fr') return value;
  const walk = (v: unknown): unknown =>
    typeof v === 'string'
      ? frenchSpaces(v)
      : Array.isArray(v)
        ? v.map(walk)
        : v && typeof v === 'object'
          ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
          : v;
  return walk(value) as T;
}

/** `{name}` placeholders. */
export const fill = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
