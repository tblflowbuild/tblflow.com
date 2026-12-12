import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, CircleCheck, Loader2, Sparkles } from 'lucide-react';
import { useDemo } from '../../context';
import { cn } from '../../ui/utils';

/** A mini table inside an answer. */
export interface MiniTable {
  head: readonly string[];
  rows: readonly (readonly string[])[];
}

export type Message =
  | { id: number; kind: 'user'; text: string }
  | { id: number; kind: 'think'; text: string; active: boolean }
  | { id: number; kind: 'tool'; label: string; done: boolean; result: string }
  | {
      id: number;
      kind: 'assistant';
      text: string;
      table?: MiniTable;
      outro?: string;
      action?: { label: string; onClick: () => void; tour: string };
      signup?: boolean;
    };

const TYPING_STEP_MS = 22;
const TYPING_CHARS = 2;

/** `**bold**` segments of a line, cut to `limit` visible characters. */
function bold(text: string, limit: number): ReactNode[] {
  let left = limit;
  return text.split('**').flatMap((part, i) => {
    if (left <= 0 || !part) return [];
    const shown = part.slice(0, left);
    left -= shown.length;
    return [i % 2 ? <strong key={i}>{shown}</strong> : <span key={i}>{shown}</span>];
  });
}

const plain = (text: string) => text.replaceAll('**', '');

/** Characters shown so far: all at once without motion, then progressively. */
function useTyping(total: number, onDone: () => void): number {
  const { reducedMotion } = useDemo();
  const [count, setCount] = useState(reducedMotion ? total : 0);
  useEffect(() => {
    if (count >= total) return;
    const timer = setTimeout(() => setCount((c) => c + TYPING_CHARS), TYPING_STEP_MS);
    return () => clearTimeout(timer);
  }, [count, total]);
  const finished = count >= total;
  useEffect(() => {
    if (finished) onDone();
  }, [finished, onDone]);
  return count;
}

function AssistantBubble({ message, signupLabel }: { message: Extract<Message, { kind: 'assistant' }>; signupLabel: string }) {
  const { signupUrl } = useDemo();
  const [typed, setTyped] = useState(false);
  const intro = plain(message.text);
  const outro = message.outro ? plain(message.outro) : '';
  const count = useTyping(intro.length + outro.length, () => setTyped(true));
  const introShown = Math.min(count, intro.length);
  const [introFull, outroFull] = [message.text, message.outro ?? ''];
  return (
    <div className="flex w-full justify-start gap-2 py-1">
      <div
        aria-hidden
        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
        style={{ background: 'linear-gradient(135deg,var(--ai-grad-1),var(--ai-grad-2))' }}
      >
        <Sparkles className="size-3.5" />
      </div>
      <div className="min-w-0 flex-1 space-y-2 break-words rounded-lg border border-violet-200/60 bg-violet-50/40 px-3 py-2 text-sm text-foreground dark:border-violet-900/40 dark:bg-violet-950/20">
        <span className="sr-only">{intro} {outro}</span>
        <p aria-hidden>{bold(introFull, introShown)}</p>
        {message.table && introShown >= intro.length && (
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                {message.table.head.map((h) => (
                  <th key={h} className="border-b px-2 py-1 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {message.table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="border-b px-2 py-1">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {outro && introShown >= intro.length && <p aria-hidden>{bold(outroFull, count - intro.length)}</p>}
        {typed && message.action && (
          <button
            type="button"
            data-tour={message.action.tour}
            onClick={message.action.onClick}
            className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-xs font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {message.action.label} <ArrowRight className="size-3.5" aria-hidden />
          </button>
        )}
        {typed && message.signup && (
          <a
            href={signupUrl}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#4f46e5] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#4338ca] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {signupLabel} <ArrowRight className="size-3.5" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}

export function MessageItem({ message, signupLabel }: { message: Message; signupLabel: string }) {
  const { reducedMotion } = useDemo();
  const enter = reducedMotion ? '' : 'animate-in fade-in-0 duration-150';
  switch (message.kind) {
    case 'user':
      return (
        <div className={cn('flex w-full justify-end py-1', enter)}>
          <p className="min-w-0 max-w-[85%] rounded-lg border bg-muted/50 px-3 py-2 text-sm break-words whitespace-pre-wrap">{message.text}</p>
        </div>
      );
    case 'think':
      return (
        <div className={cn('flex w-full flex-col gap-1.5 py-1.5', enter)}>
          <span className="text-sm text-muted-foreground">{message.text}</span>
          {message.active && (
            <div aria-hidden className="h-1 w-full overflow-hidden rounded-full bg-muted/40">
              <div className={cn('h-full w-1/3 rounded-full bg-[linear-gradient(90deg,var(--ai-grad-1),var(--ai-grad-3))]', !reducedMotion && 'animate-pulse')} />
            </div>
          )}
        </div>
      );
    case 'tool':
      return (
        <div className={cn('my-1 flex items-center gap-2 rounded-md border bg-muted/30 px-3 py-2 text-xs', enter)}>
          {message.done ? (
            <CircleCheck className="size-3.5 shrink-0 text-success" aria-hidden />
          ) : (
            <Loader2 className={cn('size-3.5 shrink-0 text-muted-foreground', !reducedMotion && 'animate-spin')} aria-hidden />
          )}
          <span className="flex-1 break-words text-muted-foreground">{message.label}</span>
          {message.done && <span className="shrink-0 font-medium">{message.result}</span>}
        </div>
      );
    case 'assistant':
      return (
        <div className={enter}>
          <AssistantBubble message={message} signupLabel={signupLabel} />
        </div>
      );
  }
}
