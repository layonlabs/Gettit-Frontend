import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

interface LoadMoreProps {
  hasMore: boolean;
  hasFailed: boolean;
  sentinel: (element: Element | null) => void;
  onRetry: () => void;
}

export function LoadMore({ hasMore, hasFailed, sentinel, onRetry }: LoadMoreProps) {
  if (!hasMore) return null;

  return (
    <div ref={sentinel} role="status" className="flex min-h-16 flex-wrap items-center justify-center gap-x-2 pt-3 text-muted-foreground">
      {hasFailed ? (
        <>
          We couldn&apos;t load more.
          <Button variant="link" onClick={onRetry}>
            Try again
          </Button>
        </>
      ) : (
        <>
          <Spinner className="size-5" />
          Loading more…
        </>
      )}
    </div>
  );
}
