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

## Shopping Studio: ten refinement loops
Each pass adds one workflow with direct browser acceptance in `qa/shopping.py`. All data is fictional or confined to the current browser.

| Pass | New feature | Observable acceptance |
| --- | --- | --- |
| 1 | Budget filtering | ₹3,000 cap shows exactly three eligible items and clearing restores the range. |
| 2 | Three-product comparison | Compare three products side by side, reject a fourth, remove an item, restore focus. |
| 3 | Demo inventory guards | Sofa stops at two units in both detail and cart controls. |
| 4 | Recently viewed | Viewing a product records it across reload and reopens it from the list. |
| 5 | Save and restore a bag | Save clears the active bag, reload preserves the other copy, restore brings quantities back. |
| 6 | Pickup fulfilment | Switching to pickup removes the standard shipping fee from a small bag. |
| 7 | Business-day estimates | Standard delivery and pickup expose distinct illustrative date windows. |
| 8 | Reversible demo offer | Apply 10% (max ₹500), inspect the arithmetic, and remove the offer without clearing the bag. |
| 9 | Browser-local order history | A simulated pickup order and discounted total survive reload. |
| 10 | Download a simulated receipt | A local text file matches line items and discounts and states no payment was taken. |

For the full acceptance path run `python3 qa/shopping.py` against a local server on port 4301 or pass `DEMO_URL`. The original journey stays covered by `qa/flow.py`. Screenshots are captured from the actual 1440×900 browser view; the suite also checks 320px layout.

## Phone-first polish and three added shopping workflows
- Shopping, search, comparison and bag actions now stay within thumb reach in a dedicated mobile bar. The hero CTA appears above the bar at 320×568. Compact headings and imagery still show the FORMA look; mobile filters use touch-sized controls and a clear action. Dialogs and the full-height bag restore focus to the original action.
- **Share a product:** product details copy a stable query link. Opening it in a fresh tab opens that exact product, with a manual-copy field when clipboard access is unavailable.
- **Shop room sets:** three curated collections add their products atomically. Before adding, every item is checked against demo stock limits, so a failed stock check never leaves a partial set in the bag.
- **Reorder from history:** add the previous demo order lines in one step, still respecting current demo stock. This only edits the bag; it never places an order automatically.

`qa/mobile.py` verifies desktop copy/deep-link, atomic set addition and reorder, then exercises real touch interaction at 320×568 and 390×844, including search/filter, compare dialog and focus, cart quantities, and no horizontal overflow. It records actual desktop and both phone views. A local server on port 4315 is the default; use `DEMO_URL` to test a hosted build. Earlier `qa/flow.py` and `qa/shopping.py` remain regression coverage. Checkout still uses fictional preset details only and never processes payment or real orders.

## Expanded collection: twelve checked refinement passes
The storefront now has **16 fictional pieces**, adding two each to Furniture, Lighting, Decor, and Tableware. New illustrations are original FORMA demo artwork, not photographs of manufactured goods. The new SVGs were authored for this release; the previous Unsplash credits still apply only to the existing photography.

| Pass | Inspected and changed | Verification |
| --- | --- | --- |
| 1 | Eight-piece catalog had few choices per category; added eight distinct fictional products with believable details and price bands. | Catalog lists 16; the new edition has exactly two choices in each of four categories. |
| 2 | The old Reading Lamp reused the Arc image; replaced the duplicate and drew eight independent new product SVGs. | New collection has eight distinct local sources, all successfully decoded. |
| 3 | Old detail pages lacked concrete measurements and care; added structured material, dimensions and care for all 16. | Exact-linked espresso detail displays capacity and dishwasher guidance. |
| 4 | New pieces were hidden after old stock; added a new-collection filter and newest-first sorting. | Newest-first starts with Alder; the edition isolates eight items. |
| 5 | Category, edition, and search could become unclear after refinement; united rendering and complete reset. | Combined collection/category shows two; Clear filters restores 16. |
| 6 | Title-only search missed concrete materials; indexed normalized product prose, dimensions and materials once on initialization. | Accent-insensitive “acacía clipped” resolves only the Mesa serving board. |
| 7 | Comparison showed price/rating without the real differentiators; added materials and dimensions. | Compared desk and planter expose independent exact spec values. |
| 8 | Exact product links opened well but had no sensible keyboard return target after direct entry. | A direct espresso link opens the right dialog; Escape moves focus to product search. |
| 9 | The new collection did not participate in room bundles or inventory. | Espresso Corner contains both new items, drawer/subtotal match, and the previous all-or-nothing stock regression still passes. |
| 10 | New high-ticket pair needed verified promo and order arithmetic. | ₹6,698 falls to ₹6,198 with the capped demo offer; receipt retains the two items and exact total. |
| 11 | Mobile now has a third filter plus longer descriptions; improved small-phone filter and specs wrapping. | 320×568 and 390×844 real touch search/refine/open shows the long lamp specification without horizontal overflow. |
| 12 | More art and copy can slow first use; kept artwork lazy, local and tiny, with reusable search data and existing checkout boundaries. | Final Chromium content test reports zero third-party requests or JS errors and prior shop/shopping/mobile regression suites cover existing actions. |

Run `qa/catalog_content.py` on port 4322 or pass `DEMO_URL`; it captures desktop storefront, new collection and both small-phone product states. Sample spec and prices are illustrative and no payment, real delivery, or personal customer data is used.

## Plum photo-led storefront
See [visual release notes and browser verification](docs/visual-release.md). All checkout, reorder and receipt behavior remains a local simulation.
