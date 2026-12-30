# Shop: products and prices

`/business/shops/[uuid]/products` is where a shop types its prices. It works while the shop waits for approval too. The API is in the backend's `docs/features/products.md`.

- One tab for each product (`ProductTabs`, shared with admin). Only the open tab is loaded, and its skeleton shows at once.
- **An empty box means "not offered".** Printing and lamination have a box for each choice. Binding has 3: the first 100 pages, every 100 more, and the biggest book.
- **The switch hides a row from customers and keeps its prices.** It shows only when the row has a price. A new price in a row that is off stays off.
- The Save bar appears after a change, with how many changes there are. Only changed items are sent.
- **Prices that look like a typing mistake** (`PRICE_WARNINGS`, such as more than ₹50 a page) ask "Are these prices right?" and can still be saved.
- Leaving with changes that are not saved asks first (`useLeaveGuard`), for links, closing and refreshing. The browser's Back button does not ask.
- The boxes take only numbers: letters are never shown, and a pasted ₹1,200 becomes 1200.
- Mistakes show under the box. Only the owner can change prices. Staff see them, locked.
- `lib/shop-prices.utils.ts` turns the items into cards and rows from the option names, so a new product needs no new page.
- The Overview says "Add your prices" until the shop offers one item, then "Done".
