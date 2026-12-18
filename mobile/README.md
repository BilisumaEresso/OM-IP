# Production Mobile Application

**Purpose:** Farmer and Buyer native mobile application.  
**Selected stack:** React Native with Expo.  
**Status:** Production workspace reserved for the next semester.

This is the root-level production mobile application workspace. The working mobile-first PWA prototype for the current semester is a separate project under [`prototypes/mobile/`](../prototypes/mobile/README.md).

## Planned production responsibilities

- Registration, login, profiles and account-status feedback.
- Farmer listing create/view/update/close.
- Buyer search, filters and listing details.
- Order requests, status and farmer response.
- Messaging and click-to-call fallback where included.
- Notifications.
- Market-price information and basic comparison where data are sufficient.
- Manual transport details.
- Selected offline drafts/cache with AsyncStorage.
- English, Amharic and Afaan Oromo.

## Production constraints

- Server-side authorization and quantity validation remain authoritative.
- Order quantity must satisfy applicable product/platform and Farmer minimums and not exceed availability.
- An order request is not a completed sale.
- An offline listing draft is not published until the server confirms it.
- Use the UI guidelines: large touch targets, short text, numeric presentation, forest green Farmer theme (`#1B5E20`), trust blue Buyer theme (`#1565C0`), white docked mobile bottom tab bar (aligned with the approved Figma design baseline), currency shown as `amount ETB`, standardized `Kuntal (100 kg)` unit, and wrapping translated labels.
- Design for lower-end Android and unreliable connectivity.

No production application code or dependency manifest is initialized here yet. Do not place this semester's PWA prototype implementation in this directory.
