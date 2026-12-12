import { useEffect, useMemo, useState } from 'react';
import { Mail, Play, RefreshCw, Sparkles, UserCheck } from 'lucide-react';
import { APP_UI } from '@/data/appUi';
import { AppChrome } from '../../AppChrome';
import { fill, localize, useDemo } from '../../context';
import { COMPANY, formatDate, BASE_NAME, ORDERS } from '../../data/mirabelle';
import { EndCard, GuideHint, useGuide } from '../../tour';
import { Button } from '../../ui/button';
import { AgentTrace, Connector, NodeCard } from './Nodes';
import { ApprovalCard, Journal, logEntries, type Draft } from './Panels';
import { PROPS, PropertiesPanel, type PropRow } from './Properties';
import { TEXTS } from './texts';
import { nodeStates, useRun } from './useRun';

/** The late order of the story (Orders, id 2) and the date promised in the draft. */
const ORDER = ORDERS.find((o) => o.id === 2) ?? ORDERS[0]!;
const NEW_DATE = '2026-12-19';
/** Fictional recipient: the .example domain never resolves. */
const RECIPIENT = 'commandes@cafe-stanislas.example';
/** Pause between the visitor's decision and the end card, long enough to read the journal. */
const END_DELAY_MS = 2500;
const DOTS = { backgroundImage: 'radial-gradient(var(--canvas-dot) 1px, transparent 1px)', backgroundSize: '16px 16px' };

export default function Tour() {
  const { locale, reducedMotion } = useDemo();
  const texts = useMemo(() => localize(TEXTS[locale], locale), [locale]);
  const ui = APP_UI[locale];
  const words = COMPANY[locale];
  const orderRef = `#${ORDER.id}`;
  const approver = words.people[0] ?? '';

  const guide = useGuide(useMemo(() => texts.hints.map((hint, i) => ({ target: i === 0 ? 'test' : 'approve', hint })), [texts]));
  const run = useRun(reducedMotion);
  const [showEnd, setShowEnd] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const props = useMemo(() => localize(PROPS[locale], locale), [locale]);

  useEffect(() => {
    if (!guide.done) return;
    const timer = window.setTimeout(() => setShowEnd(true), END_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [guide.done]);

  const draft: Draft = useMemo(() => {
    const vars = { order: orderRef, product: ORDER.product, date: formatDate(locale, NEW_DATE), base: BASE_NAME };
    return { to: RECIPIENT, subject: fill(texts.subjectValue, vars), body: fill(texts.body, vars) };
  }, [texts, locale, orderRef]);

  const nodes = [
    { icon: RefreshCw, color: 'var(--resource-automation)', badge: ui.trigger, title: fill(texts.when, { field: words.fields.status, status: words.statuses.late }), subtitle: fill(texts.tableOf, { name: words.tables.orders }) },
    { icon: Sparkles, color: 'var(--resource-agent)', badge: ui.agent, title: texts.agent, subtitle: texts.agentSub },
    { icon: UserCheck, color: 'var(--resource-interface)', badge: ui.human, title: texts.approval, subtitle: texts.approvalSub },
    { icon: Mail, color: 'var(--resource-computer-use)', badge: ui.action, title: texts.send, subtitle: texts.sendSub },
  ];
  const rows: PropRow[][] = [
    [
      { label: props.table, value: words.tables.orders },
      { label: props.field, value: words.fields.status },
      { label: props.value, value: words.statuses.late },
    ],
    [
      { label: props.model, value: props.modelValue },
      { label: props.prompt, value: props.promptValue },
      { label: props.reads, value: `${words.tables.orders}, ${words.tables.clients}` },
    ],
    [
      { label: props.approver, value: approver },
      { label: props.delay, value: props.delayValue },
      { label: props.ifRefused, value: props.ifRefusedValue },
    ],
    [
      { label: props.recipient, value: fill(props.recipientValue, { table: words.tables.clients }) },
      { label: texts.subject, value: draft.subject },
      { label: props.body, value: props.bodyValue },
    ],
  ];
  const states = nodeStates(run.step, run.decision);
  const entries = logEntries(texts, run.step, run.decision, { order: orderRef, name: approver });

  const decide = (decision: 'approved' | 'refused') => {
    run.decide(decision);
    guide.reach('approve');
  };

  return (
    <div className="flex h-full flex-col">
      <AppChrome segments={[BASE_NAME, texts.name]} typeColor="var(--resource-automation)" />
      <div className="flex items-center justify-between gap-2 border-b px-4 pb-2">
        <h3 className="min-w-0 truncate text-sm font-medium">{texts.name}</h3>
        <Button
          size="sm"
          data-tour="test"
          disabled={run.step > 0}
          onClick={() => {
            run.start();
            guide.reach('test');
          }}
        >
          <Play className="size-3.5" aria-hidden /> {ui.test}
        </Button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
        <div role="group" aria-label={texts.region} className="flex flex-col items-center px-3 py-4 md:flex-1 md:overflow-y-auto" style={DOTS}>
          {nodes.map((node, i) => (
            <div key={i} className="flex w-full flex-col items-center">
              {i > 0 && <Connector />}
              <NodeCard
                {...node}
                texts={texts}
                state={states[i]!}
                tour={i === 2 ? 'approval' : undefined}
                selected={selected === i}
                onSelect={() => setSelected(selected === i ? null : i)}
              />
              {i === 1 && <AgentTrace step={run.step} texts={texts} />}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t p-3 md:w-80 md:shrink-0 md:overflow-y-auto md:border-t-0 md:border-l">
          {selected !== null && (
            <PropertiesPanel texts={props} title={nodes[selected]!.title} rows={rows[selected]!} onClose={() => setSelected(null)} />
          )}
          {selected === null && run.step === 0 && <p className="text-xs text-muted-foreground">{props.hint}</p>}
          {run.step >= 4 && !run.decision && (
            <ApprovalCard texts={texts} draft={draft} onApprove={() => decide('approved')} onReject={() => decide('refused')} />
          )}
          {run.step >= 1 && <Journal texts={texts} entries={entries} decision={run.decision} step={run.step} />}
        </div>
      </div>
      <GuideHint guide={guide} />
      {showEnd && <EndCard title={texts.endTitle} text={texts.endText} />}
    </div>
  );
}
