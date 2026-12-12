import { Fragment, type ReactNode } from 'react';
import {
  Bell,
  ChevronRight,
  Lock,
  MessagesSquare,
  Network,
  Plus,
  Search,
  Settings,
  Shield,
  Trash2,
  UserPlus,
  Workflow,
  Zap,
} from 'lucide-react';
import { useDemo } from './context';
import { cn } from './ui/utils';

/**
 * The app's top bar (sized on its own width, not the screen's: it also sits
 * beside the chat panel) (nav-chrome in the app): the breadcrumb pill on the left,
 * the base actions pill, then Create, search and the avatar. The icon row is
 * the app's resource dock; it is decoration here, so it is not focusable.
 */
const PILL = 'flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs shadow-xs';
const DOCK = [MessagesSquare, Settings, Network, Lock, Workflow, Trash2, Shield, UserPlus];

interface AppChromeProps {
  /** Breadcrumb after "TblFlow", last segment is the current page. */
  segments: string[];
  /** Resource colour dot before the trail (table, automation…). */
  typeColor?: string;
  mode?: 'map' | 'view';
  /** Replaces the right-hand actions (e.g. a tour's own button). */
  actions?: ReactNode;
}

export function AppChrome({ segments, typeColor, mode = 'view', actions }: AppChromeProps) {
  const { texts } = useDemo();
  const trail = ['TblFlow', ...segments];
  return (
    <div className="@container">
    <header className="flex items-center gap-2 px-4 pt-3 pb-2">
      <ol className={cn(PILL, 'min-w-0 max-w-[60%] @2xl:max-w-none')} aria-label="breadcrumb">
        {typeColor && <span className="size-1.5 shrink-0 rounded-xs" style={{ backgroundColor: typeColor }} />}
        {trail.map((label, i) => {
          const last = i === trail.length - 1;
          return (
            <Fragment key={i}>
              {/* A narrow window keeps the current page only. */}
              <li className={cn('min-w-0 items-center', last ? 'flex' : 'hidden @xl:flex')} aria-current={last ? 'page' : undefined}>
                <b className={cn('truncate', last ? 'font-semibold' : 'font-normal text-muted-foreground')}>{label}</b>
              </li>
              {!last && <ChevronRight aria-hidden className="hidden size-3 shrink-0 text-muted-foreground/60 @xl:block" />}
            </Fragment>
          );
        })}
      </ol>
      <div className="ml-auto flex items-center gap-1 rounded-full border bg-background p-1 shadow-xs">
        <div className="flex gap-0.5 rounded-full bg-muted p-0.5 text-xs" aria-hidden>
          {(['map', 'view'] as const).map((value) => (
            <span
              key={value}
              className={cn(
                'rounded-full px-2.5 py-1',
                value === mode ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground'
              )}
            >
              {texts.app[value]}
            </span>
          ))}
        </div>
        <span className="hidden items-center gap-1 px-2 text-xs text-muted-foreground @3xl:flex" aria-hidden>
          <Zap className="size-3.5" /> {texts.app.automate}
        </span>
        <span className="hidden items-center gap-2.5 px-2 text-muted-foreground @5xl:flex" aria-hidden>
          {DOCK.map((Icon, i) => (
            <Icon key={i} className="size-3.5" />
          ))}
        </span>
        <Bell className="mx-1.5 hidden size-3.5 text-muted-foreground @xl:block" aria-hidden />
        {actions ?? (
          <span className="flex items-center gap-1 rounded-full px-2 py-1 text-xs" aria-hidden>
            <Plus className="size-3.5" /> {texts.app.create}
          </span>
        )}
        <Search className="mx-1.5 size-3.5 text-muted-foreground" aria-hidden />
        <span
          aria-hidden
          className="size-[22px] rounded-full bg-[linear-gradient(135deg,var(--ai-grad-1),var(--ai-grad-3))]"
        />
      </div>
    </header>
    </div>
  );
}
