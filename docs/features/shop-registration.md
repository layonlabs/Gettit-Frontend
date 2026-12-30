# Registering a shop

`Shop → Location → Hours → Confirm`

- The page is `/business/register`: four steps (Shop, Location, Hours, Confirm), with a card showing how customers will see the shop.
- Each Continue saves that step to a draft (`useShopDraft`), and the last step submits it.
- Confirm shows everything they filled in, each part with an Edit link, and the terms checkbox below, because the owner agrees for each shop.
- Changing any detail clears the tick.
- Once Confirm was reached, the button in the other steps says "Save changes" and goes straight back to Confirm.
- The Hours step shows open days, all on at first, but saves the closed ones.
- It warns about unusual hours without stopping them.
- "Open 24 hours" is a checkbox that locks both times (they stay visible), and is saved as 00:00 to 24:00.
- `/business/shops` shows "Finish registering" for a draft, with what is saved and the next step.
- The form opens at the first unfinished step.
- The Location step first asks only for the spot.
- Once it is chosen, the heading changes and the address boxes appear, already filled in.
- Photos are not in the form: `shop-photos.tsx` is kept for the waiting page and is used once file storage is connected.

A rejected shop uses the same form, see `fix-shop.md`. The backend rules are in `Gettit-Backend/docs/features/shops.md`.
