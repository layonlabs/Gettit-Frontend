# Shop: products and prices

`/business/shops/[uuid]/products` shows what a shop sells, and `/products/[productUuid]` is where it types the prices. Both work while the shop waits for approval too. The API is in the backend's `docs/features/products.md`.

## Products

- One card for each product: a picture (`ProductPicture`), the lowest price, how many prices are on, and a switch.
- **The switch turns off the whole product** and keeps its prices. The picture turns grey, and the words say "Off". It is saved at once (`useProductSwitch`).
- A product without prices has no switch, only "Add prices".
- The 3 pictures are drawings in the website. A product without one shows a simple box until admin can upload images.

## Prices

- One table for every product, built from its options (`toPriceTable`), so a new product needs no new page. On phones each row is stacked.
- The last column is the status: "No price", or "On" / "Off" beside its switch.
- **An empty box means "not offered".** Each box has an example in grey ("e.g. 2"). Binding has 3 boxes: the first 100 pages, every 100 more, and the biggest book.
- **The switch in a row** hides that row from customers and keeps its prices. A new price in a row that is off stays off. It is saved with the prices.
- "Save prices" is always there. Only changed items are sent.
- **Prices that look like a typing mistake** (`PRICE_WARNINGS`, such as more than ₹50 a page) ask "Are these prices right?" and can still be saved.
- Leaving with changes that are not saved asks first (`useLeaveGuard`), for links, closing and refreshing. The browser's Back button does not ask.
- The boxes take only numbers: letters are never shown, and a pasted ₹1,200 becomes 1200.
- Mistakes show under the box. Only the owner can change prices and switches. Staff see them, locked.
