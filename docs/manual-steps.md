# Care U — Manual steps

Owner: Gan-Ochir. Requested date: 2026-11-30.

The website is a design preview. Sample products, prices and photography are labeled in the interface. No erxes catalog import or live merchant configuration has been performed. The Facebook page publicly confirms the Care U name, logo, phone 72729909 and availability of delivery; it does not establish product prices or delivery fees.

## [1.1] Import products, categories, and prices

Status: blocked for live import; sample storefront catalog implemented.

- Admin: Settings → Products (`/settings/products`) and Settings → Products → Categories (`/settings/products/categories`). Paths are based on the supplied erxes source; confirm them in the actual tenant.
- Obtain Gan-Ochir's approved product/category/price export and the tenant's own import template. Confirm stable SKU codes, category hierarchy, unit, currency, tax rules, approved images and stock source.
- Create categories before importing products. Test a small import, validate category and price mappings, then reconcile input/accepted/rejected counts before completing the import.
- Replace `src/catalog.ts` sample entries only with approved information. Do not import the sample catalog into erxes.
- The request supplied no erxes instance URL or key variable names. No matching process variables were available. Use the existing instance's approved variable names when supplied, keep credentials server-side, and never place tokens in `VITE_*` variables or source.

## [1.2] Payment setup (QPay)

Status: manual; merchant payment is not enabled in the website.

- Admin: Payment → Settings → Payment methods → QPay (`/payment/settings/methods`). Review invoice states under Payment → Invoices (`/payment/invoices`).
- Enable the payment plugin in the actual Care U tenant. Enter merchant-issued credentials in the protected admin fields and associate the method with the intended store/POS.
- Confirm merchant identity, settlement account, supported test environment and callback requirements. Do not assume credentials from another account apply here.
- Before enabling online payment, connect an authenticated server-side order/invoice flow. Calculate totals from the approved catalog on the server. Never mark an order paid from a client redirect or browser storage.
- Verify paid, unpaid, expired and cancelled invoices. Repeated callbacks must not cause duplicate fulfillment; verify the expected amount and merchant before accepting payment.
- Record the test order and invoice references with server-confirmed results. The current preview only opens the public contact channel; it never generates a QR code or simulates payment success.

## [1.3] eBarimt setup

Status: manual; no tax receipt is issued by the preview.

- Admin: Mongolian → Settings → eBarimt (`/mongolian/settings/ebarimt`). Review accepted/rejected responses under Mongolian → eBarimt responses (`/mongolian/put-response`).
- Confirm the actual tenant's enabled plugin and permissions. Obtain the merchant's tax registration, branch/district information, POS mapping and product tax classifications.
- Configure the merchant's supported PosAPI/receipt service through the admin. Installation, service connectivity and POS hardware configuration are operational steps.
- Issue receipts only from the verified paid order and authoritative totals. Confirm treatment of delivery charges and any applicable exemption with the merchant; do not infer a VAT rate in client code.
- Validate a successful receipt response, matching amount/tax, and the correct merchant identity. Capture the actual service receipt reference rather than generating a lookalike receipt.
- Verify retry and refund/cancellation handling with the merchant's supported process so duplicate notifications do not create duplicate tax receipts.
- The preview explicitly states that no eBarimt receipt exists. It does not request registration numbers or store tax/customer details in browser storage.

## [1.4] Configure delivery zones, fees, and order statuses

Status: manual; authoritative delivery policy and live order state mapping are unavailable.

- Admin: Sales → Settings → POS → selected store → Delivery (`/sales/settings/pos`); Sales → Settings → Deals (`/sales/settings/deals`) for pipeline stages.
- Source verification: the POS delivery form exposes board, pipeline, stage, map custom field, assigned/watching users and a product mapping. This alone does not establish support for arbitrary zone boundaries or fee matrices. Check the live tenant/storefront before promising those controls.
- Obtain covered and excluded areas, boundary rules, delivery fees, free-delivery thresholds, timing, pickup availability and the approved stage/transition policy from Gan-Ochir.
- Configure supported delivery mappings and pricing rules in the appropriate admin. If zone-based pricing needs a separate storefront capability, record that gap instead of inventing a fee or silently treating an unknown area as free delivery.
- Map payment-pending, paid, packing, dispatched, delivered, cancelled and refunded concepts to the merchant's actual approved statuses. These are review points, not statuses already configured. Require verified payment before fulfillment and define refund/stock handling.
- Check representative and boundary addresses in each covered area; unsupported addresses must be handled explicitly. Verify any free-delivery threshold against the authoritative order total.
- The preview's district selector only adds context to an inquiry. Its district list is not a coverage guarantee, delivery fees remain unquoted, and it does not create an order status.

## [1.5] Place a test order from cart to receipt

Status: blocked for a live order; local catalog/cart/inquiry checks are available and do not constitute payment or receipt acceptance.

1. Complete the approved catalog import and tasks 1.2–1.4 in the actual tenant. Confirm the real storefront/server integration and merchant-supported test payment setup.
2. Customer path: storefront → approved SKU → cart → checkout → QPay → order confirmation → accepted eBarimt receipt. The current preview intentionally ends at a contact inquiry.
3. Record SKU, quantity, product subtotal, delivery fee, applicable tax and expected final total before paying. Never use sample prices from this preview as merchant order values.
4. Verify the server-confirmed invoice, order, inventory effect and accepted receipt all refer to the same merchant/order and agree on totals. Confirm the correct delivery stage.
5. Refresh/retry and replay supported notifications; verify they do not duplicate orders, fulfillment or tax receipts. Check unpaid/expired invoices and failed receipt issuance.
6. Record actual order/invoice/receipt references, environment, result, timestamp and deployment commit. Use the merchant's refund/cleanup process and preserve the audit trail.

The preview's cart and favorites persist locally. It validates stored data, limits quantities and creates a copyable inquiry text with sample-price and unquoted-delivery disclosures. The customer deliberately pastes/sends it in Messenger; the site does not send messages automatically, create paid states or issue mock receipts.

## Validation and publication

- Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm test` in this storefront. No erxes monorepo changes are needed for this standalone site.
- Automated commerce tests cover stored cart validation, forged price rejection, quantity limits/removal, search/category/sort/favorites and cart-to-inquiry totals/disclosures.
- For the UI smoke test, check desktop and mobile widths, category/search/favorite filters, details modal, cart quantity/removal/persistence, delivery context and clipboard feedback. Check accessible dialog dismissal and absence of horizontal overflow or runtime errors.
- The GitHub default branch was verified as `main`. The requested branch starts at `origin/main`, with five task commits in order. The previous 2026-11-27 branch remains available as a reference.
- Publish a PR against `main` and deploy this branch's commit to Vercel project `careu-mn`. Verify the deployment is `READY` and its page/assets return successfully. A successful preview build does not verify erxes/QPay/eBarimt operations.

## Image sources

- `public/images/careu-logo.jpg`: the public profile image from the supplied Care U Facebook URL, retrieved 2026-11-30.
- Other images: Unsplash editorial photography used as design illustrations. They do not represent verified Care U SKUs. Exact source URLs are recorded in `public/images/sources.json`.
