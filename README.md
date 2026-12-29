# Gettit frontend

One Next.js site for customers, shops and admin. TypeScript and Tailwind.

## Run it on your Mac

First time only:

```sh
npm install
cp .env.example .env
```

Put Gettit's Google browser key in `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY` in `.env`.

Start the backend first (see `Gettit-Backend/README.md`), then:

```sh
npm run dev
```

Open http://localhost:3000. Log in at `/login` (customer) or `/business/login` (shop). Admins log in at `/admin/login`, and are created with a command (see the backend's `docs/features/auth.md`). The OTP is printed in the backend terminal.

## Changing the look

- Colours, corner size and font: `src/app/theme.css`
- Logo: `src/components/shared/logo.tsx`
- Name and description: `src/config/app.config.ts`

## Deploy with Coolify

Built from the `Dockerfile`. The `staging` branch goes to staging, and `main` will go to production. Deploy the backend first.

| Variable | Staging value |
| --- | --- |
| `APP_ENV` | `staging`, which hides the site from Google |
| `FRONTEND_URL` | the address people open |
| `BACKEND_URL` | the backend's address |
| `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY` | public key that only draws the map. The secret key goes in the backend |

- Set them all for both build and runtime. They are fixed when the site is built, so changing one needs a new deploy, not only a restart.
- Do not set `NODE_ENV`. The `Dockerfile` does it.
- Port: `3000`.
