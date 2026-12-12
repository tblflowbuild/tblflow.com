import { useState } from 'react';
import * as Menu from '@radix-ui/react-dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { formatPrice, type Locale } from '@/config';
import { Chip } from '../../Grid';
import { STATUS_COLOR, type CompanyWords, type Order, type StatusKey } from '../../data/mirabelle';
import {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu';
import { useDemo } from '../../context';
import { cn } from '../../ui/utils';
import type { BaseTexts } from './texts';

/** The app's menu look. It portals into the demo (not <body>) so it keeps the demo's tokens. */
const MENU = 'z-50 min-w-[8rem] rounded-lg border border-border-high bg-popover p-1 text-popover-foreground shadow-lg';

const STATUS_ORDER: readonly StatusKey[] = ['new', 'production', 'late', 'shipped', 'delivered'];

interface KanbanProps {
  locale: Locale;
  texts: BaseTexts;
  words: CompanyWords;
  orders: readonly Order[];
  onMove: (id: number, status: StatusKey) => void;
  onExpand: (id: number) => void;
}

/** The app's kanban view: one stack per status; cards drag, or move from a menu. */
export function Kanban({ locale, texts, words, orders, onMove, onExpand }: KanbanProps) {
  const { stage } = useDemo();
  const [over, setOver] = useState<StatusKey | null>(null);
  return (
    <div className="flex h-full overflow-x-auto pb-2">
      {STATUS_ORDER.map((status) => {
        const cards = orders.filter((o) => o.status === status);
        return (
          <section
            key={status}
            aria-label={words.statuses[status]}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(status);
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => {
              e.preventDefault();
              setOver(null);
              const id = Number(e.dataTransfer.getData('text/plain'));
              if (id) onMove(id, status);
            }}
            className={cn('flex w-64 shrink-0 flex-col', over === status && 'bg-accent/50')}
          >
            <header className="flex items-center gap-2 px-3 py-2">
              <Chip label={words.statuses[status]} color={STATUS_COLOR[status]} />
              <span className="text-xs text-muted-foreground">{cards.length}</span>
            </header>
            <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 pb-2">
              {cards.length === 0 && <li className="text-xs text-muted-foreground">{texts.noCards}</li>}
              {cards.map((order) => (
                <li
                  key={order.id}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', String(order.id))}
                  className="flex cursor-grab flex-col gap-1 rounded-md border bg-card p-3 text-sm hover:border-primary/15"
                >
                  <div className="flex items-start justify-between gap-1">
                    <b className="min-w-0 font-semibold">{words.clients[order.client]}</b>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        aria-label={`${words.clients[order.client]} · ${texts.moveTo}`}
                        className="-mt-1 -mr-1 flex size-6 shrink-0 items-center justify-center rounded-sm hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                      >
                        <MoreHorizontal className="size-4" aria-hidden />
                      </DropdownMenuTrigger>
                      <DropdownMenuPortal container={stage.current}>
                        <Menu.Content align="end" sideOffset={4} className={MENU}>
                        <DropdownMenuItem onSelect={() => onExpand(order.id)}>{texts.expandCard}</DropdownMenuItem>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>{texts.moveTo}</DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            {STATUS_ORDER.filter((s) => s !== status).map((s) => (
                              <DropdownMenuItem key={s} onSelect={() => onMove(order.id, s)}>
                                {words.statuses[s]}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                      </Menu.Content>
                      </DropdownMenuPortal>
                    </DropdownMenu>
                  </div>
                  <span className="text-muted-foreground">{order.product}</span>
                  <span className="font-app-mono text-xs">{formatPrice(locale, order.amount)}</span>
                  <span className="text-xs text-muted-foreground">{words.people[order.owner]}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
