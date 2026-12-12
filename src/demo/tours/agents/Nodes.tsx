import type { ElementType } from 'react';
import { CheckCircle2, Clock, Loader2, Minus, XCircle } from 'lucide-react';
import { Badge } from '../../ui/badge';
import { cn } from '../../ui/utils';
import { useDemo } from '../../context';
import type { NodeState } from './useRun';
import type { AgentsTexts } from './texts';

/** Node cards of the workflow editor (FlowCanvas.tsx in the app): icon disc, title, subtitle, kind badge. */
interface NodeCardProps {
  icon: ElementType;
  /** Disc colour: a CSS colour. */
  color: string;
  title: string;
  subtitle: string;
  badge: string;
  state: NodeState;
  tour?: string;
  texts: AgentsTexts;
  selected: boolean;
  onSelect: () => void;
}

export function NodeCard({ icon: Icon, color, title, subtitle, badge, state, tour, texts, selected, onSelect }: NodeCardProps) {
  return (
    <button
      type="button"
      data-tour={tour}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        'flex w-80 max-w-full items-center gap-3 rounded-lg border bg-card px-3 py-2.5 text-left shadow-sm transition-colors hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-ring',
        selected && 'ring-2 ring-primary/60',
        state === 'done' && 'border-success/60',
        state === 'waiting' && 'border-warning',
        state === 'refused' && 'border-destructive/60'
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: color }}>
        <Icon className="size-4 text-white" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        <Badge variant="outline" className="py-0 text-[10px]">
          {badge}
        </Badge>
        <StateIcon state={state} texts={texts} />
      </span>
    </button>
  );
}

function StateIcon({ state, texts }: { state: NodeState; texts: AgentsTexts }) {
  const { reducedMotion } = useDemo();
  const label = state === 'idle' ? undefined : texts.status[state];
  const common = 'size-3.5';
  const icon =
    state === 'running' ? (
      <Loader2 className={cn(common, 'text-info', !reducedMotion && 'animate-spin')} aria-hidden />
    ) : state === 'waiting' ? (
      <Clock className={cn(common, 'text-warning')} aria-hidden />
    ) : state === 'done' ? (
      <CheckCircle2 className={cn(common, 'text-success')} aria-hidden />
    ) : state === 'refused' ? (
      <XCircle className={cn(common, 'text-destructive')} aria-hidden />
    ) : state === 'skipped' ? (
      <Minus className={cn(common, 'text-muted-foreground')} aria-hidden />
    ) : (
      <span className="size-3.5 rounded-full border border-dashed border-muted-foreground/40" aria-hidden />
    );
  return (
    <span className="flex" role={label ? 'img' : undefined} aria-label={label}>
      {icon}
    </span>
  );
}

export function Connector() {
  return <div aria-hidden className="h-6 w-px bg-border" />;
}

/** What the agent is doing, line by line, under its node. */
export function AgentTrace({ step, texts }: { step: number; texts: AgentsTexts }) {
  const lines = [
    { text: texts.readOrder, done: step >= 3 },
    { text: texts.writing, done: step >= 4 },
  ].slice(0, Math.max(0, Math.min(step - 1, 2)));
  if (!lines.length) return null;
  return (
    <ul className="w-72 max-w-full space-y-1 rounded-md border border-dashed bg-muted/40 px-3 py-2 font-app-mono text-[11px] text-muted-foreground">
      {lines.map((line) => (
        <li key={line.text} className="flex items-center gap-1.5">
          {line.done ? (
            <CheckCircle2 className="size-3 shrink-0 text-success" aria-hidden />
          ) : (
            <Loader2 className="size-3 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden />
          )}
          {line.text}
        </li>
      ))}
    </ul>
  );
}
