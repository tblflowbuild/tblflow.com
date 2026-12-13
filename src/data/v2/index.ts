import type { Locale } from '@/config';
import fr from './fr';
import en from './en';
import de from './de';
import es from './es';
import it from './it';
import ja from './ja';
import ru from './ru';
import tr from './tr';
import uk from './uk';
import zh from './zh';
import type { V2Copy } from './types';

export type { V2Copy } from './types';

const COPY: Record<Locale, V2Copy> = { de, en, es, fr, it, ja, ru, tr, uk, zh };

export const v2 = (locale: Locale): V2Copy => COPY[locale];
