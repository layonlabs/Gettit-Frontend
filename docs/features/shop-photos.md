# Shop photos

Across the top of the My shop tab: one big main photo and up to 4 small ones. With no photos, the shop drawing and an "Add photos" button. Photos are real and can be any shape or brightness, so test with real ones.

- **Click a photo** to see it large and whole (`PhotoViewer`). Nothing can be changed there.
- **The pencil** (`PencilButton`) opens the menu: make main, change, remove. Remove asks first. Phones can also use the camera.
- Product pictures in admin follow the same rule.
- Each photo saves by itself with `useSave`.
- Only the owner can change photos. Staff only see them.
- The Overview shows "Add photos of your shop" while there are none.
- Admin sees the photos on the shop's page and can remove a bad one.
- The limits are in `appConfig.uploads.shopPhoto`. Next.js cuts uploads at 10 MB by itself, so `next.config.ts` allows 1 MB more than our limit.

Choosing files uses `usePhotoPicker`, shared with the profile photo in Settings. On phones it offers the camera or the gallery.
