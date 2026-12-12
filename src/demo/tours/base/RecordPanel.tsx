import { useEffect, useRef } from 'react';
import { Calendar, CircleCheck, Hash, History, Link2, Type, User, X } from 'lucide-react';
import { formatPrice } from '@/config';
import { Chip } from '../../Grid';
import { COMPANY, STATUS_COLOR, formatDate, type Order } from '../../data/mirabelle';
import { fill, useDemo } from '../../context';
import { cn } from '../../ui/utils';
import type { BaseTexts } from './texts';

/** The side record sheet of the app (expand record): title, fields, history. */
export function RecordPanel({ order, texts, onClose }: { order: Order; texts: BaseTexts; onClose: () => void }) {
  const { locale, reducedMotion } = useDemo();
  const w = COMPANY[locale];
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, [onClose]);

  const owner = w.people[order.owner] ?? '';
  const fields = [
    {
      Icon: Link2,
      label: w.fields.client,
      value: (
        <button
          type="button"
          title={texts.openClient}
          className="inline-flex items-center rounded-sm bg-muted px-1.5 text-[13px] leading-5 underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          {w.clients[order.client]}
        </button>
      ),
    },
    { Icon: Type, label: w.fields.product, value: order.product },
    { Icon: Hash, label: w.fields.amount, value: formatPrice(locale, order.amount) },
    { Icon: CircleCheck, label: w.fields.status, value: <Chip label={w.statuses[order.status]} color={STATUS_COLOR[order.status]} /> },
    { Icon: Calendar, label: w.fields.due, value: formatDate(locale, order.due) },
    {
      Icon: User,
      label: w.fields.owner,
      value: (
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="flex size-5 items-center justify-center rounded-full bg-muted text-[10px] font-medium">
            {owner.slice(0, 1)}
          </span>
          {owner}
        </span>
      ),
    },
  ];

  return (
    <aside
      role="dialog"
      aria-label={w.clients[order.client]}
      className={cn(
        'absolute inset-y-0 right-0 z-30 flex w-full flex-col border-l bg-background shadow-xl sm:w-[400px]',
        !reducedMotion && 'animate-in slide-in-from-right duration-200'
      )}
    >
      <header className="flex h-12 items-center gap-2 border-b px-4">
        <h2 className="min-w-0 flex-1 truncate text-xl font-semibold tracking-tight">{w.clients[order.client]}</h2>
        <button
          ref={closeButton}
          type="button"
          aria-label={texts.close}
          onClick={onClose}
          className="flex size-7 items-center justify-center rounded-md hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <X className="size-4" aria-hidden />
        </button>
      </header>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {fields.map(({ Icon, label, value }) => (
          <div key={label} className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Icon className="size-4" aria-hidden />
              {label}
            </div>
            <div className="text-sm">{value}</div>
          </div>
        ))}
        <section className="border-t pt-4">
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-medium">
            <History className="size-4" aria-hidden />
            {texts.history}
          </h3>
          <p className="text-sm text-muted-foreground">{fill(texts.statusChanged, { name: w.people[0] ?? '' })}</p>
        </section>
      </div>
    </aside>
  );
}
