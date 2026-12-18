# UI Guidelines

These rules combine the project brief with the usability/localization constraints in Chapters Two and Three.

## Visual direction

| Surface | Direction |
|---|---|
| Farmer experience | Forest green (`#1B5E20`, soft `#ECFDF5` / `#E4F4E7`) |
| Buyer experience | Trust blue (`#1565C0`, soft `#EFF6FF` / `#E6F1FF`) |
| Shared mobile tab navigation | White docked bottom tab bar (`#FFFFFF`, aligned with Figma visual baseline) |
| Primary / muted ink | `#0F172A` / `#475569` on `#F8FAF8` / `#FFFFFF` surfaces |
| Currency display | `amount ETB` (e.g., `11,400 ETB`) |
| Measurement unit | `Kuntal (100 kg)` |

The Figma file (`OmishGo---final`) is the approved visual baseline for the current-semester prototypes. Exact code-level improvements (such as `>= 44px` touch targets, `>= 4.5:1` WCAG AA text contrast, horizontal chip wrapping/scrolling, and missing interaction states) are applied in prototype CSS and reusable UI primitives while keeping the Figma screens visually intact.

## Usability and content

- Large touch targets and touch-friendly controls.
- Limited text; use clear labels and meaningful icons.
- Numeric presentation for quantities and prices where appropriate.
- Do not rely on color alone to communicate status.
- Make availability, unit, minimum quantity and order status easy to identify.
- Provide clear empty, loading, validation, success, failure and offline states.
- Avoid suggesting that an order request is a completed sale.

## Localization

- **Current-semester prototypes (`prototypes/mobile/` and `prototypes/admin-web/`):** English-only interface text, labels, validation messages and synthetic demo data. Language switching and language-selection screens are excluded from the semester prototypes, while UI copy is organized cleanly so localization can be added next semester without restructuring.
- **Next-semester production (`FR-17`, `NFR-02`):** Interface text in English, Amharic and Afaan Oromo via JSON translation resources; avoid hard-coded user-facing strings.
- Long Amharic and Afaan Oromo labels must wrap to multiple lines.
- Avoid fixed-height text containers that clip translated text.
- Check realistic long labels, number formatting, pluralization and mixed-script text.
- Competent speakers must review translations before production release; machine translation alone is not approval.

## Connectivity and devices

- Design and test for lower-end Android phones.
- Minimize large assets, expensive animations, memory-heavy components and avoidable network requests.
- Allow selected local drafts/cache as specified.
- Distinguish local/pending content from server-confirmed records.
- Show synchronization progress/failure and confirm publication only after the server confirms it.
- Test core flows with intermittent or unavailable connectivity.

## Price/order/transport presentation

- Clearly label market-observed, farmer asking/listing and completed-order prices.
- Include available product, unit, source, date, location and price-type context.
- Display quantity minimums and availability before an order request is submitted.
- Explain that product payment is arranged directly by farmer and buyer.
- Explain that transport is arranged manually by the parties.
