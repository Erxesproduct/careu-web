# Care U validation — 2026-11-30

This evidence validates the storefront preview, not live merchant operations.

## Local checks

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm test`: five commerce tests passed, zero failures.
- `npm run build`: passed; Vite produces the static `dist` directory.

## Browser smoke test

Checked through the shared browser at desktop and mobile viewport sizes:

- Six catalog items render with no broken images. No horizontal overflow at the tested widths.
- Case-insensitive search for `СЕРУМ` returns the serum; the face-care category returns three items; descending price starts at 72,900 ₮.
- Saving the serum and opening favorites returns the one saved item. Favorites persist across reload.
- Product details open in a modal and dismiss with Escape.
- Add one cleanser and one serum: sample subtotal is 71,800 ₮. Increase cleanser quantity to two: 100,700 ₮.
- Select Хан-Уул: the inquiry text reflects the selected area while delivery fees remain unquoted. Copy reports success without sending any message.
- Remove the serum: one cart row remains at 57,800 ₮. After reloading, the cart still has two cleanser units.
- Mobile navigation opens with four links, follows the catalog link, and the cart remains usable on the narrow viewport.
- Payment and receipt disclosures appear in the cart. No actual checkout, invoice, paid order or receipt is fabricated.
- Browser diagnostics showed no console errors during the checked flow.

## Layout feedback update

- The main header row measures 68px on desktop and 62px on mobile, with navigation beside the brand. A narrow category-shortcut row sits below it and scrolls horizontally on mobile.
- Four header shortcuts link to face care, body care, cleansers and gifts. Browser checks confirmed result counts of 3, 1, 1 and 1 respectively and the correct active-category indicator.
- Increased navigation, body, product and supporting text sizes. Promotional text is left-aligned.
- The homepage contains only a hero, three compact product shortcuts and a contact row, followed by the full shared footer. Repeated promotional content and the service strip have been removed; brand information and FAQ live at `/about`.
- The full footer is present on home, shop and About pages. Mobile checks confirmed four category links, brand/navigation links, phone, Facebook and Messenger links, with no page overflow.
- A locally authored botanical SVG adds a deep blue canvas, visible sage shapes, organic outlines, dot patterns and grain without adding more page content. Light hero text and pale product cards provide contrast. Hero imagery has 34px desktop / 28px mobile corners; cards and shop imagery also have rounded corners.
- The complete catalog is on `/shop`, with direct category/product links and visible header search on all routes.
- Shop and About use the same blue botanical canvas as Home. Light catalog/FAQ panels keep content readable; About uses light text against the background. Mobile FAQ expansion and category navigation pass without page overflow.
- Search submission navigates to `/shop?q=...` and preserves the query. The serum search returns one result; clearing search and selecting face care returns three.
- Product shortcuts open the matching product dialog on the shop route. Header navigation and favorites lead to the shop; home/about links return to the homepage.
- Vercel rewrite rules support direct `/shop` and `/about` links and reloads. Mobile browser checks confirmed four FAQ entries on the About page, six catalog products on the Shop page, working product shortcuts and no page overflow at 320px or 390px.

## Outstanding acceptance

The merchant-approved catalog, erxes instance/access, QPay merchant configuration, eBarimt service and approved delivery policy are still missing. A real cart-to-paid-order-to-accepted-receipt test remains blocked. Follow `docs/manual-steps.md` after those prerequisites are available.
