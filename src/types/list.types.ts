export interface ListPage<T> {
  items: T[];
  hasMore: boolean;
}

export interface InfiniteScrollOptions {
  hasMore: boolean;
  onLoadMore: () => void | Promise<void>;
}
