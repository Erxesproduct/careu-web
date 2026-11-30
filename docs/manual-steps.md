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

## Image sources

- `public/images/careu-logo.jpg`: the public profile image from the supplied Care U Facebook URL, retrieved 2026-11-30.
- Other images: Unsplash editorial photography used as design illustrations. They do not represent verified Care U SKUs. Exact source URLs are recorded in `public/images/sources.json`.
