# Loading: skeletons and spinners

Like MyTripDude: a page opens at once with a skeleton in its own shape, then its data comes in.

| File | What it does |
| --- | --- |
| `components/shared/skeleton.tsx` | One grey block. It does not pulse when the device asks for less movement |
| `components/shared/page-skeletons.tsx` | One skeleton for each page |
| `loading.tsx` beside a page | Shows that skeleton inside the page's normal menu |
| `layout.tsx` beside it | Checks the login first, so people who are logged out go straight to login |
| `components/shared/link-tabs.tsx` | Tabs kept in the URL. A click opens the tab and its skeleton at once, then the page loads that tab only |

- **Only the open tab is loaded.** The first tab loads with the page, and the others when they are clicked.
- `admin/shops/loading.tsx` and `business/shops/loading.tsx` are also shown while one shop opens, so they pick the skeleton from the address. Shop tabs are picked in `ShopTabSkeleton`: add each new one there. `[uuid]/loading.tsx` and `products/loading.tsx` use it too, because Next.js shows a folder's skeleton before the skeleton of the page inside it.
- A shop that is not approved has no navy box on Products. `ShopShell` marks it with `data-waiting`, and the skeleton leaves the box out.
- **After a change,** call `router.refresh()`, so the menu and the pages behind the Back button are right too.
- `AdminShell`, `ShopShell` and `ShopFormLayout` work without a user or a shop name while loading.
- **Spinners** are for small waits inside a page: buttons, switches, search and "Loading more…".
- One shop needs its own `loading.tsx` too, even when the list has one. Without it, Next.js loads the whole shop before opening it.
- **To check a skeleton,** slow the API down. On a fast computer it is gone too quickly to see.
