# Shop pages

What a shop owner sees after login.

## Layout

- Shop pages all use `ShopShell`, which follows MyTripDude.
- On computers there are two side menus: a thin navy one for the whole account (logo, Shops, account at the bottom), and, only inside a shop, a white one with that shop's name, status and tabs.
- The thin one is always dark, using the `dark` class, and its selected item is yellow.
- Only that one is strong, and the selected tab beside it stays soft, so the two never compete.
- `Breadcrumbs` are in a white bar above every page (one component, and `lib/breadcrumbs.utils.ts` builds the trail from the URL), and the content fills the width on the `canvas` colour, with white cards.
- On phones there is a top bar with "‹ Shops" and the shop's name, and the tabs are at the bottom.

## Where they are

- `/business` only sends people on: to the form when there is no shop, straight to the shop when there is one, otherwise to the list at `/business/shops`.
- A shop is `/business/shops/[uuid]`, with tabs from `SHOP_TABS`.
- Now there are Overview, Products (`shop-products.md`) and Details (locked while we check).
- Never call a shop's page "Home": Overview is the shop's dashboard, and its breadcrumb ends at the shop's name.
- Before the shop is live it shows only the status and one short list, "Before customers can order" (`SetupList`: shop check, products, payments, and how many are done), never empty numbers.
- A line gets a button only once its page is built.
- Keep it short.
- Payments and Orders get a tab when they are built.
- Every shop page starts with `requireShopOwner()` and `requireMyShop(uuid)`.

## Adding a shop

- This is only on the list: a button beside the title on computers, and `FloatingAddLink` on phones, a round + that can be moved to any corner and remembers it.
- Both are hidden while a draft is unfinished.

## Shopfront drawing

- `ShopFront` shows the status: dotted outline (not finished), shutter down (checking or needs a fix), half open (approved).
- The status is always written in words too.

## About the owner

- The name and email belong to the person, so they are never in the shop form.
- `/business/about-you` asks once after the first shop login.
- Shop pages start with `await requireShopOwner()`, which sends people there until both are saved.
- Changing them later goes in Settings, not built yet.

## Not built yet

Payments and Orders tabs, photos, staff, changing details after approval, and Settings.
