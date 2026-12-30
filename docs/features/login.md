# Login

## Customers and shops

- Login is one flow in `components/auth/`, used by `/login` (customer) and `/business/login` (shop).
- It links to `/legal/terms` and `/legal/privacy`, which are not built yet.
- After login, customers go to `/home` and shops to `/business`, which opens registration if they have no shop yet.
- Log in and log out reload the page, so nothing from the old login stays.
- Log out is in `AccountMenu`: only an icon in the header, with the name and number inside the menu.
- It never offers the page you are already on, or "Your shop" before there is one.

## Admin

- Admin login is `/admin/login`: email and password, then a 6-digit code from the authenticator app (`AdminLoginForm`).
- It uses the same screen as the other logins, with `isCard`, so on computers the form is a white card on `canvas`.
- Password boxes always use `PasswordField`, which has the show and hide button.
- Wrong details only ever say "Invalid credentials." The word beside the logo for each area is in `AREA_LABELS`.

## Who can open what

- This is in `constants/access.constants.ts`: each private area, its role, its login page and its home.
- `src/proxy.ts` sends people without a login away early.
- Every private page must also start with `await requireRole(...)` from `lib/auth-guard.ts`, which is the real check.
- Public pages use `getVisitor()`.
- When the backend answers 401 on a private page, `fetcher.ts` opens that area's login page.
- A private page with a `loading.tsx` needs the same check in the `layout.tsx` next to it. Without it, the skeleton is sent first and the redirect only happens in the browser.

The backend rules are in `Gettit-Backend/docs/features/auth.md`.
