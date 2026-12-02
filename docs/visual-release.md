# FORMA visual release: plum photographic showroom

The storefront now opens with the real room photograph across the full lead panel, a dark plum foreground for readable copy, and a short path into the collection. A pale putty surface and crisp sans typography support the products rather than compete with them. The look is intentionally different from the learning dashboard: no side rail, no 3D, and no decorative animation. Existing product photos and original concept illustrations are unchanged.

The store retains 16 products, filters, product links, comparison, bundles, a local bag, and simulated checkout. The phone layout keeps the main CTA above the thumb bar at 320×568; primary controls remain at least 44px and product-dialog focus returns to the card. The system uses different tokens for backgrounds, borders, emphasis, focus, and feedback; reduced-motion users do not get photo zoom.

Visual references: [Anthropic frontend design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), [Apple HIG accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), and [Carbon 2x Grid](https://carbondesignsystem.com/guidelines/2x-grid/overview/). Applied principles: one photography-led focal point, light/dark contrast, purpose-specific color, a clear responsive grid, thumb reach, and visible focus. This is not an accessibility certification.

Run `qa/visual.py` with a local HTTP server on port 4336 or pass `DEMO_URL`. Tests cover decoded hero photography, computed style, no 3D, 44px controls, the opening CTA, all 16 products, edition filtering, the product dialog, and focus on desktop and actual 320/390 phone touch profiles. Existing catalog, mobile, purchasing and shop regression suites are also used.
