@AGENTS.md

# Gettit frontend

One Next.js site for customers, shops and admin. The product plan is in `../CLAUDE.md`.
Decide each part with the user first, then create its files. Show a preview before building or changing a screen.

- **Look:** the theme is "Sunny shop": navy and yellow. The main button and logo are navy in light mode and yellow in dark mode (`primary`). Errors are red (`destructive`). `scene-*` colours are only for the print shop drawing.
- **Colours** live only in `src/app/theme.css`. Use names such as `bg-primary` and `text-muted-foreground`. Tailwind colours such as `bg-red-500` are switched off. Never write a hex value in a component.
- **Light and dark mode** work like MyTripDude: always start in light, never follow the device, and change with a button inside the logged-in pages. Dark colours are under `.dark` in `theme.css` with the same names, so components need no `dark:` colours. Check every screen in both. The button is not built yet, so for now everyone sees light.
- **Lint:** no `eslint-disable` comments. Change the code instead.
- **Do not rely on colour alone** for success or errors. Always show words.
- **Corners:** always `rounded-md`, which is about 6px (`--radius` in `theme.css`). Exceptions: `rounded-full` for pills and profile pictures, and larger corners for big sheets.
- **Fields and buttons:** use `TextField` (label, `*` or "(optional)", prefix, error) from `components/shared/`, and `Button` / `buttonStyle` from `components/ui/button.tsx`.
- **Placeholders** are always an example that starts with "e.g.", such as "e.g. Sri Balaji Xerox". Instructions go in `hint`, under the field. Search and choose fields say what to do instead ("Choose state").
- **Checkboxes:** always `CheckField`, never the browser's own look. Its corners are `rounded-sm`, about 5px here. `rounded-lg` is 8px and too round, even if the editor suggests it.
- **Required fields:** pass `required` to our field parts. It shows the `*` and sets `aria-required`. Never put the browser's own `required` on an input. Zod does the checking.
- **Errors:** inline with `FieldError` when they belong to a field or show a countdown. Everything else is a `toast.error` from `react-hot-toast`.
- **Dropdowns:** never the browser's own. `SelectField` (short list), `SearchSelectField` (type to search, must pick) and `SuggestField` (suggestions, any text allowed) use Base UI and share `components/ui/field-styles.ts`.
- **Outside services:** never call one from the browser, and never put a secret in a `NEXT_PUBLIC_` value. Go through the backend. The only exception is drawing the Google map, with its own limited browser key. Settings are in `config/maps.config.ts`.
- **Addresses:** `MapPicker` in `components/address/`: search or current location, move the map under the pin, confirm, and the address fills in. Search and addresses use `lib/api/maps.api.ts`. The map needs `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY`. The key is required, and the site does not start or build without it. If Google doesn't load, it shows the current location and paste-a-link choices. Typing a PIN code fills in the city and state (`usePincode`).
- **Other shared parts:** `CheckField`, `FieldLabel` and `ActionMenu` (the small menu that opens beside a button) in `components/shared/`. Icons come from `lucide-react`.
- **Shop registration** is `/business/register`: four steps, with a card showing how customers will see the shop. Each Continue saves that step to a draft (`useShopDraft`), and the last step submits it. The Hours step shows open days, all on at first, but saves the closed ones. It warns about unusual hours without stopping them. "Open 24 hours" is a checkbox that locks both times, and is saved as 00:00 to 24:00. `/business` shows "Finish registering" for a draft, with what is saved and the next step, the waiting page, or a list when there are more shops. The form opens at the first unfinished step. The Location step first asks only for the spot. Once it is chosen, the heading changes and the address boxes appear, already filled in. Photos are not in the form: `shop-photos.tsx` is kept for the waiting page and is used once file storage is connected.
- **Waiting:** anything that waits for the backend shows a spinner and words at once. `Button` does it with `isBusy` and `busyText`. Elsewhere use `Spinner` from `components/ui/`, centred when it fills an empty box.
- **Phone keyboard:** long forms use `useFieldLift`, which moves the field being typed in above the keyboard. The login screens use `useKeyboardLift`, which raises the whole sheet.
- **Form checks** use zod, in `validators/*.validators.ts`, with everyday messages from `constants/`. The backend checks everything again.
- **Logo:** use `components/shared/logo.tsx` everywhere.
- **SEO:** every public page uses `buildPageMetadata` and is listed in `LANDING_PATHS`, which feeds the sitemap. Login, customer, shop and admin pages are always noindex. Only `APP_ENV=production` can show in Google, so use `staging` until launch.
- **Landing and home are different pages.** The landing page `/` is public: everyone can open it, logged in or not, and it never redirects. Its buttons say "Go to home" or "Go to your shop" for people who are logged in. `/home` is the customer's own page after login. Logged-in pages use `AppHeader` (logo to their home, account menu), and public pages use `SiteHeader`.
- **Landing page:** the first version has a hero, how it works, for shops, header and footer. FAQ, share picture and JSON-LD follow MyTripDude and come later.
- **Who can open what** is in `constants/access.constants.ts`: each private area, its role, its login page and its home. `src/proxy.ts` sends people without a login away early. Every private page must also start with `await requireRole(...)` from `lib/auth-guard.ts`, which is the real check. Public pages use `getVisitor()`. When the backend answers 401 on a private page, `fetcher.ts` opens that area's login page. Do not add `loading.tsx` above a private page without checking its redirect still works.
- **Not found, error and maintenance pages** share `StatusPage`. Never show or `console.log` an error's details in the browser.
- **Maintenance:** when the backend answers with the code `MAINTENANCE`, `fetcher.ts` and `requireRole` open `/maintenance`. That page goes back home by itself once the backend is ready.
- **Login** is one flow in `components/auth/`, used by `/login` (customer) and `/business/login` (shop). It links to `/legal/terms` and `/legal/privacy`, which are not built yet. After login, customers go to `/home` and shops to `/business`, which opens registration if they have no shop yet. Log in and log out reload the page, so nothing from the old login stays. Log out is in `AccountMenu`: only an icon in the header, with the name and number inside the menu. It never offers the page you are already on, or "Your shop" before there is one.
- **API calls** go through `lib/api/fetcher.ts` in the browser and `lib/api/server-fetcher.ts` on the Next.js server, with one `*.api.ts` or `*-server.api.ts` file per area. The browser calls `/api/v1` on this site, and Next.js passes it to the backend. This keeps login cookies separate for customer, shop and admin. The app and webhooks call the API address directly, and large files go straight to storage.
- **Phone numbers:** check with `isIndianMobile`, which uses the same package and version as the backend.
- **Config** comes from `config/` only. No `process.env` elsewhere.
- **Types** go in `types/`, enums and messages in `constants/`.
- **Page text lists** such as steps, titles and FAQs go in `data/*.data.ts`, like MyTripDude, never inside a component.
