# Admin: approving shops

`/admin` opens `/admin/shops`. Every page starts with `requireRole(UserRole.ADMIN)` and uses `AdminShell`.

## The list: `/admin/shops`

- Tabs: Waiting, Approved, Rejected (`?status=`), each with its number. `?search=` finds a shop, owner, phone or area, and stays when the tab changes. See `lists.md`.
- Waiting shops are oldest first. After 24 hours the time turns bold with a red dot.

## One shop: `/admin/shops/[uuid]`

- Map with the pin, address, and links to Street View and Google Maps. They open Google's own site and cost nothing. If the map does not load, the links still work.
- "Is this shop registered twice?" shows shops with the same phone, or the same name and PIN code.
- **Reject** and **Approve** are beside the shop's name, and fixed at the bottom on phones. Each opens a `Modal` (`components/ui/modal.tsx`), which slides up from the bottom on phones.
- **Approve** only asks to confirm, because there is no undo yet. A checklist here was tried and removed, because nothing was saved.
- **Reject** needs a reason. The quick choices (`QUICK_REASONS`) fill the box, and it can be changed. The owner reads exactly this text.
- After a decision the list opens again. If another admin decided first, a message says so and the page shows their decision.
- A decided shop shows who decided, when and why, with no buttons.

## Not built yet

The owner's "Fix and send again", undoing an approval, and admin pages for anything other than shops.
