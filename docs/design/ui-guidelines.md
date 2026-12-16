# UI Guidelines

These rules combine the project brief with the usability/localization constraints in Chapters Two and Three.

## Visual direction

| Surface | Direction |
|---|---|
| Farmer experience | Forest green |
| Buyer experience | Trust blue |
| Shared tab navigation | Dark navy floating pill tab bar |
| Currency display | `amount ETB` |

Exact hex colors, font families, type scale, spacing, radii and icon library remain TBD pending designer approval.

## Usability and content

- Large touch targets and touch-friendly controls.
- Limited text; use clear labels and meaningful icons.
- Numeric presentation for quantities and prices where appropriate.
- Do not rely on color alone to communicate status.
- Make availability, unit, minimum quantity and order status easy to identify.
- Provide clear empty, loading, validation, success, failure and offline states.
- Avoid suggesting that an order request is a completed sale.

## Localization

- Interface text in English, Amharic and Afaan Oromo.
- JSON translation resources; avoid hard-coded user-facing strings.
- Long Amharic and Afaan Oromo labels must wrap to multiple lines.
- Avoid fixed-height text containers that clip translated text.
- Check realistic long labels, number formatting, pluralization and mixed-script text.
- Competent speakers must review translations before release; machine translation alone is not approval.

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
