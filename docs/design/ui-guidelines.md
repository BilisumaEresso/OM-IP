# UI Guidelines

These rules combine the project brief with the usability/localization constraints in Chapters Two and Three. They apply to the user-facing PWA and the administrator web workspace.

## Visual direction

| Surface | Direction |
|---|---|
| Farmer experience | Forest green |
| Buyer experience | Trust blue |
| Shared tab navigation | Dark navy floating pill tab bar |
| Currency display | `amount ETB` |

Exact hex colors, font families, type scale, spacing, radii and icon library remain TBD pending designer approval.

## Responsive PWA layout

- Farmer/Buyer experience is mobile-first and must work on lower-end Android phones.
- The user PWA must remain usable at narrow phone widths and adapt to larger screens.
- Admin web should prioritize clear desktop/tablet administration while remaining responsive.
- Large touch targets and touch-friendly controls.
- Limit text; use clear labels and meaningful icons.
- Numeric presentation for quantities and prices where appropriate.
- Do not rely on color alone to communicate status.
- Make availability, unit, minimum quantity and order status easy to identify.
- Provide clear empty, loading, validation, success, failure and offline states.
- Avoid suggesting that an order request is a completed sale.

## PWA and connectivity

- Provide installability using a web app manifest and service worker.
- Define a deliberate cache strategy; do not cache private user/account data publicly.
- Clearly communicate offline and reconnecting states.
- Allow only approved local drafts/cache.
- Distinguish local/pending content from server-confirmed records.
- Show synchronization progress/failure and confirm publication only after the server confirms it.
- Do not imply that every workflow is available offline.
- Test the installation and key workflows on the agreed lower-end Android/browser matrix.

## Localization

- Interface text in English, Amharic and Afaan Oromo.
- JSON translation resources; avoid hard-coded user-facing strings.
- Long Amharic and Afaan Oromo labels must wrap to multiple lines.
- Avoid fixed-height text containers that clip translated text.
- Check realistic long labels, number formatting, pluralization and mixed-script text.
- Competent speakers must review translations before release; machine translation alone is not approval.

## Price/order/transport presentation

- Clearly label market-observed, farmer asking/listing and completed-order prices.
- Include available product, unit, source, date, location and price-type context.
- Display quantity minimums and availability before an order request is submitted.
- Explain that product payment is arranged directly by Farmer and Buyer.
- Explain that transport is arranged manually by the parties.
