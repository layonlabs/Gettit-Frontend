# Admin: approving shops

`/admin` opens `/admin/shops`. Every page starts with `requireRole(UserRole.ADMIN)` and uses `AdminShell`.

## The list: `/admin/shops`

- Tabs: New shops, Changes, Approved, Rejected (`?status=`), each with its number. `?search=` finds a shop, owner, phone or area, and stays when the tab changes. See `lists.md`.
- **Changes** (`ChangeTable`) has one row for each approved shop that asked for a new name or address, with what it wants. Search finds the new name too.
- New shops and changes are oldest first. After 24 hours the time turns bold with a red dot (`WaitingTime`).

## One shop: `/admin/shops/[uuid]`

- Map with the pin, address, and links to Street View and Google Maps. They open Google's own site and cost nothing. If the map does not load, the links still work.
- "Is this shop registered twice?" shows shops with the same phone, or the same name and PIN code.
- **Reject** and **Approve** are beside the shop's name, and fixed at the bottom on phones. Each opens a `Modal` (`components/ui/modal.tsx`), which slides up from the bottom on phones.
- **Approve** only asks to confirm, because there is no undo yet. A checklist here was tried and removed, because nothing was saved.
- **Reject** needs a reason. The quick choices (`QUICK_REASONS`) fill the box, and it can be changed. The owner reads exactly this text.
- After a decision the list opens again. If another admin decided first, a message says so and the page shows their decision.
- What the owner does after a rejection is in `fix-shop.md`.
- The decision carries `submittedAt`. If the owner sent new details after the page was opened, nothing is decided: a message says so and the new details appear.
- **History** (`ShopHistory`) is a vertical timeline that reads from top to bottom: registration started, submitted, rejected with the reason, submitted again, and last where the shop is now ("Waiting for approval"). Each line has the date, time and who did it. It is beside the details on computers. On phones it is below them, or above them once there is a decision.
- Each decision has the time its version was submitted, so every submission is listed. Decisions older than that column have none, and that line is skipped.
- A decided shop has no buttons.

## Changes to an approved shop

`ChangeReview` shows a box for each waiting change on the shop's page, oldest first. The shop itself stays "Approved".

- "Customers see now" and "After you approve" are side by side (`ChangeCompare`, also used in the owner's popup).
- **Name:** the shop's photos to compare with the board, or the shop's number to call when there are none. Another shop with the new name at the same PIN code is pointed out, but not blocked, because real shops can share a name.
- **Address:** both maps, how far the pin moved, and Street View and Google Maps for the new place. The usual map lower down is hidden then, so Google counts fewer maps.
- Name and address are decided separately. Reject needs a reason, which the owner reads in My shop.
- After a decision the page stays open, because the other change may still wait. A decided box goes away, and a message at the top confirms it.
- If the owner cancelled it or another admin decided first, a message says so and the box goes away.
- Every decided change is in the history with old → new, who decided, and the reason.

## Not built yet

Undoing an approval, and admin pages for orders, problems and payouts.
