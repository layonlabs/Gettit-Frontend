@AGENTS.md

# Gettit frontend

One Next.js site for customers, shops and admin. The product plan is in `../CLAUDE.md`.
Decide each part with the user first, then create its files. Show a preview before building or changing a screen.

- **Look:** the theme is "Sunny shop": navy and yellow. The main button and logo are navy in light mode and yellow in dark mode (`primary`). Errors are red (`destructive`). `scene-*` colours are only for the print shop drawing.
- **Colours** live only in `src/app/theme.css`. Use names such as `bg-primary` and `text-muted-foreground`. Tailwind colours such as `bg-red-500` are switched off. Never write a hex value in a component.
- **Light and dark mode** work like MyTripDude: always start in light, never follow the device, and change with a button inside the logged-in pages. Dark colours are under `.dark` in `theme.css` with the same names, so components need no `dark:` colours. Check every screen in both. The button is not built yet, so for now everyone sees light.
- **Do not rely on colour alone** for success or errors. Always show words.
- **Corners:** always `rounded-md`. Exceptions: `rounded-full` for pills and profile pictures, and larger corners for big sheets.
- **Fields and buttons:** use `TextField` (label, `*` or "(optional)", prefix, error) from `components/shared/`, and `Button` / `buttonStyle` from `components/ui/button.tsx`.
- **Errors:** inline with `FieldError` when they belong to a field or show a countdown. Everything else is a `toast.error` from `react-hot-toast`.
- **Logo:** use `components/shared/logo.tsx` everywhere.
- **SEO:** every public page uses `buildPageMetadata` and is listed in `LANDING_PATHS`, which feeds the sitemap. Login, customer, shop and admin pages are always noindex. Only `APP_ENV=production` can show in Google, so use `staging` until launch.
- **Landing page** follows MyTripDude: header, footer, FAQ data, share picture and JSON-LD. Not built yet, needs a preview first.
- **Maintenance:** when the backend answers with the code `MAINTENANCE`, `fetcher.ts` opens `/maintenance`.
- **Login** is one flow in `components/auth/`, used by `/login` (customer) and `/business/login` (shop). It links to `/legal/terms` and `/legal/privacy`, which are not built yet. After login both go to the home page. `src/proxy.ts` sends someone who is already logged in with that role away from the login page. Log out is on the home page until the customer and shop menus exist.
- **API calls** go through `lib/api/fetcher.ts` in the browser and `lib/api/server-fetcher.ts` on the Next.js server, with one `*.api.ts` or `*-server.api.ts` file per area. The browser calls `/api/v1` on this site, and Next.js passes it to the backend. This keeps login cookies separate for customer, shop and admin. The app and webhooks call the API address directly, and large files go straight to storage.
- **Phone numbers:** check with `isIndianMobile`, which uses the same package and version as the backend.
- **Config** comes from `config/` only. No `process.env` elsewhere.
- **Types** go in `types/`, enums and messages in `constants/`.
