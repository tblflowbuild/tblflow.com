import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bot, Sparkles, User, X, Zap, type LucideIcon } from 'lucide-react';
import { formatPrice } from '@/config';
import { APP_UI, fill as fillApp } from '@/data/appUi';
import { AppChrome } from '../../AppChrome';
import { fill, localize, useDemo } from '../../context';
import { BASE_NAME, COMPANY } from '../../data/mirabelle';
import { EndCard, GuideHint, useGuide, type TourStep } from '../../tour';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Tabs, TabsList, TabsTrigger } from '../../ui/tabs';
import { cn } from '../../ui/utils';
import { MAP_TEXTS, type MapWords } from './texts';

type Exec = 'human' | 'automation' | 'agent';
type Lens = 'who' | 'costs' | 'ruptures';

interface StepData {
  exec: Exec;
  /** Index into the company's four people (human steps). */
  owner: number;
  /** Monthly cost, same in every language. */
  cost: number;
  minutes: number;
  /** Hours per month an automation would give back. */
  hoursSaved: number;
  /** Retyped by hand from the previous step. */
  retyped: boolean;
}

/** The fixed numbers of the process; the words are local to each language. */
const STEPS: readonly StepData[] = [
  { exec: 'human', owner: 0, cost: 310, minutes: 12, hoursSaved: 0, retyped: false },
  { exec: 'human', owner: 1, cost: 540, minutes: 25, hoursSaved: 6, retyped: true },
  { exec: 'agent', owner: 0, cost: 140, minutes: 8, hoursSaved: 0, retyped: false },
  { exec: 'human', owner: 2, cost: 780, minutes: 90, hoursSaved: 0, retyped: false },
  { exec: 'automation', owner: 0, cost: 90, minutes: 5, hoursSaved: 0, retyped: true },
  { exec: 'automation', owner: 3, cost: 160, minutes: 10, hoursSaved: 0, retyped: false },
];
const ENTRY_STEP = 1;
const MAX_COST = Math.max(...STEPS.map((s) => s.cost));
const TOTAL_COST = STEPS.reduce((sum, s) => sum + s.cost, 0);
const TOTAL_SAVINGS = 270;
const BREAKS = STEPS.filter((s) => s.retyped).length;
/** Darkest tint of the costs lens, in percent. */
const MAX_HEAT = 30;

const EXEC_ICON: Record<Exec, LucideIcon> = { human: User, automation: Zap, agent: Bot };
const EXEC_COLOR: Record<Exec, string> = {
  human: 'hsl(var(--muted-foreground))',
  automation: 'var(--resource-automation)',
  agent: 'var(--resource-agent)',
};
const EXEC_ORDER: readonly Exec[] = ['human', 'automation', 'agent'];

export default function Tour() {
  const { locale, reducedMotion } = useDemo();
  const words = useMemo(() => localize(MAP_TEXTS[locale], locale), [locale]);
  const ui = useMemo(() => localize(APP_UI[locale], locale), [locale]);
  const company = COMPANY[locale];

  const [lens, setLens] = useState<Lens>('who');
  const [open, setOpen] = useState<number | null>(null);
  const nodes = useRef<Array<HTMLButtonElement | null>>([]);

  const steps = useMemo<TourStep[]>(
    () => [
      { target: 'lens-costs', hint: words.hints.costs },
      { target: 'lens-ruptures', hint: words.hints.ruptures },
      { target: 'step', hint: words.hints.step },
      { target: 'close', hint: words.hints.close },
    ],
    [words]
  );
  const guide = useGuide(steps);
  const { reach } = guide;

  const closeSheet = useCallback(() => {
    setOpen((current) => {
      if (current !== null) queueMicrotask(() => nodes.current[current]?.focus());
      return null;
    });
    reach('close');
  }, [reach]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && closeSheet();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeSheet]);

  const money = (amount: number) => fillApp(ui.perMonth, { amount: formatPrice(locale, amount) });
  const lenses: Array<[Lens, string]> = [
    ['who', ui.lensWho],
    ['costs', ui.lensCosts],
    ['ruptures', ui.lensRuptures],
  ];

  return (
    <div className="flex h-full flex-col">
      <AppChrome segments={[BASE_NAME, words.process]} mode="map" />
      <div className="flex flex-wrap items-center gap-2 px-4 pb-2">
        <dl className="flex gap-2 text-xs">
          <Kpi label={ui.cost} value={money(TOTAL_COST)} />
          <Kpi label={ui.ruptures} value={String(BREAKS)} tone="text-destructive" />
          <Kpi label={ui.savings} value={money(TOTAL_SAVINGS)} tone="text-success" />
        </dl>
        <Tabs
          value={lens}
          onValueChange={(value) => {
            setLens(value as Lens);
            reach(`lens-${value}`);
          }}
          className="ml-auto"
        >
          <TabsList aria-label={words.process}>
            {lenses.map(([value, label]) => (
              <TabsTrigger key={value} value={value} data-tour={`lens-${value}`} className="text-xs">
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div
        className="@container relative min-h-0 flex-1 overflow-auto border-t"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--muted-foreground) / 0.3) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        <ol
          aria-label={words.mapLabel}
          className="mx-auto flex min-h-full flex-col items-stretch justify-center p-4 @4xl:flex-row @4xl:pb-16 @4xl:items-center"
        >
          {STEPS.map((step, i) => (
            <li key={i} className="flex flex-col items-stretch @4xl:min-w-0 @4xl:flex-1 @4xl:flex-row @4xl:items-center">
              {i > 0 && <Link broken={lens === 'ruptures' && step.retyped} />}
              <Node
                index={i}
                step={step}
                lens={lens}
                name={words.steps[i] ?? ''}
                typeLabel={ui[step.exec]}
                cost={formatPrice(locale, step.cost)}
                breaks={lens === 'ruptures' && step.retyped}
                selected={open === i}
                buttonRef={(el) => (nodes.current[i] = el)}
                onOpen={() => {
                  setOpen(i);
                  if (i === ENTRY_STEP) reach('step');
                }}
              />
            </li>
          ))}
        </ol>
        <Legend lens={lens} ui={ui} />
      </div>

      {open !== null && STEPS[open] && (
        <Sheet
          index={open}
          step={STEPS[open]}
          words={words}
          typeLabel={ui[STEPS[open].exec]}
          owner={company.people[STEPS[open].owner] ?? ''}
          costLabel={ui.cost}
          cost={money(STEPS[open].cost)}
          animated={!reducedMotion}
          onClose={closeSheet}
        />
      )}
      <GuideHint guide={guide} />
      {guide.done && <EndCard title={words.endTitle} text={words.endText} />}
    </div>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="rounded-lg border bg-card px-3 py-1.5">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className={cn('text-sm font-medium', tone)}>{value}</dd>
    </div>
  );
}

/** Arrow between two steps; dashed red where the data is retyped by hand. */
function Link({ broken }: { broken: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'h-4 shrink-0 self-center border-l-2 @4xl:h-0 @4xl:w-6 @4xl:border-l-0 @4xl:border-t-2',
        broken ? 'border-dashed border-destructive' : 'border-muted-foreground/60'
      )}
    />
  );
}

interface NodeProps {
  index: number;
  step: StepData;
  lens: Lens;
  name: string;
  typeLabel: string;
  cost: string;
  breaks: boolean;
  selected: boolean;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onOpen: () => void;
}

function Node({ step, lens, name, typeLabel, cost, breaks, selected, buttonRef, onOpen, index }: NodeProps) {
  const Icon = EXEC_ICON[step.exec];
  const color = EXEC_COLOR[step.exec];
  const heat = lens === 'costs' ? Math.round((step.cost / MAX_COST) * MAX_HEAT) : 0;
  return (
    <button
      ref={buttonRef}
      type="button"
      data-tour={index === ENTRY_STEP ? 'step' : undefined}
      aria-haspopup="dialog"
      onClick={onOpen}
      className={cn(
        'relative flex min-w-0 items-center gap-2.5 overflow-hidden rounded-xl border bg-card p-3 text-left shadow-xs transition-colors',
        'hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        '@4xl:h-[104px] @4xl:flex-col @4xl:items-start @4xl:justify-between',
        selected && 'border-foreground/40'
      )}
      style={heat ? { backgroundColor: `color-mix(in oklab, hsl(var(--destructive)) ${heat}%, hsl(var(--card)))` } : undefined}
    >
      {step.exec !== 'human' && <span aria-hidden className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: color }} />}
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-lg"
        style={{ color, backgroundColor: `color-mix(in oklab, ${color} 12%, transparent)` }}
      >
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1 @4xl:flex-none">
        <span className="block text-xs leading-tight font-semibold">{name}</span>
        <span className="mt-0.5 block text-[11px] text-muted-foreground">
          {typeLabel}
          {lens === 'costs' && <b className="ml-1.5 font-medium text-foreground">{cost}</b>}
        </span>
      </span>
      {lens === 'costs' && (
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-muted">
          <span className="block h-full bg-destructive/70" style={{ width: `${(step.cost / MAX_COST) * 100}%` }} />
        </span>
      )}
      {breaks && (
        <span className="absolute -top-0 right-1.5 rounded-b-md bg-[#dc2626] px-1.5 text-[11px] leading-5 font-semibold text-white" aria-hidden>
          1
        </span>
      )}
    </button>
  );
}

function Legend({ lens, ui }: { lens: Lens; ui: Record<string, string> }) {
  return (
    <div className="m-3 mt-0 w-fit rounded-lg border bg-popover px-3 py-2 text-[11px] text-muted-foreground shadow-xs @4xl:pointer-events-none @4xl:absolute @4xl:bottom-3 @4xl:left-3 @4xl:m-0">
      {lens === 'ruptures' ? (
        <span className="flex items-center gap-2">
          <span aria-hidden className="w-5 border-t-2 border-dashed border-destructive" />
          {fillApp(ui.retyping ?? '', { n: BREAKS })}
        </span>
      ) : (
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {EXEC_ORDER.map((exec) => (
            <li key={exec} className="flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-sm" style={{ backgroundColor: EXEC_COLOR[exec] }} />
              {ui[exec]}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface SheetProps {
  index: number;
  step: StepData;
  words: MapWords;
  typeLabel: string;
  owner: string;
  costLabel: string;
  cost: string;
  animated: boolean;
  onClose: () => void;
}

/** The app's step sheet: details, cost and time, recommendation. */
function Sheet({ index, step, words, typeLabel, owner, costLabel, cost, animated, onClose }: SheetProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);
  const Icon = EXEC_ICON[step.exec];
  const tools = words.tools[index] ?? [];
  return (
    <aside
      role="dialog"
      aria-labelledby="tf-map-sheet-title"
      className={cn(
        'absolute inset-y-0 right-0 z-30 flex w-full flex-col overflow-y-auto border-l bg-popover shadow-lg sm:w-[340px]',
        animated && 'animate-in slide-in-from-right duration-200'
      )}
    >
      <div className="flex items-start gap-2 border-b p-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">{fill(words.stepOf, { n: index + 1, total: STEPS.length })}</p>
          <h2 id="tf-map-sheet-title" className="mt-1 text-lg font-semibold">
            {words.steps[index]}
          </h2>
        </div>
        <Button ref={closeRef} data-tour="close" variant="ghost" size="icon" aria-label={words.close} onClick={onClose}>
          <X className="size-4" aria-hidden />
        </Button>
      </div>
      <Section title={words.details}>
        <Row label={words.runner}>
          <Badge variant="outline" className="gap-1 font-normal">
            <Icon className="size-3" aria-hidden /> {typeLabel}
          </Badge>
          {step.exec === 'human' && <span className="text-sm">{owner}</span>}
        </Row>
        <Row label={words.toolsLabel}>
          {tools.map((tool) => (
            <Badge key={tool} variant="secondary" className="font-normal">
              {tool}
            </Badge>
          ))}
        </Row>
      </Section>
      <Section title={words.costTime}>
        <Row label={words.duration}>{fill(words.minutes, { n: step.minutes })}</Row>
        <Row label={words.frequency}>{words.frequencyValue}</Row>
        <Row label={costLabel}>{cost}</Row>
      </Section>
      <Section title={words.recommendation}>
        {step.hoursSaved ? (
          <div className="rounded-lg border bg-card p-3">
            <p className="flex items-center gap-1.5 text-sm font-medium">
              <Sparkles className="size-4 text-resource-agent" aria-hidden /> {words.recTitle}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="font-medium text-success">{fill(words.recGain, { h: step.hoursSaved })}</span>
              <Badge variant="secondary" className="font-normal">
                {words.recLevel}
              </Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{words.recText}</p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">{words.noRec}</p>
        )}
      </Section>
    </aside>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-b p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[96px_1fr] items-center gap-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="flex flex-wrap items-center gap-1.5">{children}</span>
    </div>
  );
}
