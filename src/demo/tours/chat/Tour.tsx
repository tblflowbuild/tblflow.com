import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Filter, MessagesSquare } from 'lucide-react';
import { formatPrice, HREFLANG } from '@/config';
import { AppChrome } from '../../AppChrome';
import { fill, localize, useDemo } from '../../context';
import { BASE_NAME, COMPANY, formatDate, ORDERS, ordersGrid } from '../../data/mirabelle';
import { Grid, type Column, type Row } from '../../Grid';
import { EndCard, GuideHint, useGuide, type TourStep } from '../../tour';
import { Button } from '../../ui/button';
import { ChatPanel, type Suggestion } from './ChatPanel';
import type { Message } from './Messages';
import { TEXTS } from './texts';

type View = 'orders' | 'suppliers' | 'late';
type Answer = 'createTable' | 'late' | 'other';
type NewMessage = Message extends infer M ? (M extends Message ? Omit<M, 'id'> : never) : never;

/** Pause between two visible steps of a scripted answer. */
const STEP_MS = 700;
const SUPPLIER_DELAYS = [5, 8, 3, 12, 6];
const SUPPLIER_RATINGS = [4.6, 4.2, 4.8, 3.9, 4.4];

export default function Tour() {
  const { locale, texts, reducedMotion } = useDemo();
  const t = useMemo(() => localize(TEXTS[locale], locale), [locale]);
  const company = COMPANY[locale];
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<View>('orders');
  const [panelOpen, setPanelOpen] = useState(true);
  const [answered, setAnswered] = useState<ReadonlySet<Answer>>(new Set());
  const nextId = useRef(1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const steps = useMemo<TourStep[]>(
    () => [
      { target: 'suggest-table', hint: t.hints.createTable },
      { target: 'send', hint: t.hints.send },
      { target: 'suggest-late', hint: t.hints.late },
      { target: 'see-late', hint: t.hints.see },
    ],
    [t]
  );
  const guide = useGuide(steps);

  const add = useCallback((message: NewMessage) => setMessages((all) => [...all, { ...message, id: nextId.current++ } as Message]), []);
  const patch = useCallback((id: number, change: Partial<Message>) => setMessages((all) => all.map((m) => (m.id === id ? ({ ...m, ...change } as Message) : m))), []);

  const lateOrders = useMemo(() => ORDERS.filter((o) => o.status === 'late').sort((a, b) => a.due.localeCompare(b.due)), []);

  const showLate = useCallback(() => {
    setView('late');
    if (window.matchMedia('(max-width: 767px)').matches) setPanelOpen(false);
    guide.reach('see-late');
  }, [guide]);

  /** Runs the steps one after the other, or all at once without motion. */
  const play = useCallback(
    (script: Array<() => void>) => {
      if (reducedMotion) return script.forEach((step) => step());
      script.forEach((step, i) => timers.current.push(setTimeout(step, i * STEP_MS)));
    },
    [reducedMotion]
  );

  const answer = useCallback(
    (kind: Answer) => {
      const thinkId = nextId.current++;
      const think = (text: string) => setMessages((all) => [...all, { id: thinkId, kind: 'think', text, active: true }]);
      const stopThinking = () => patch(thinkId, { active: false });
      const tool = (label: string, result: string) => {
        const id = nextId.current++;
        return {
          start: () => setMessages((all) => [...all, { id, kind: 'tool', label, done: false, result }]),
          finish: () => patch(id, { done: true }),
        };
      };
      const finish = () => setBusy(false);

      if (kind === 'createTable') {
        const [create, fields, records] = [
          tool(t.tools.createTable, t.tools.success),
          tool(t.tools.addFields, t.tools.success),
          tool(fill(t.tools.addRecords, { n: 5 }), t.tools.success),
        ];
        const reply = fill(t.replies.createTable, { table: t.suppliers.name });
        play([
          () => think(t.thinking.createTable),
          () => { stopThinking(); create.start(); },
          () => { create.finish(); fields.start(); },
          () => { fields.finish(); records.start(); },
          () => { records.finish(); setView('suppliers'); },
          () => { add({ kind: 'assistant', text: reply }); finish(); },
        ]);
        return;
      }
      if (kind === 'late') {
        const read = tool(fill(t.tools.readRecords, { table: company.tables.orders }), fill(t.tools.records, { n: ORDERS.length }));
        const first = lateOrders[0];
        const table = {
          head: [t.replies.lateColumns.client, t.replies.lateColumns.amount, t.replies.lateColumns.due],
          rows: lateOrders.map((o) => [company.clients[o.client] ?? '', formatPrice(locale, o.amount), formatDate(locale, o.due)]),
        };
        const outro = fill(t.replies.lateOutro, {
          client: company.clients[first.client] ?? '',
          amount: formatPrice(locale, first.amount),
          date: formatDate(locale, first.due),
        });
        play([
          () => think(t.thinking.late),
          () => { stopThinking(); read.start(); },
          () => read.finish(),
          () => {
            add({
              kind: 'assistant',
              text: t.replies.lateIntro,
              table,
              outro,
              action: { label: fill(t.seeLate, { n: lateOrders.length }), onClick: showLate, tour: 'see-late' },
            });
            finish();
          },
        ]);
        return;
      }
      play([
        () => think(t.thinking.other),
        () => { stopThinking(); add({ kind: 'assistant', text: t.replies.other, signup: true }); finish(); },
      ]);
    },
    [add, patch, play, t, company, locale, lateOrders, showLate]
  );

  const submit = (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    const kind: Answer = text === t.prompts.createTable ? 'createTable' : text === t.prompts.late ? 'late' : 'other';
    add({ kind: 'user', text });
    setInput('');
    setBusy(true);
    setAnswered((done) => new Set(done).add(kind));
    if (kind === 'createTable') guide.reach('send');
    if (kind === 'late') guide.reach('suggest-late');
    answer(kind);
  };

  const fillInput = (text: string) => setInput(text);
  const heroChips: Suggestion[] = [
    { label: t.chips.summarize, onClick: () => fillInput(t.chips.summarize) },
    { label: t.chips.createTable, tour: 'suggest-table', onClick: () => { fillInput(t.prompts.createTable); guide.reach('suggest-table'); } },
    { label: t.chips.findData, onClick: () => fillInput(t.chips.findData) },
    { label: t.chips.reflect, onClick: () => fillInput(t.chips.reflect) },
  ];
  const heroSuggestions: Suggestion[] = t.suggestions.map((label) => ({ label, onClick: () => fillInput(label) }));
  const nextSuggestions: Suggestion[] = [
    ...(answered.has('late') ? [] : [{ label: t.prompts.late, tour: 'suggest-late', onClick: () => submit(t.prompts.late) }]),
    ...(answered.has('createTable') ? [] : [{ label: t.prompts.createTable, onClick: () => fillInput(t.prompts.createTable) }]),
  ];

  const { columns, rows, segments, footer, highlight, filter } = useScreen(view, locale, t, lateOrders);

  return (
    <div className="flex h-full min-h-0">
      <section className={panelOpen ? 'hidden min-w-0 flex-1 flex-col md:flex' : 'flex min-w-0 flex-1 flex-col'}>
        <AppChrome segments={segments} typeColor="var(--resource-table)" />
        <div className="flex min-h-0 flex-1 flex-col gap-2 px-4 pb-3">
          {filter && (
            <p className="flex w-fit items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs">
              <Filter className="size-3" aria-hidden /> {filter}
            </p>
          )}
          <div className="min-h-0 flex-1 overflow-hidden rounded-lg border">
            <Grid columns={columns} rows={rows} footer={footer} highlight={highlight} />
          </div>
        </div>
        {!panelOpen && (
          <Button variant="outline" size="sm" className="absolute right-4 bottom-4 z-30 bg-background" onClick={() => setPanelOpen(true)}>
            <MessagesSquare className="size-4" aria-hidden /> {t.reopen}
          </Button>
        )}
      </section>
      {panelOpen && (
        <ChatPanel
          t={t}
          messages={messages}
          input={input}
          busy={busy}
          heroChips={heroChips}
          heroSuggestions={heroSuggestions}
          nextSuggestions={nextSuggestions}
          signupLabel={texts.cta}
          onInput={setInput}
          onSend={() => submit(input)}
          onClose={() => setPanelOpen(false)}
        />
      )}
      <GuideHint guide={guide} />
      {guide.done && <EndCard title={t.end.title} text={t.end.text} />}
    </div>
  );
}

/** What the left side shows: the orders table, its late orders, or the new Suppliers table. */
function useScreen(view: View, locale: Parameters<typeof ordersGrid>[0], t: (typeof TEXTS)['fr'], lateOrders: typeof ORDERS) {
  const company = COMPANY[locale];
  return useMemo(() => {
    const orders = company.tables.orders;
    if (view !== 'suppliers') {
      const late = view === 'late';
      const { columns, rows } = ordersGrid(locale, late ? lateOrders : ORDERS);
      return {
        columns,
        rows,
        segments: [BASE_NAME, orders],
        footer: fill(t.records, { n: rows.length }),
        highlight: undefined,
        filter: late ? `${company.fields.status} = ${company.statuses.late}` : undefined,
      };
    }
    const c = t.suppliers.columns;
    const columns: Column[] = [
      { key: 'name', label: c.name, kind: 'text', width: 220 },
      { key: 'contact', label: c.contact, kind: 'text', width: 160 },
      { key: 'delay', label: c.delay, kind: 'number', width: 220 },
      { key: 'rating', label: c.rating, kind: 'number', width: 90 },
    ];
    const rating = new Intl.NumberFormat(HREFLANG[locale], { minimumFractionDigits: 1 });
    const rows: Row[] = t.suppliers.rows.map(([name, contact], i) => ({
      id: i + 1,
      name,
      contact,
      delay: String(SUPPLIER_DELAYS[i]),
      rating: rating.format(SUPPLIER_RATINGS[i]),
    }));
    return {
      columns,
      rows,
      segments: [BASE_NAME, t.suppliers.name],
      footer: fill(t.records, { n: rows.length }),
      highlight: new Set(rows.map((r) => r.id)) as ReadonlySet<Row['id']>,
      filter: undefined,
    };
  }, [view, locale, t, company, lateOrders]);
}
