import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { SIGNUP_TRIAL_URL, type Locale } from '@/config';
import { DEMO } from '@/data/demo';
import { DemoContext, localize, type Demo, type TourId } from './context';
import { TOURS } from './tours';
import { Skeleton } from './ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { TooltipProvider } from './ui/tooltip';

/** Long enough to read as the app loading, short enough not to wait for it. */
const LOADING_MS = 450;

/**
 * The demo: a window of the app with one tab per tour. It renders on the
 * server in its loading state (the skeleton), so the page shows the window at
 * once; the tours load in the browser, each when its tab opens.
 */
export default function DemoApp({ locale }: { locale: Locale }) {
  const texts = useMemo(() => localize(DEMO[locale], locale), [locale]);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<TourId | undefined>(TOURS[0]?.id);
  const [run, setRun] = useState(0);
  const [loading, setLoading] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // A fresh skeleton each time a tour (re)starts, as when the app opens a page.
  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), reducedMotion ? 0 : LOADING_MS);
    return () => window.clearTimeout(timer);
  }, [active, run, reducedMotion]);

  const index = TOURS.findIndex((tour) => tour.id === active);
  const current = TOURS[index];
  const following = TOURS[index + 1];

  const demo: Demo | null = current
    ? {
        locale,
        texts,
        tour: current.id,
        stage,
        signupUrl: `${SIGNUP_TRIAL_URL}&utm_source=site&utm_medium=demo&utm_content=${current.id}`,
        restart: () => setRun((n) => n + 1),
        next: following ? () => setActive(following.id) : undefined,
        reducedMotion,
      }
    : null;

  return (
    <div className="tf-demo overflow-hidden rounded-xl border bg-card text-left shadow-xl">
      <Tabs value={active} onValueChange={(value) => setActive(value as TourId)}>
        <div className="flex items-center gap-3 border-b bg-muted px-3 py-2">
          <span className="flex gap-1.5" aria-hidden>
            <i className="size-2.5 rounded-full bg-[#ff5f57]" />
            <i className="size-2.5 rounded-full bg-[#febc2e]" />
            <i className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          {TOURS.length > 0 && (
            <TabsList aria-label={texts.toursLabel} className="max-w-full overflow-x-auto">
              {TOURS.map((tour) => (
                <TabsTrigger key={tour.id} value={tour.id} aria-controls="tf-demo-stage">
                  {texts.tours[tour.id]}
                </TabsTrigger>
              ))}
            </TabsList>
          )}
          <span className="ml-auto hidden rounded-md bg-background px-3 py-1 text-xs text-muted-foreground md:block" aria-hidden>
            app.tblflow.com
          </span>
        </div>
      </Tabs>
      <div
        id="tf-demo-stage"
        ref={stage}
        role="region"
        aria-label={current ? texts.tours[current.id] : texts.eyebrow}
        aria-busy={loading}
        className="relative h-[560px] overflow-hidden bg-background sm:h-[620px]"
      >
        {!demo ? (
          <AppSkeleton label={TOURS.length ? texts.loading : texts.soon} showLabel={!TOURS.length} />
        ) : loading ? (
          <AppSkeleton label={texts.loading} />
        ) : (
          <DemoContext.Provider value={demo}>
            <TooltipProvider delayDuration={300}>
              <Suspense fallback={<AppSkeleton label={texts.loading} />}>
                <current.Component key={`${current.id}-${run}`} />
              </Suspense>
            </TooltipProvider>
          </DemoContext.Provider>
        )}
      </div>
    </div>
  );
}

/** The app's loading state: top bar, toolbar and rows. */
function AppSkeleton({ label, showLabel = false }: { label: string; showLabel?: boolean }) {
  return (
    <div className="flex h-full flex-col gap-4 p-4" aria-label={label} role="status">
      <div className="flex items-center gap-2">
        <Skeleton className="h-7 w-48 rounded-full" />
        <Skeleton className="ml-auto h-7 w-72 rounded-full" />
      </div>
      <Skeleton className="h-8 w-full max-w-xl" />
      <div className="flex flex-col gap-2">
        {Array.from({ length: 9 }, (_, i) => (
          <Skeleton key={i} className="h-7 w-full" style={{ opacity: 1 - i * 0.08 }} />
        ))}
      </div>
      {showLabel && <p className="m-auto text-sm text-muted-foreground">{label}</p>}
    </div>
  );
}
