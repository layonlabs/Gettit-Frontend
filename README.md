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

Open http://localhost:3000. It should show "Backend connected".

## Changing the look

- Colours, corner size and font: `src/app/theme.css`
- Logo: `src/components/shared/logo.tsx`
- Name and description: `src/config/app.config.ts`
