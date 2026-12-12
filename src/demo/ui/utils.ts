// Copied from the TblFlow app: packages/ui-lib/src/shadcn/utils.ts @ 983239d9b. Do not edit: run scripts/sync-app-ui.mjs.
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
