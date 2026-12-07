# Maison Store — E-commerce Front End

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio. All companies, people and data are fictional.

## Overview
A complete shop front: home, product listing, product page, cart and checkout, with three switchable store themes.

## Features
- Listing with category filter, search and sorting
- Product page with colour variants and quantity
- Cart with quantity changes and free-shipping threshold
- Checkout form with validation (demo card `4242 4242 4242 4242`, no real payment)
- Three themes (Linen, Midnight, Sage) driven by CSS variables
- Cart and theme saved in the browser; hash routing works on static hosting

## Files
- `src/App.jsx` — router and pages
- `src/products.js` — catalogue
- `src/ProductArt.jsx` — illustrations (swap for photos)
- `src/index.css` — theme variables
- `demo/` — prebuilt version

## How to run
```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build in dist/
```

A prebuilt copy is in `demo/` so the project also runs on GitHub Pages without a build step. After changing the source, run `npm run build` and copy the contents of `dist/` into `demo/` to update it.

## Tech
React 19, Tailwind CSS 4, Vite
