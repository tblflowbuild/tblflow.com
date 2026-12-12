import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { fill, useDemo } from './context';

/**
 * The guide of a tour: a list of steps, each pointing at an element marked
 * `data-tour="<target>"`. The tour calls `reach(target)` when the visitor does
 * what the step asks; clicking anything else is allowed and changes nothing.
 */
export interface TourStep {
  target: string;
  hint: string;
}

export interface Guide {
  index: number;
  total: number;
  step: TourStep | undefined;
  done: boolean;
  reach: (target: string) => void;
}

export function useGuide(steps: readonly TourStep[]): Guide {
  const [index, setIndex] = useState(0);
  const reach = useCallback(
    (target: string) => setIndex((i) => (steps[i]?.target === target ? i + 1 : i)),
    [steps]
  );
  return { index, total: steps.length, step: steps[index], done: index >= steps.length, reach };
}

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

const BUBBLE_WIDTH = 240;
const GAP = 10;

/** Ring around the current target and a bubble saying what to do. */
export function GuideHint({ guide }: { guide: Guide }) {
  const { stage, texts, reducedMotion } = useDemo();
  const [box, setBox] = useState<Box | null>(null);
  const target = guide.step?.target;

  useLayoutEffect(() => {
    const root = stage.current;
    if (!root || !target) return setBox(null);
    // Where keyboard focus goes if the focused control disappears (DemoApp).
    root.dataset.guide = target;
    const measure = () => {
      const el = root.querySelector<HTMLElement>(`[data-tour="${target}"]`);
      if (!el) return setBox(null);
      const r = el.getBoundingClientRect();
      const o = root.getBoundingClientRect();
      setBox({ top: r.top - o.top, left: r.left - o.left, width: r.width, height: r.height });
    };
    measure();
    // The target can move or appear after a state change, a resize or a scroll.
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    const mutations = new MutationObserver(measure);
    mutations.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-tour'] });
    root.addEventListener('scroll', measure, true);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      root.removeEventListener('scroll', measure, true);
      delete root.dataset.guide;
    };
  }, [stage, target]);

  if (!guide.step || !box) return null;
  const stageEl = stage.current;
  const stageWidth = stageEl?.clientWidth ?? 0;
  const stageHeight = stageEl?.clientHeight ?? 0;
  const below = box.top + box.height + GAP + 90 < stageHeight;
  const left = Math.max(8, Math.min(box.left + box.width / 2 - BUBBLE_WIDTH / 2, stageWidth - BUBBLE_WIDTH - 8));

  return (
    <>
      <div
        aria-hidden
        className={`pointer-events-none absolute z-40 rounded-md ring-2 ring-[#4f46e5] ring-offset-2 ring-offset-background ${reducedMotion ? '' : 'animate-pulse'}`}
        style={{ top: box.top, left: box.left, width: box.width, height: box.height }}
      />
      <div
        role="status"
        className="pointer-events-none absolute z-50 rounded-lg bg-[#4f46e5] px-3 py-2 text-xs text-white shadow-lg"
        style={{
          left,
          width: BUBBLE_WIDTH,
          ...(below ? { top: box.top + box.height + GAP } : { bottom: stageHeight - box.top + GAP }),
        }}
      >
        <span className="block text-[11px] opacity-80">
          {fill(texts.step, { n: guide.index + 1, total: guide.total })}
        </span>
        {guide.step.hint}
      </div>
    </>
  );
}

/** Last screen of a tour: what it showed, and the way to the real thing. */
export function EndCard({ title, text }: { title: string; text: string }) {
  const { texts, signupUrl, restart, next, stage } = useDemo();
  const cta = useRef<HTMLAnchorElement>(null);
  // Focus left in the demo window (a control now behind the card, a tab) moves to the card.
  useEffect(() => {
    if (stage.current?.closest('.tf-demo')?.contains(document.activeElement)) cta.current?.focus({ preventScroll: true });
  }, [stage]);
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-[2px]">
      <div role="dialog" aria-labelledby="tf-demo-end" className="w-full max-w-sm rounded-xl border bg-card p-6 text-center shadow-lg">
        <h3 id="tf-demo-end" className="text-lg font-medium">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{text}</p>
        <a
          ref={cta}
          data-end-focus
          href={signupUrl}
          className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-[#4f46e5] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#4338ca] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f46e5]"
        >
          {texts.cta}
        </a>
        <p className="mt-2 text-xs text-muted-foreground">{texts.ctaNote}</p>
        <div className="mt-4 flex justify-center gap-2">
          <Button variant="ghost" size="sm" onClick={restart}>
            <RotateCcw className="size-4" aria-hidden /> {texts.restart}
          </Button>
          {next && (
            <Button variant="outline" size="sm" onClick={next}>
              {texts.nextTour} <ArrowRight className="size-4" aria-hidden />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
