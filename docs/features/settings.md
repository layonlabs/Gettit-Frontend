# Settings

`/business/settings`: the owner's own details, the same for all their shops. It is an account page, so it is a tab beside Your shops and never inside a shop.

- Settings is made of sections. Now there is one, **Personal details**. When a second one is built, add a list of sections. Never show an empty or "coming soon" section.
- The breadcrumb says Settings, and the heading is the section's name.
- **Name and email** change right away. Save and Cancel show only after a change, and leaving by a link asks first (`LeaveModal`).
- **Phone number** is locked (`LockedField`), because it is how the person logs in. Tapping the lock says why. If they have a new number, they contact us. The shop's own phone is different and is changed in My shop.
- **Photo** (`ProfilePhoto`): optional. The pencil adds, changes or removes it, and clicking the photo opens it large. A picked photo is placed in a circle first (`PlacePhotoModal`: move, zoom, arrow keys), and only that square, 512 wide, is sent. A name or email being typed stays while the photo saves.
- The form shares `useAccountDetails` and `AccountFields` with `/business/about-you`.
- `Avatar` shows the photo, or the first letter of the name without one, here and in the account menu.

## Not built yet

- Changing a person's phone number from admin, after we check who they are
- A way to contact us: there is no support number or email yet
