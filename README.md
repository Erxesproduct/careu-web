# Care U · Everyday Fresh

A responsive Mongolian storefront preview based on the public Care U logo. The short homepage contains a hero, three product shortcuts and a compact contact row on a deep blue botanical background with sage shapes, dot patterns and grain. Every page shares the full footer with categories, brand information, contact details and social links. Photography and cards have rounded corners and soft shadows. The full catalog lives at `/shop`; brand information and FAQ live at `/about`. A compact header includes visible product search on desktop and mobile. Includes category filters, sorting, favorites, product details, a persistent sample cart, accessible dialogs and direct phone/Messenger contact.

Shop and About use the same botanical background, with light panels for the catalog and FAQ. Four visible header shortcuts link directly to face care, body care, cleansers and gifts; the active category is highlighted. The shortcut row scrolls horizontally on small screens.

Shop URLs support `q`, `category`, `favorites=1` and `product` query parameters. Search forms and navigation use native browser links; Vercel rewrites `/shop` and `/about` requests to the app so direct links and reloads work. FAQ links point to `/about#faq`.

The catalog and prices are clearly labeled design samples. No actual order, payment or tax receipt is created. Replace the sample catalog with merchant-approved data before commerce launch. See [Manual steps](docs/manual-steps.md) for erxes setup requirements.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm test
```

Build output: `dist`. Deployment: Vercel project `careu-mn`, Vite framework. Node 22.18+ is required for the tests' native TypeScript imports. No credentials are required to build or browse the site. Cart and favorites are stored in the current browser without personal or payment details. Contact links open the Care U Facebook/Messenger page or dial its publicly listed phone number. The cart produces a copyable inquiry; it does not send it automatically or create a payment/receipt.

GitHub default branch was verified as `main`. Work branch: `cc/lead-zochil-careu-mn-20261130`.
