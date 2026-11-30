# Care U · Everyday Fresh

A responsive Mongolian storefront preview with a new blue and warm ivory visual identity based on the public Care U logo. Includes category filters, search, sorting, favorites, product details, a persistent sample cart, accessible dialogs, FAQ and direct phone/Messenger contact.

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
