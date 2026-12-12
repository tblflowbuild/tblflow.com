import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, Info, Loader2, Mail, XCircle } from 'lucide-react';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Textarea } from '../../ui/textarea';
import { cn } from '../../ui/utils';
import { HREFLANG } from '@/config';
import { useDemo } from '../../context';
import type { AgentsTexts } from './texts';
import type { Decision } from './useRun';

const CARD = 'rounded-lg border bg-card p-3 text-sm shadow-sm';

export interface Draft {
  to: string;
  subject: string;
  body: string;
}

/** The email the agent wrote, with the three choices of the approver. */
export function ApprovalCard({ texts, draft, onApprove, onReject }: {
  texts: AgentsTexts;
  draft: Draft;
  onApprove: (body: string) => void;
  onReject: () => void;
}) {
  const { reducedMotion } = useDemo();
  const ref = useRef<HTMLDivElement>(null);
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState(draft.body);

  // On a narrow window the card is below the canvas: bring it into view.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  return (
    <div ref={ref} className={cn(CARD, 'border-warning/60')}>
      <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-warning">
        <Mail className="size-3.5" aria-hidden /> {texts.draft}
      </p>
      <dl className="space-y-1 text-xs">
        <Field label={texts.to} value={draft.to} />
        <Field label={texts.subject} value={draft.subject} />
      </dl>
      {editing ? (
        <Textarea aria-label={texts.bodyLabel} className="mt-2 min-h-40 text-xs" value={body} onChange={(e) => setBody(e.target.value)} autoFocus />
      ) : (
        <p className="mt-2 max-h-40 overflow-y-auto whitespace-pre-line rounded-md bg-muted/50 p-2 text-xs leading-relaxed">{body}</p>
      )}
      <div className="mt-3 flex flex-wrap gap-2" data-tour="approve">
        <Button size="sm" onClick={() => onApprove(body)}>
          {texts.approve}
        </Button>
        {!editing && (
          <Button size="sm" variant="outline" onClick={() => setEditing(true)}>
            {texts.edit}
          </Button>
        )}
        <Button size="sm" variant="outline" className="text-destructive" onClick={onReject}>
          {texts.reject}
        </Button>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-14 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words font-medium">{value}</dd>
    </div>
  );
}

interface Entry {
  at: number;
  text: string;
  tone: 'ok' | 'waiting' | 'refused' | 'running';
}

/** Log lines for the run so far. Offsets are seconds since the trigger. */
export function logEntries(texts: AgentsTexts, step: number, decision: Decision, vars: { order: string; name: string }): Entry[] {
  const fill = (s: string) => s.replace('{order}', vars.order).replace('{name}', vars.name);
  const entries: Entry[] = [];
  if (step >= 1) entries.push({ at: 0, text: fill(texts.logTrigger), tone: 'ok' });
  if (step >= 4) entries.push({ at: 2, text: fill(texts.logAgent), tone: 'ok' });
  if (step >= 4 && !decision) entries.push({ at: 3, text: fill(texts.logWaiting), tone: 'waiting' });
  if (decision === 'refused') entries.push({ at: 9, text: fill(texts.logRefused), tone: 'refused' });
  if (decision === 'approved') entries.push({ at: 9, text: fill(texts.logApproved), tone: 'ok' });
  if (step >= 5) entries.push({ at: 10, text: texts.logSent, tone: step === 5 ? 'running' : 'ok' });
  return entries;
}

const TONE_ICON = {
  ok: <CheckCircle2 className="size-3.5 shrink-0 text-success" aria-hidden />,
  waiting: <Clock className="size-3.5 shrink-0 text-warning" aria-hidden />,
  refused: <XCircle className="size-3.5 shrink-0 text-destructive" aria-hidden />,
  running: <Loader2 className="size-3.5 shrink-0 animate-spin text-info motion-reduce:animate-none" aria-hidden />,
};

/** Run journal: relative timestamps, status per line, the "nothing is sent" note. */
export function Journal({ texts, entries, decision, step }: { texts: AgentsTexts; entries: Entry[]; decision: Decision; step: number }) {
  const { locale } = useDemo();
  const rtf = new Intl.RelativeTimeFormat(HREFLANG[locale], { numeric: 'auto', style: 'short' });
  const now = entries.reduce((max, e) => Math.max(max, e.at), 0);
  const finished = step >= 6;
  const status =
    decision === 'refused' ? texts.status.refused : finished ? texts.success : step < 4 || decision ? texts.status.running : texts.status.waiting;
  return (
    <section className={CARD} aria-label={texts.logTitle}>
      <header className="mb-2 flex items-center justify-between gap-2">
        <h4 className="text-xs font-semibold">{texts.logTitle}</h4>
        <Badge variant="outline" className={cn('py-0 text-[10px]', decision === 'refused' ? 'text-destructive' : finished && 'text-success')}>
          {entries.length > 0 && status}
        </Badge>
      </header>
      <ol className="space-y-1.5">
        {entries.map((e) => (
          <li key={e.text} className="flex items-start gap-2 text-xs">
            {TONE_ICON[e.tone]}
            <span className="min-w-0 flex-1 break-words">{e.text}</span>
            <time className="shrink-0 text-[11px] text-muted-foreground">{rtf.format(e.at - now, 'second')}</time>
          </li>
        ))}
      </ol>
      {decision && (
        <p className="mt-2 flex items-start gap-1.5 border-t pt-2 text-[11px] text-muted-foreground">
          <Info className="mt-px size-3 shrink-0" aria-hidden /> {texts.demoNote}
        </p>
      )}
    </section>
  );
}
