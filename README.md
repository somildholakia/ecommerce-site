# FORMA Living — Dyvona e-commerce demo

A responsive concept storefront for showcasing Dyvona's web development services. Built with dependency-free HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` and open http://localhost:8000.

## Features
- Eight sample lifestyle products in four collections, with category filters, search and sorting.
- Product details, wishlist and shopping cart persisted locally, quantity changes and shipping calculations.
- Simulated checkout and order confirmation, newsletter demonstration, responsive layout, keyboard dialog controls.
- External Unsplash photography with an SVG fallback.

## Deploy
Use any static web host. On Render, create a Static Site connected to this repository's main branch, set build command to `echo No build required`, and publish directory to `.`. No environment variables or API keys are needed.

## Demo boundaries
No real orders, payments, inventory, authentication, backend or email subscriptions. Customer details are not saved or transmitted by the checkout. Products, prices and reviews are illustrative. Photography is illustrative and loaded from Unsplash; review image suitability and licensing before commercial production.
