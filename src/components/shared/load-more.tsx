import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

interface LoadMoreProps {
  hasMore: boolean;
  hasFailed: boolean;
  sentinel: (element: Element | null) => void;
  onRetry: () => void;
  className?: string;
}

export function LoadMore({ hasMore, hasFailed, sentinel, onRetry, className = 'min-h-16 flex-wrap pt-3' }: LoadMoreProps) {
  if (!hasMore) return null;

  return (
    <div ref={sentinel} role="status" className={`flex items-center justify-center gap-x-2 text-muted-foreground ${className}`}>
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
