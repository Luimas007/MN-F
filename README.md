# MN Dentech · Precision Studio

A responsive React storefront for orthodontic supplies. The catalogue, cart, checkout, order tracking and contact page work locally with bundled assets and mock data.

## Run locally

Use Node.js 22.12 or later and npm. From the project directory, run

```sh
npm ci
npm run dev
```

Open **http://localhost:5173/** or the local URL printed by Vite if the port is occupied. Press Ctrl+C in the terminal to stop the server. No environment variables or API credentials are required.

## Preview the production build

```sh
npm run build
npm run preview
```

Open **http://localhost:4173/** or the URL printed in the terminal. Vite writes the deployable static files to `dist/`.

## Run browser tests

```sh
npx playwright install chromium
npm test
```

Playwright starts Vite automatically and checks desktop, tablet and mobile layouts. The suite covers visual baselines, keyboard navigation, product inspection, search, filters, product enquiries and a complete demo order. The committed screenshot baselines are for Linux Chromium. On a minimal Linux installation, use `npx playwright install --with-deps chromium` to install browser dependencies as well.

## Project reference

[Compact project context](./ortho.md) records the selected design, data model and demo behaviour. [Asset sources](./public/assets/sources.json) lists the original imagery and the illustrative hero.
