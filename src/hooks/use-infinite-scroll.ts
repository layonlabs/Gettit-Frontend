import { useEffect, useState } from 'react';
import type { InfiniteScrollOptions } from '@/types/list.types';

const LOAD_EARLY_PX = 400;

export function useInfiniteScroll({ hasMore, onLoadMore }: InfiniteScrollOptions) {
  const [sentinel, setSentinel] = useState<Element | null>(null);

  useEffect(() => {
    if (!sentinel || !hasMore) return;
    const observer = new IntersectionObserver(
      ([hit]) => {
        if (hit?.isIntersecting) void onLoadMore();
      },
      { rootMargin: `${LOAD_EARLY_PX}px` },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinel, hasMore, onLoadMore]);

  return setSentinel;
}
