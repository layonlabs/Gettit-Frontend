# Lists

Every list uses infinite scroll. There are no page numbers and no Next button.

| Part | What it does |
| --- | --- |
| `hooks/use-infinite-scroll.ts` | Calls `onLoadMore` when the end of the list is 400px away |
| `hooks/use-infinite-list.ts` | Keeps the items, asks for the ones after the last, and never shows one twice |
| `components/shared/load-more.tsx` | "Loading more…", or "We couldn't load more" with Try again |
| `components/shared/url-search-field.tsx` | Search box that writes `?search=` 0.3 seconds after typing stops |

## Making a new list

1. The page (server) reads the filters from the URL and loads the first part from the backend.
2. A client component calls `useInfiniteList(firstPage, loadAfter)` and shows `<LoadMore {...more} />` under the list. `loadAfter` must not change on every render (`useCallback`, or outside the component).
3. Give that component a `key` made from the filters, so a new search starts a new list.

Search, filters and sorting are always done by the backend. The URL keeps them, so a refresh, the back button and a shared link show the same list. How the backend sends the parts is in the backend's `docs/features/lists.md`.

Used by: `/admin/shops` (shops and changes), `/business/shops`, the shop switcher, a shop's products, and the product tabs in admin. The tabs load more while they are scrolled sideways, and a product opened from a link shows as the first tab until its part is loaded.
