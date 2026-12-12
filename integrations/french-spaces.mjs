// The French non-breaking space rules, on plain text. No Node imports, so the
// browser code of the demo can use them too (typo-fr.mjs applies them to HTML).
export const NNBSP = '\u202f';
export const NBSP = '\u00a0';

/** The French spacing rules on one run of text (no markup inside). */
export function frenchSpaces(text) {
  return text
    .replace(/ ([?!;])/g, `${NNBSP}$1`)
    .replace(/ :/g, `${NBSP}:`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/ »/g, `${NBSP}»`)
    .replace(/(\d) (€|%)/g, `$1${NBSP}$2`);
}
