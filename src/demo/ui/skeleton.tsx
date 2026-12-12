// Copied from the TblFlow app: packages/ui-lib/src/shadcn/ui/skeleton.tsx @ 983239d9b. Do not edit: run scripts/sync-app-ui.mjs.
import { cn } from './utils';

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('animate-pulse rounded-md bg-primary/10', className)} {...props} />;
}

export { Skeleton };
