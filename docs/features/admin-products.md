# Admin: products

`/admin/products` is our master list. Shops can only price what is here. How it is saved is in the backend's `docs/features/products.md`.

- One tab for each product (`LinkTabs`, shared with the Shops page). The URL keeps the open one (`?product=`), and only that product is loaded. A wrong link shows the not found page.
- `ProductEditor` shows a card for each option, with a switch for each choice (`SwitchRow`).
- `ProductImage`, at the top of each product, adds, changes or removes the picture that shops see. The file is checked in the browser, shown on a card, and saved only after Save. Removing asks first. Every product without a picture shows the same common one (`ProductPicture`). Nothing in the code depends on a product's name.
- **Turning off always asks first**, because it is for every shop. `TurnOffQuestion` says how many shops offer it right now and what happens. Turning on does not ask.
- "Add" opens a small window (`AddForm`). Mistakes, such as a name that is already there, show under the box. Other failures are a toast.
- The backend answers each change with the changed product, and the page shows that.
- No prices here: they belong to each shop's own page.
- The admin menu is `ADMIN_PAGES` in `data/admin.data.ts`. The side menu, the breadcrumbs and the bar at the bottom on phones (`PageTabs`, shared with the shop pages) all read it. The bar is hidden on one shop's page, where Approve and Reject are. Add new admin pages there.
