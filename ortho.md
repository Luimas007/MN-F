# Precision Studio · Project context

MN Dentech’s selected frontend serves orthodontists, dentists and clinics. The experience centres on a searchable catalogue and a browser-local shopping flow.

## Design and navigation

- Use the official red-and-green MN Dentech identity, deep green surfaces, DM Sans, stainless steel product imagery and restrained spacing. The hero shows a generated still life of separate metal and ceramic brackets, molar band and preformed archwires. Its inspection dialog uses sourced product photographs.
- The Pearl bracket collection features MN Dentech’s official packaging. Keep product-family links, search, cart and contact accessible on narrow screens and by keyboard.
- The home page opens at the site root. Existing links under `/#/studio` work on static hosts. Catalogue, orders and contact screens load on demand.

## Catalogue and interactions

- `src/data.js` defines 13 mock products across brackets, archwires, bands and tubes, elastomerics, bondable attachments and traction accessories. Each product belongs to one family and has a shareable slug.
- Specifications are family-specific. Render supplied values, lists and grouped dimensions together. Keep product and packaging images in gallery order. Use descriptions and specifications for search and recommendations.
- Prices and delivery amounts are illustrative USD values. Checkout creates a demo order using editable sample details. Cart and orders persist under `mn-demo-v1-studio` in local storage for the current browser and origin. A seeded delivered order demonstrates the completed timeline.
- Product enquiries open the contact page with the selected product and prefill an email subject. Email and telephone links use the details published on the [official contact page](https://mndentech.com/contact/).

## Maintenance

- `src/studio.jsx` contains the homepage and bracket inspection. `src/catalogue.jsx` handles discovery and details. `src/shop.jsx` owns routing and local state. `src/orders.jsx` implements cart, checkout and history.
- Keep the current Linux Playwright baselines for desktop, tablet and mobile. Verify intentional visual changes before updating snapshots.
- Product specifications, prices and third-party imagery require verification and rights review before commercial use. Font licensing and image provenance are included under `public/`. Backend services, payments and inventory are outside the demo scope.
