@AGENTS.md

# Gettit frontend

One Next.js site for customers, shops and admin. The product plan is in `../CLAUDE.md`.
Decide each part with the user first, then create its files. Show a preview before building or changing a screen.

- **Look:** the theme is "Sunny shop": navy and yellow. The main button and logo are navy in light mode and yellow in dark mode (`primary`). Errors are red (`destructive`). `scene-*` colours are only for the shop and product drawings, and `banner` is the navy box.
- **Colours** live only in `src/app/theme.css`. Use names such as `bg-primary` and `text-muted-foreground`. Tailwind colours such as `bg-red-500` are switched off. Never write a hex value in a component.
- **Light and dark mode** work like MyTripDude: always start in light, never follow the device, and change with a button inside the logged-in pages. Dark colours are under `.dark` in `theme.css` with the same names, so components need no `dark:` colours. Check every screen in both. The button is not built yet, so for now everyone sees light.
- **Lint:** no `eslint-disable` comments. Change the code instead.
- **Do not rely on colour alone** for success or errors. Always show words.
- **Corners:** always `rounded-md`, which is about 6px (`--radius` in `theme.css`). Exceptions: `rounded-full` for pills and profile pictures, `rounded-xl` for the small menu (`ActionMenu`), and larger corners for big sheets.
- **Fields and buttons:** use `TextField` (label, `*` or "(optional)", prefix, error) from `components/shared/`, and `Button` / `buttonStyle` from `components/ui/button.tsx`.
- **No repeated code:** fields share `FieldFrame` and `fieldProps`, statuses use `StatusDot`. Small general helpers go in `lib/common.utils.ts`, never in a new file each. Before adding a file, look for a part that already does it.
- **Placeholders** are always an example that starts with "e.g.", such as "e.g. Sri Balaji Xerox". Instructions go in `hint`, under the field. Search and choose fields say what to do instead ("Choose state").
- **Checkboxes:** always `CheckField`, never the browser's own look. Its corners are `rounded-sm`, about 5px here. `rounded-lg` is 8px and too round, even if the editor suggests it.
- **Required fields:** pass `required` to our field parts. It shows the `*` and sets `aria-required`. Never put the browser's own `required` on an input. Zod does the checking.
- **Errors:** inline with `FieldError` when they belong to a field or show a countdown. Everything else is a `toast.error` from `react-hot-toast`. A toast that replaces the last one takes its id from `ToastId` in `app.constants.ts`.
- **Dropdowns:** never the browser's own. `SelectField` (short list), `SearchSelectField` (type to search, must pick) and `SuggestField` (suggestions, any text allowed) use Base UI and share `components/ui/field-styles.ts`.
- **Outside services:** never call one from the browser, and never put a secret in a `NEXT_PUBLIC_` value. Go through the backend. The only exception is drawing the Google map, with its own limited browser key. Settings are in `config/maps.config.ts`.
- **Addresses:** `MapPicker` in `components/address/`: search or current location, move the map under the pin, confirm, and the address fills in. Search and addresses use `lib/api/maps.api.ts`. The map needs `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY`. The key is required, and the site does not start or build without it. If Google doesn't load, it shows the current location and paste-a-link choices. Typing a PIN code fills in the city and state (`usePincode`).
- **Other shared parts:** `CheckField`, `FieldLabel` and `ActionMenu` (the small menu that opens beside a button) in `components/shared/`. Icons come from `lucide-react`.
- **Shop registration** is `/business/register`: four steps, each saved to a draft. See `docs/features/shop-registration.md`.
- **Fixing a rejected shop** is the same form at `/business/register/[uuid]`, never a second form. See `docs/features/fix-shop.md`.
- **Changing an approved shop's name or address** needs our approval, and the page keeps showing the old one. The note is one quiet line about the change, never the shop, and tapping it compares old and new. Anything that needs a phone and OTP uses `usePhoneOtp` and `OtpFields`. See `docs/features/change-shop-details.md`.
- **Shop products** are cards with a picture and a switch, and one price page for every product, built from its options. Pages with a Save button use `useLeaveGuard`. See `docs/features/shop-products.md`.
- **Pictures:** clicking one only opens it large (`PhotoViewer`), and changes are behind `PencilButton`. Choosing a photo uses `usePhotoPicker`, and a person is shown with `Avatar`. See `docs/features/shop-photos.md`.
- **Shop pages** all use `ShopShell`, start with `requireShopOwner()` and `requireMyShop(uuid)`, and never show empty numbers. A tab is added only when its page is built. The one switch for orders is "Accept orders", never "open" or "close". See `docs/features/shop-pages.md`.
- **Settings** is for the person, not the shop: `/business/settings`, a tab beside Your shops. A value that can't be changed uses `LockedField`, which explains itself when the lock is tapped, never a line of text under it. See `docs/features/settings.md`.
- **Skeletons:** every page that loads data has a `loading.tsx` with its own skeleton from `components/shared/page-skeletons.tsx`, in the same shape as the page. Tabs kept in the URL use `LinkTabs`, which opens the tab and shows its `skeleton` at once. Only the open tab's data is loaded. See `docs/features/loading.md`.
- **Waiting:** anything that waits for the backend shows a spinner and words at once. `Button` does it with `isBusy` and `busyText`. Elsewhere use `Spinner` from `components/ui/`, centred when it fills an empty box.
- **Phone keyboard:** long forms use `useFieldLift`, which moves the field being typed in above the keyboard. The login screens use `useKeyboardLift`, which raises the whole sheet.
- **Form checks** use zod, in `validators/*.validators.ts`, with everyday messages from `constants/`. The backend checks everything again.
- **Logo:** use `components/shared/logo.tsx` everywhere.
- **SEO:** every public page uses `buildPageMetadata` and is listed in `LANDING_PATHS`, which feeds the sitemap. Login, customer, shop and admin pages are always noindex, with `buildPrivateMetadata('Title')`. Only `APP_ENV=production` can show in Google, so use `staging` until launch.
- **Landing and home are different pages.** The landing page `/` is public: everyone can open it, logged in or not, and it never redirects. Its buttons say "Go to home" or "Go to your shop" for people who are logged in. `/home` is the customer's own page after login. Logged-in pages use `AppHeader` (logo to their home, account menu), and public pages use `SiteHeader`.
- **Landing page:** the first version has a hero, how it works, for shops, header and footer. FAQ, share picture and JSON-LD follow MyTripDude and come later.
- **Who can open what** is in `constants/access.constants.ts`. Every private page starts with `await requireRole(...)` or `requireShopOwner()`, which is the real check. A private page with a `loading.tsx` also needs the check in its `layout.tsx`, so the redirect happens before the skeleton is sent. See `docs/features/login.md`.
- **Not found, error and maintenance pages** share `StatusPage`. Never show or `console.log` an error's details in the browser.
- **Maintenance:** when the backend answers with the code `MAINTENANCE`, `fetcher.ts` and `requireRole` open `/maintenance`. That page goes back home by itself once the backend is ready.
- **Login** screens share `components/auth/`: `/login`, `/business/login` and `/admin/login`. Password boxes always use `PasswordField`. Wrong admin details only ever say "Invalid credentials." See `docs/features/login.md`.
- **Modals:** always `Modal` from `components/ui/modal.tsx`, for one short step that needs an answer. It is a sheet at the bottom on phones. It has a title bar with an X, an optional `picture`, then `ModalBody` and `ModalFooter`, which has the Cancel button built in (`onCancel`), so only add the main button. Colours such as `bg-black` do nothing here: the dark behind it is `bg-overlay`. Use the `danger` button for reject and delete.
- **Tabs and switches:** `LinkTabs` for tabs that the URL keeps, `ProductTabs` for the products in admin, `PageTabs` for the pages of an area, `Switch` for on and off, and `SwitchRow` when the whole row is the switch. An admin switch that affects every shop asks in a `Modal` before turning off.
- **Admin pages** use `AdminShell`: the same light menu (`SideMenu`) and phone bar (`PhoneBar`) as the shop pages, with `Breadcrumbs`. `/admin` opens `/admin/shops`. New admin pages are added to `ADMIN_PAGES`. Details are in `docs/features/admin-shops.md` and `admin-products.md`.
- **Lists** always use infinite scroll with `useInfiniteList` and `LoadMore`, never page numbers. Search, filters and sorting are done only by the backend, and the URL keeps them, so a refresh shows the same list. Search boxes use `UrlSearchField`. See `docs/features/lists.md`.
- **Feature files:** every finished feature gets its own file in `docs/features/`.
- **Store:** none yet, because the server loads the user and shop for each page. Add `zustand` in `stores/`, like MyTripDude, when orders are built (new-order count and sound, and the customer's order before login).
- **API calls** go through `lib/api/fetcher.ts` in the browser and `lib/api/server-fetcher.ts` on the Next.js server, with one `*.api.ts` or `*-server.api.ts` file per area. The browser calls `/api/v1` on this site, and Next.js passes it to the backend. This keeps login cookies separate for customer, shop and admin. The app and webhooks call the API address directly, and large files go straight to storage.
- **Phone numbers:** check with `isIndianMobile`, which uses the same package and version as the backend.
- **Config** comes from `config/` only. No `process.env` elsewhere.
- **Types** go in `types/`, never in another file. The only exception is a component's own `...Props`, which stays in that component's file, enums and messages in `constants/`. A fixed value such as `'owner'` is always an enum, and every regex goes in `constants/patterns.constants.ts`. Never write either by hand in other files.
- **Page text lists** such as steps, titles and FAQs go in `data/*.data.ts`, like MyTripDude, never inside a component.
