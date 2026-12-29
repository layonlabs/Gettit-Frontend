import { useCallback, useRef, useState } from 'react';
import type { ListPage } from '@/types/list.types';
import { useInfiniteScroll } from './use-infinite-scroll';

export function useInfiniteList<T extends { uuid: string }>(firstPage: ListPage<T>, loadAfter: (uuid: string) => Promise<ListPage<T>>) {
  const [items, setItems] = useState(firstPage.items);
  const [hasMore, setHasMore] = useState(firstPage.hasMore);
  const [hasFailed, setHasFailed] = useState(false);
  const isLoading = useRef(false);
  const lastUuid = items.at(-1)?.uuid;

  const loadMore = useCallback(async () => {
    if (!lastUuid || isLoading.current) return;
    isLoading.current = true;
    setHasFailed(false);
    try {
      const page = await loadAfter(lastUuid);
      setItems((shown) => {
        const seen = new Set(shown.map(({ uuid }) => uuid));
        return [...shown, ...page.items.filter(({ uuid }) => !seen.has(uuid))];
      });
      setHasMore(page.hasMore && page.items.length > 0);
    } catch {
      setHasFailed(true);
    } finally {
      isLoading.current = false;
    }
  }, [lastUuid, loadAfter]);

  const sentinel = useInfiniteScroll({ hasMore: hasMore && !hasFailed, onLoadMore: loadMore });
  return { items, more: { hasMore, hasFailed, sentinel, onRetry: loadMore } };
}
