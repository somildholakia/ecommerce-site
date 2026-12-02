# FORMA Living — Dyvona e-commerce demo

A responsive concept storefront for showcasing Dyvona's web development services. Built with dependency-free HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` and open http://localhost:8000.

## Features
- Eight sample lifestyle products in four collections, with category filters, search and sorting.
- Product details, wishlist and shopping cart persisted locally, quantity changes and shipping calculations.
- Simulated checkout and order confirmation, newsletter demonstration, responsive layout, keyboard dialog controls.
- Locally hosted Unsplash photography with an SVG fallback.

## Deploy
Use any static web host. On Render, create a Static Site connected to this repository's main branch, set build command to `echo No build required`, and publish directory to `.`. No environment variables or API keys are needed.

## Demo boundaries
No real orders, payments, inventory, authentication, backend or email subscriptions. Customer details are not saved or transmitted by the checkout. Products, prices and reviews are illustrative. Photography is illustrative and bundled locally from Unsplash; review image suitability and licensing before commercial production.

## Portfolio refinements
1. **Visual design:** preserved the FORMA Living storefront direction and packaged nine optimized photographs and a brand favicon with the site.
2. **Shopping workflow:** clarified the inclusive free-shipping threshold, made product-detail wishlist controls show their current state, and retained cart calculations, demo checkout and order confirmation.
3. **Mobile and accessibility:** kept shop navigation visible on phones, sized tap targets, added a skip link, labeled dialogs with their headings, excluded closed layers from keyboard traversal, and preserved focus as cart quantities change.
4. **Reliability and privacy:** eliminated third-party network requests, separated CSS and JS for browser caching, applied production security headers, and used preset fictional checkout details instead of accepting personal data.
5. **Walkthrough:** `python qa/flow.py` verifies store imagery, catalog search and sorting, empty states, wishlist persistence, cart quantity and shipping, simulated checkout, small-screen navigation and zero third-party requests. Set `DEMO_URL` to exercise a deployment. Run a local server on port 4295 for the test default.

## Photo credits
Illustrative interior and product photographs were downloaded from Unsplash and optimized locally. The original photo IDs are retained in the filenames. Photo sources: [Unsplash](https://unsplash.com/); direct source links are in `assets/photo-sources.txt`. Review suitability and rights separately before using these illustrative photos for a commercial client.
