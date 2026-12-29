@AGENTS.md

# Gettit frontend

One Next.js site for customers, shops and admin. The product plan is in `../CLAUDE.md`.
Decide each part with the user first, then create its files. Show a preview before building or changing a screen.

- **Look:** the brand is not decided. Keep screens mid-fidelity in black, white and grey.
- **Colours** live only in `src/app/theme.css`. Use names such as `bg-primary` and `text-muted-foreground`. Tailwind colours such as `bg-red-500` are switched off. Never write a hex value in a component.
- **Light and dark mode** are both required, but dark is not built yet. Its colours go in `theme.css` under the same names, so components need no `dark:` colours. Once it exists, check every screen in both.
- **Do not rely on colour alone** for success or errors. Always show words.
- **Logo:** use `components/shared/logo.tsx` everywhere.
- **SEO:** every public page uses `buildPageMetadata` and is listed in `LANDING_PATHS`, which feeds the sitemap. Login, customer, shop and admin pages are always noindex. Only `APP_ENV=production` can show in Google, so use `staging` until launch.
- **Landing page** follows MyTripDude: header, footer, FAQ data, share picture and JSON-LD. Not built yet, needs a preview first.
- **Maintenance:** when the backend answers with the code `MAINTENANCE`, `fetcher.ts` opens `/maintenance`.
- **API calls** go through `lib/api/fetcher.ts`, with one `*.api.ts` file per area. The browser calls `/api/v1` on this site, and Next.js passes it to the backend. This keeps login cookies separate for customer, shop and admin. The app and webhooks call the API address directly, and large files go straight to storage.
- **Config** comes from `config/` only. No `process.env` elsewhere.
- **Types** go in `types/`, enums and messages in `constants/`.
