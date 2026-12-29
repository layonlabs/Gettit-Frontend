# Gettit frontend

One Next.js site for customers, shops and admin. TypeScript and Tailwind.

## Run it on your Mac

First time only:

```sh
npm install
cp .env.example .env
```

Start the backend first (see `Gettit-Backend/README.md`), then:

```sh
npm run dev
```

Open http://localhost:3000. It should show "Backend connected". Log in at `/login` (customer) or `/business/login` (shop). The OTP is printed in the backend terminal.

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

- Set all three for both build and runtime. They are fixed when the site is built, so changing one needs a new deploy, not only a restart.
- Do not set `NODE_ENV`. The `Dockerfile` does it.
- Port: `3000`.
