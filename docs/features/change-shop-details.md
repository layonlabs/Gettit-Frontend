# Changing a shop's name, address and phone

On My shop, only for the owner of an approved shop. The rules are in the backend's `docs/features/shop-changes.md`.

- **Name** (`ShopName`) and **address** (`AddressModal`): the pencil opens a popup, and Send asks for our approval. The page keeps showing the old one, because that is what customers see.
- **Phone** (`PhoneModal`): an OTP goes to the new number, and it changes at once. The number for logging in stays the same.
- Tapping outside these popups does not close them.

## The note beside the name or address

`ChangeNote` is about the change, never about the shop, whose own status stays as it is. The pencil is hidden while there is a note.

| State | What the page shows |
| --- | --- |
| Waiting | One quiet line: "New name being checked" or "New address being checked". Tapping it opens a popup |
| Not approved | What was not approved, the reason and Try again, which starts from what they sent |
| Approved | No note. The page shows the new one |

The popup compares "Customers see now" with "After we approve", and has Cancel change. It shows two maps only when the pin moved, because each map load is counted by Google. The pin is part of the address, so it never gets its own name on screen, even when only the pin moved.

The door in the drawing says "Open" only when customers can order (`isOpenNow`), the same rule as the label under the name.

A "not approved" note goes away after 30 days, or when a new one is sent. The owner has no history list, because the old ones are only useful to admin.

## Shared parts

- `AddressFields` and `LocationPicker` (`business/_components/`) are the same fields as in registration.
- `usePhoneOtp` and `OtpFields` hold the phone and OTP steps for the login screens and `PhoneModal`. The two differ only in the API they call.
