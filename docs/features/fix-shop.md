# Fixing a rejected shop

`Rejected → owner changes it → Send again → we check it again`

- A rejected shop shows "What to fix" (`FixNote`) with the admin's exact words, and a "Fix and send again" button. The My shop tab has "Fix details". Only the owner sees the buttons (`canFix`).
- Both open `/business/register/[uuid]`. It is the registration form (`RegisterForm` with `fixReason`), so there is no second form.
- It opens on the last step with everything filled in. Each part has an Edit link, and the reason stays visible on every step.
- Each saved step is kept at once, but the shop stays rejected until "Send again". The owner agrees to the terms again.
- Nothing has to change, because the reason can be something like "Phone not answered".
- Back goes to the last step, and from there to the shop.
- A shop that is not rejected goes to its own page instead. Someone else's shop is not found.

The backend rules are in `Gettit-Backend/docs/features/shops.md`.
