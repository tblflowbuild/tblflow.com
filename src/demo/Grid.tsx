import type { ReactNode } from 'react';
import { Calendar, CircleCheck, Hash, Plus, Type, User } from 'lucide-react';
import { cn } from './ui/utils';

/**
 * The app's data grid, in the DOM. The app draws it on a <canvas> (sdk grid);
 * the measures and colours below are its own (gridTheme.ts, grid.ts): 32 px
 * rows and header, a 70 px row head, JetBrains Mono, 1 px lines at 6 % black.
 */
export type ColumnKind = 'text' | 'select' | 'number' | 'date' | 'user';

export interface Column {
  key: string;
  label: string;
  kind: ColumnKind;
  width?: number;
}

/** A cell is plain text, or a chip `{ label, color }` for select fields. */
export type Cell = string | { label: string; color: string };
export interface Row {
  id: string | number;
  [key: string]: Cell | number;
}

const ICON = { text: Type, select: CircleCheck, number: Hash, date: Calendar, user: User };
const ROW_HEAD = 70;
const COLUMN = 150;

export function Chip({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-block max-w-full truncate rounded-sm px-1.5 text-[13px] leading-5 font-semibold"
      style={{ color, backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)` }}
    >
      {label}
    </span>
  );
}

interface GridProps {
  columns: readonly Column[];
  rows: readonly Row[];
  /** "N records" under the grid. */
  footer?: string;
  onOpenRow?: (row: Row) => void;
  /** Accessible name of the row-open button. */
  openLabel?: (row: Row) => string;
  /** `data-tour` of a row, for the guide. */
  rowTour?: (row: Row, index: number) => string | undefined;
  /** Rows highlighted (e.g. just added). */
  highlight?: ReadonlySet<Row['id']>;
  children?: ReactNode;
}

export function Grid({ columns, rows, footer, onOpenRow, openLabel, rowTour, highlight, children }: GridProps) {
  const template = `${ROW_HEAD}px ${columns.map((c) => `${c.width ?? COLUMN}px`).join(' ')} 1fr`;
  return (
    <div className="relative flex h-full min-h-0 flex-col font-app-mono text-sm">
      <div className="min-h-0 flex-1 overflow-auto">
        <div role="table" className="min-w-max">
          <div role="row" className="sticky top-0 z-10 grid h-8 border-b bg-[#fafafa] dark:bg-card" style={{ gridTemplateColumns: template }}>
            <span role="columnheader" aria-hidden />
            {columns.map((column) => {
              const Icon = ICON[column.kind];
              return (
                <span role="columnheader" key={column.key} className="flex items-center gap-1.5 border-l px-2 font-semibold">
                  <Icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="truncate">{column.label}</span>
                </span>
              );
            })}
            <span aria-hidden className="border-l" />
          </div>
          {rows.map((row, index) => (
            <div
              role="row"
              key={row.id}
              data-tour={rowTour?.(row, index)}
              className={cn(
                'group grid h-8 border-b border-black/[0.06] hover:bg-[#f7f7f7] dark:border-white/[0.06] dark:hover:bg-white/[0.03]',
                highlight?.has(row.id) && 'bg-[#7c3aed]/[0.06]'
              )}
              style={{ gridTemplateColumns: template }}
            >
              <span role="cell" className="flex items-center justify-center text-xs text-zinc-500">
                {onOpenRow ? (
                  <button
                    type="button"
                    onClick={() => onOpenRow(row)}
                    aria-label={openLabel?.(row)}
                    className="flex size-6 items-center justify-center rounded-sm hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                  >
                    {index + 1}
                  </button>
                ) : (
                  index + 1
                )}
              </span>
              {columns.map((column) => {
                const cell = row[column.key];
                return (
                  <span role="cell" key={column.key} className="flex min-w-0 items-center border-l border-black/[0.06] px-2 dark:border-white/[0.06]">
                    {typeof cell === 'object' ? <Chip {...cell} /> : <span className="truncate">{cell}</span>}
                  </span>
                );
              })}
              <span aria-hidden className="border-l border-black/[0.06] dark:border-white/[0.06]" />
            </div>
          ))}
          <div className="grid h-8 border-b bg-[#fafafa] text-muted-foreground dark:bg-card" style={{ gridTemplateColumns: template }} aria-hidden>
            <span className="flex items-center justify-center">
              <Plus className="size-4" />
            </span>
          </div>
        </div>
      </div>
      {footer && (
        <div className="absolute bottom-2 left-3 rounded-md bg-[#4f46e5]/10 px-2 py-0.5 font-app text-xs text-[#4338ca] dark:text-[#a5b4fc]">
          {footer}
        </div>
      )}
      {children}
    </div>
  );
}
