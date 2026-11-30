# MN Dentech design concepts

Run `npm ci` and `npm run dev`. Open the URL printed by Vite. Precision Studio opens by default. Its footer contains the concept selector.

| Concept          | Entry point    | Shopping approach                                                                         |
| ---------------- | -------------- | ----------------------------------------------------------------------------------------- |
| Precision Studio | `/#/studio`    | Macro bracket study, two-view product inspection and a shoppable product family index.    |
| Fieldbook        | `/#/fieldbook` | Editorial catalogue with specimen photography, a collection index and horizontal filters. |
| Clinic Workbench | `/#/workbench` | Search-first procurement desk with quick-add rows and recent order access.                |

## Demo behaviour

The React application uses illustrative USD prices, product specifications, delivery charges and orders. Each concept has a separate browser-local cart and order history. Checkout starts with editable sample details. Placing an order saves it to local storage and opens its tracking view. The seeded delivered order demonstrates the completed timeline. No payment is collected.

## Validation

- `npm run build` creates the static production site in `dist/`.
- `npx playwright install chromium` installs the matching browser.
- `npm test` checks the three concepts at 1440 × 960, 768 × 1024 and 390 × 844. Playwright starts Vite automatically.
- Linux screenshot baselines are in `tests/store.spec.js-snapshots/`. After an intentional visual change, inspect the differences before running `npm test -- --update-snapshots`.

## Assets and structure

`src/data.js` holds mock families, products, prices and seeded orders. The storefront, product discovery and order components share the state and hash routes in `src/shop.jsx`. Fonts, product images and the enhanced official mark are served locally. Image provenance is recorded in `public/assets/sources.json`. The hero is an illustrative studio render. Supplier photos represent the prototype catalogue and need rights verification before commercial reuse.
