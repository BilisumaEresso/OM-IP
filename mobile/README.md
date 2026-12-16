# Mobile Client

**Selected stack:** React Native with Expo.  
**Actors:** Farmer and Buyer.

No mobile application code or dependency manifest is present yet.

## Planned capabilities

- Registration, login, profiles and account-status feedback.
- Farmer listing create/view/update/close.
- Buyer search, filters and listing details.
- Order requests, status and farmer response.
- Messaging and click-to-call fallback where included.
- Notifications.
- Market-price information and basic comparison where data are sufficient.
- Manually entered transport details.
- Selected offline drafts/cache with AsyncStorage.
- English, Amharic and Afaan Oromo.

## Constraints

- Server-side authorization and quantity validation remain authoritative.
- Order quantity must satisfy applicable platform and farmer minimums and not exceed availability.
- An order request is not a completed sale.
- An offline listing draft is not published until the server confirms it.
- Use the UI guidelines: large touch targets, short text, numeric presentation, forest green farmer theme, trust blue buyer theme, navy pill tab bar, currency shown as amount ETB, and wrapping translated labels.
- Design for lower-end Android and unreliable connectivity.
