import { useEffect, useRef, type KeyboardEvent } from 'react';
import { ChevronDown, ChevronRight, Clock, Globe, Mic, Plus, Settings, Send } from 'lucide-react';
import { cn } from '../../ui/utils';
import { MessageItem, type Message } from './Messages';
import type { ChatTexts } from './texts';

const ICON_BUTTON = 'flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground';
const CHIP = 'rounded-full border bg-background px-3 py-1.5 text-left text-sm hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden';

export interface Suggestion {
  label: string;
  /** `data-tour` of the chip. */
  tour?: string;
  onClick: () => void;
}

interface ChatPanelProps {
  t: ChatTexts;
  messages: readonly Message[];
  input: string;
  busy: boolean;
  /** Chips under the hero (no conversation yet) and above the input (after). */
  heroChips: readonly Suggestion[];
  heroSuggestions: readonly Suggestion[];
  nextSuggestions: readonly Suggestion[];
  signupLabel: string;
  onInput: (text: string) => void;
  onSend: () => void;
  onClose: () => void;
}

/** The app's chat panel (ChatPanel + the unified chat), 380 px wide beside the table. */
export function ChatPanel({ t, messages, input, busy, heroChips, heroSuggestions, nextSuggestions, signupLabel, onInput, onSend, onClose }: ChatPanelProps) {
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const hasMessages = messages.length > 0;

  // Keep the newest line in view as the answer grows.
  useEffect(() => {
    const el = log.current;
    if (!hasMessages || !el?.firstElementChild) return;
    const scroll = () => el.scrollTo({ top: el.scrollHeight });
    const observer = new ResizeObserver(scroll);
    observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [hasMessages]);

  // A suggestion fills the field: put the caret there for Enter.
  useEffect(() => {
    if (input) field.current?.focus({ preventScroll: true });
  }, [input]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
  };
  const onFieldKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    onSend();
  };

  const composer = (
    <div className="rounded-xl border bg-background shadow-xs">
      <textarea
        ref={field}
        value={input}
        disabled={busy}
        onChange={(e) => onInput(e.target.value)}
        onKeyDown={onFieldKey}
        placeholder={t.placeholder}
        aria-label={t.placeholder}
        rows={hasMessages ? 2 : 3}
        className="block w-full resize-none bg-transparent px-4 pt-3 pb-2 text-sm outline-hidden placeholder:text-muted-foreground disabled:opacity-60"
      />
      <div className="flex items-center gap-1.5 px-3 pb-2" aria-hidden>
        <span className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
          <Globe className="size-3.5" /> {t.model} <ChevronDown className="size-3" />
        </span>
      </div>
      <div className="flex items-center justify-between px-3 pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className={cn(ICON_BUTTON, 'border')}><Plus className="size-3" /></span>
          <span className={cn(ICON_BUTTON, 'border')}><Globe className="size-3" /></span>
          <span className="flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
            {t.mode} <ChevronDown className="size-3" />
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={cn(ICON_BUTTON, 'border')} aria-hidden><Mic className="size-3" /></span>
          <button
            type="button"
            data-tour="send"
            aria-label={t.send}
            disabled={busy || !input.trim()}
            onClick={onSend}
            className="flex size-7 items-center justify-center rounded-full text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:opacity-25"
            style={{ background: 'linear-gradient(135deg,var(--ai-grad-1),var(--ai-grad-2),var(--ai-grad-3))' }}
          >
            <Send className="size-3" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );

  const chips = (items: readonly Suggestion[], className: string) =>
    items.map((s) => (
      <button key={s.label} type="button" data-tour={s.tour} onClick={s.onClick} className={className}>
        {s.label}
      </button>
    ));

  return (
    <aside
      aria-label={t.title}
      onKeyDown={onKeyDown}
      className="flex h-full w-full min-w-0 shrink-0 flex-col border-l bg-background md:w-[380px] dark:border-border/70"
    >
      <div className="flex items-center justify-between gap-2 border-b px-3 py-2.5">
        <span className="truncate text-sm font-semibold">{t.title}</span>
        <div className="flex items-center gap-1 rounded-full border bg-background p-1 shadow-xs">
          <span aria-hidden className="flex items-center gap-1 px-1.5 text-xs text-muted-foreground">
            <Plus className="size-3" /> <span className="hidden sm:inline">{t.newChat}</span>
          </span>
          <span aria-hidden className={ICON_BUTTON}><Clock className="size-[13px]" /></span>
          <span aria-hidden className={ICON_BUTTON}><Settings className="size-[13px]" /></span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            title={t.close}
            className={cn(ICON_BUTTON, 'hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden')}
          >
            <ChevronRight className="size-[15px]" aria-hidden />
          </button>
        </div>
      </div>

      <div ref={log} role="log" aria-label={t.conversation} className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
        {hasMessages ? (
          <div className="px-3 py-2">
            {messages.map((m) => (
              <MessageItem key={m.id} message={m} signupLabel={signupLabel} />
            ))}
          </div>
        ) : (
          <div className="px-4 py-6">
            <div className="flex items-center gap-3 px-2 pb-5">
              <div className="flex size-11 items-center justify-center rounded-lg border bg-muted/40" aria-hidden>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                  <path d="M12 6V2H8m7 9v2M2 12h2m16 0h2m-2 4a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2zM9 11v2" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{t.assistant}</h3>
                <p className="text-xs text-muted-foreground">{t.tagline}</p>
              </div>
            </div>
            {composer}
            <div className="mt-4 flex flex-wrap gap-2">{chips(heroChips, CHIP + ' font-medium')}</div>
            <div className="mt-2 flex flex-wrap gap-2">{chips(heroSuggestions, CHIP + ' text-xs text-muted-foreground')}</div>
          </div>
        )}
      </div>

      {hasMessages && (
        <div className="shrink-0 space-y-2 border-t px-3 pt-2 pb-2">
          {nextSuggestions.length > 0 && <div className="flex flex-wrap gap-2">{chips(nextSuggestions, CHIP + ' text-xs')}</div>}
          {composer}
        </div>
      )}
      <p className="shrink-0 px-4 pb-2 text-center text-[11px] text-muted-foreground">{t.simulated}</p>
    </aside>
  );
}
