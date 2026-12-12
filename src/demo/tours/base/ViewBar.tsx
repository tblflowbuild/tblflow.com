import { useEffect, useRef } from 'react';
import { ArrowUpDown, Columns3, EyeOff, Filter, Group, List, Plus, Table2 } from 'lucide-react';
import { cn } from '../../ui/utils';
import { Chip } from '../../Grid';
import type { BaseTexts } from './texts';

export type ViewKind = 'table' | 'kanban';

const ACTION =
  'flex h-7 items-center gap-1.5 rounded-md px-2 text-xs hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden';

interface ViewBarProps {
  texts: BaseTexts;
  view: ViewKind;
  onView: (view: ViewKind) => void;
  filterOpen: boolean;
  filterOn: boolean;
  onFilterOpen: (open: boolean) => void;
  onApplyFilter: () => void;
  fieldLabel: string;
  statusLabel: string;
  statusColor: string;
}

/** The app's view bar: view tabs, then the view's own actions. */
export function ViewBar(p: ViewBarProps) {
  const { texts, view, filterOpen, onFilterOpen } = p;
  const filterButton = useRef<HTMLButtonElement>(null);
  const popover = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      onFilterOpen(false);
      filterButton.current?.focus();
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!popover.current?.contains(target) && !filterButton.current?.contains(target)) onFilterOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [filterOpen, onFilterOpen]);

  const tabs = [
    { kind: 'table' as const, label: texts.table, Icon: Table2 },
    { kind: 'kanban' as const, label: texts.kanban, Icon: Columns3 },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1 px-4 pb-2">
      <button type="button" aria-label={texts.views} className={cn(ACTION, 'w-7 justify-center px-0')}>
        <List className="size-4" aria-hidden />
      </button>
      {tabs.map(({ kind, label, Icon }) => (
        <button
          key={kind}
          type="button"
          data-tour={`view-${kind}`}
          aria-pressed={view === kind}
          onClick={() => p.onView(kind)}
          className={cn(ACTION, 'border border-transparent', view === kind && 'border-border bg-accent font-medium')}
        >
          <Icon className="size-4" aria-hidden />
          {label}
        </button>
      ))}
      <button type="button" aria-label={texts.addView} className={cn(ACTION, 'w-7 justify-center border px-0')}>
        <Plus className="size-4" aria-hidden />
      </button>
      <span aria-hidden className="mx-1 h-4 w-px bg-border" />
      <button type="button" className={ACTION}>
        <EyeOff className="size-4" aria-hidden />
        {texts.hidden}
      </button>
      <div className="relative">
        <button
          ref={filterButton}
          type="button"
          data-tour="filter"
          aria-expanded={filterOpen}
          aria-haspopup="dialog"
          onClick={() => onFilterOpen(!filterOpen)}
          className={cn(ACTION, p.filterOn && 'bg-[#059669]/15 text-[#047857] dark:text-[#6ee7b7]')}
        >
          <Filter className="size-4" aria-hidden />
          {p.filterOn ? `${texts.filterBy}${p.fieldLabel}` : texts.filter}
        </button>
        {filterOpen && (
          <div
            ref={popover}
            role="dialog"
            aria-label={texts.filter}
            className="absolute top-full left-0 z-30 mt-1 w-[min(20rem,calc(100vw-3rem))] rounded-md border bg-popover p-3 text-sm shadow-md"
          >
            <p className="mb-2 text-xs text-muted-foreground">{texts.filterScope}</p>
            <button
              type="button"
              data-tour="filter-option"
              onClick={p.onApplyFilter}
              className="flex w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border p-2 text-left text-xs hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <span className="text-muted-foreground">{texts.where}</span>
              <span className="font-medium">{p.fieldLabel}</span>
              <span className="text-muted-foreground">{texts.is}</span>
              <Chip label={p.statusLabel} color={p.statusColor} />
            </button>
            <button type="button" className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <Plus className="size-3.5" aria-hidden />
              {texts.addCondition}
            </button>
          </div>
        )}
      </div>
      <button type="button" className={ACTION}>
        <ArrowUpDown className="size-4" aria-hidden />
        {texts.sort}
      </button>
      <button type="button" className={ACTION}>
        <Group className="size-4" aria-hidden />
        {texts.group}
      </button>
    </div>
  );
}
