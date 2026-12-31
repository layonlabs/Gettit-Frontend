# Shop pages

What a shop owner sees after login.

## Layout

- Shop pages all use `ShopShell`: one light menu (`SideMenu`, shared with admin) and a white page.
- The menu has the logo, the shop (`ShopSwitcher`: letter, name, Open or Closed), the tabs, and the account at the bottom. Its menu opens to the right of it, going up.
- Clicking the shop opens a dropdown of your shops (`ShopOptions`). Choosing one keeps you on the same tab. It loads when first opened, and "See all shops" goes to the list.
- The breadcrumbs and the page use the full width and start beside the menu, the same as admin.
- On computers there are breadcrumbs (`Breadcrumbs`, shared with admin) on every page: Your shops › the shop › the tab, and Prices for one product. Phones have the top bar instead.
- Outside a shop the menu has two tabs, `ACCOUNT_TABS`: Your shops and Settings. Inside a shop it has the shop's tabs, and Settings opens from the account menu. See `settings.md`.
- On phones there is a top bar with "‹ Shops" and the shop's name, and the tabs are at the bottom.

## Shop box

`OpeningBox` is the navy box with the shop drawing. It is on Products, and on the Overview once the shop has prices.

- **The big words are worked out from the timing:** "Open now, until 9 PM" or "Closed now, opens tomorrow at 9 AM". Nobody presses them.
- **Accept orders** is the one switch, like the switch on a phone alarm. Never call it "open" or "close": the timing decides that. It stays off until the owner turns it on.
- Under it is only "Today", with its timing and a Change button. The weekly timing is not in the box, because on most days it says the same thing.
- "Change" opens `SpecialHoursModal` for today only: the two times, and under them "Open 24 hours" and "Closed all day" (`TimeFields`). Ticking one unticks the other and locks the times, which stay visible. Saving the usual hours again removes the change. It has no day to choose, only a link to My shop for the rest.
- **My shop has the other timings** (below).
- All of them save with `useSave`: the spinner, the message and the refresh.
- Never write "special hours" on the screen. Owners see "Today", "Open hours" and "Holidays".
- A `Switch` moves at once and shows its spinner inside the round part, so nothing beside it moves.
- The page updates by itself at the next opening or closing time, and at midnight (`useRefreshAt`).
- The box never says what is still missing before customers can order. The 3 steps on the Overview do that.
- The rules are in the backend's `docs/features/shop-opening.md`.

## My shop

The page shows the shop the way customers see it, with a pencil where something can be changed. No boxes inside boxes.

- **Top:** the photos across the page (`shop-photos.md`). With no photos, the shop drawing with the shop's own name.
- **Find us** (`FindUs`): map, address and phone.
- **Changing the name, address or phone** is in `change-shop-details.md`.
- **Open hours** (`OpenHours`): Monday to Sunday, with today in bold. Today is the shop's working day, so after midnight it can still be yesterday.
- **The pencil** opens a popup with all 7 days in one list (`HoursEditor`): a tick for each open day, its opening and closing time, and one Save. No day has to be opened first. "Open 24 hours" is the first choice in the opening times. After a time is changed, "Copy to all" gives every open day the same hours, with Undo. Tapping outside does not close it (`staysOnOutsideTap`), so nothing is lost by accident.
- **Holidays** (`Holidays`): "Add holiday" is `SpecialHoursModal` with a day to choose, up to 30 days ahead, and starts with "Closed all day".
- Only the owner of an approved shop can change timing.
- The backend sends `week`, 7 days. `lib/shop-hours.utils.ts` turns it into what the screens and forms need. Registration asks for one timing only and sends it as 7 days.

## Where they are

- `/business` only sends people on: to the form when there is no shop, straight to the shop when there is one, otherwise to the list at `/business/shops`.
- A shop is `/business/shops/[uuid]`, with tabs from `SHOP_TABS`.
- Now there are Overview, Products (`shop-products.md`) and My shop (`/details`, locked while we check).
- Never call a shop's page "Home": Overview is the shop's dashboard.
- Before the shop is live, the Overview shows one next step in a navy box (`NextStepBox`), then the 3 steps (`SetupList`) and the main facts about the shop. Never empty numbers.
- Keep it short.
- Payments and Orders get a tab when they are built.
- Every shop page starts with `requireShopOwner()` and `requireMyShop(uuid)`, which has only what the menu and the shop box need. The phone and address come from `loadShopDetails`, only on the Overview and My shop.

## Adding a shop

- This is only on the list: a button beside the title on computers, and `FloatingAddLink` on phones, a round + that can be moved to any corner and remembers it.
- Both are hidden while a draft is unfinished.

## Shopfront drawing

- `ShopFront` shows the status: dotted outline (not finished), shutter down (checking or needs a fix), half open (approved). With `isOpen` it shows the shutter up or down, and Open or Closed on the door.
- The status is always written in words too.

## About the owner

- The name and email belong to the person, so they are never in the shop form.
- `/business/about-you` asks once after the first shop login.
- Shop pages start with `await requireShopOwner()`, which sends people there until both are saved.
- Changing them later is in Settings (`settings.md`).

## Not built yet

Payments and Orders tabs, and staff.
