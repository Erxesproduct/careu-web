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

## Outstanding acceptance

The merchant-approved catalog, erxes instance/access, QPay merchant configuration, eBarimt service and approved delivery policy are still missing. A real cart-to-paid-order-to-accepted-receipt test remains blocked. Follow `docs/manual-steps.md` after those prerequisites are available.
