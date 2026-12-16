# AI Coding Assistant Guidance

## Project identity

OmishGo is an Addis Ababa University Industrial Project I group project: **A Mobile and Web Platform for Agricultural Marketplace, Market Price Analysis, and Transport Coordination**. The development method is the Prototyping Model.

The semester submission is intended to be a **working PWA-based product**, not a set of isolated static HTML mockups. The repository has separate user and admin web workspaces plus a shared server:
- `web/`: Farmer and Buyer user-facing PWA.
- `admin-web/`: Administrator workspace.
- `server/`: shared API and data services.
- `mobile/`: future native-client reference only; not part of the current semester PWA submission.

## Source authority and delivery adaptation

1. Chapters One, Two and Three are authoritative for academic scope, source requirements and conceptual analysis.
2. If repository guidance conflicts with a chapter, follow the chapter and report the discrepancy.
3. If chapters conflict with each other, record the disagreement explicitly. Do not silently choose.
4. The current semester direction replaces the separate React Native/Expo user mobile app with a PWA. This is an implementation adaptation requested by the team and requires advisor confirmation; do not claim the academic chapter was formally amended.
5. Do not invent requirement wording, priorities, phase names, WBS codes or assignments, class attributes, endpoint names, collection names, partner commitments, findings, dates, usernames or test results.
6. Preserve source IDs exactly: FR-01–FR-18, NFR-01–NFR-12, BR-01–BR-16 and UC-01–UC-08.

## MVP actors and scope

Actors: Farmer, Buyer (eligible agricultural bulk buyer) and Administrator.

Included capabilities: registration/authentication; profiles and role management; account review/approval; farmer listings; buyer discovery/search/filtering; quantity validation; communication; order details/status; notifications; market-price information and basic comparison when data are sufficient; manual transport details; administration; three-language UI; selected offline drafts/cache.

Outside MVP: Supplier and Driver roles/workflows; integrated/platform-managed payments; automated driver assignment/dispatch; live GPS tracking; ratings; full analytics and predictive forecasting; small-quantity consumer sales.

## Non-negotiable business rules

- Requested quantity must satisfy both the applicable platform/product minimum and the farmer-set minimum, and must not exceed available listing quantity. There is no universal bulk threshold.
- An order request is not a completed sale until the Farmer responds and the parties agree on terms.
- Buyer and Farmer arrange/settle payment directly. OmishGo does not process, hold or guarantee payment.
- Farmers use the platform free. Buyers pay a service fee; amount and collection method are TBD.
- Transport is manually coordinated by the parties; no Driver assignment or live vehicle tracking in the MVP.
- Distinguish market-observed prices, Farmer listing/asking prices and successfully completed-order prices. Do not merge them into an undifferentiated value.
- Retain source, date, location/market, product, unit and price-type context where available; source chapters qualify the availability of some fields. Do not manufacture missing provenance. See docs/requirements/business-rules.md.
- Selected offline drafts/cache are allowed. A local draft is not published or final until server synchronization/confirmation.

## PWA and technical guidance

- User frontend: React PWA in `web/`.
- Administrator frontend: React web application in `admin-web/`; whether it is separately installable as a PWA is TBD.
- Shared API: Node.js, Express and REST in `server/`.
- Database: MongoDB Atlas.
- Auth: JWT, bcrypt and role-based access. Images: Cloudinary where enabled.
- Use a web app manifest and service worker for the user PWA; define caching and browser storage intentionally.
- Do not put private API responses or sensitive user data in public/shared service-worker caches.
- Enforce all roles and business rules on the server, not only in client route guards.
- Optimize the Farmer/Buyer web experience for lower-end Android and intermittent connectivity.
- Use large touch targets, limited text, meaningful icons and numeric presentation.
- Farmer surfaces use forest green; Buyer surfaces use trust blue; shared navigation uses a dark navy floating pill tab bar.
- Currency is shown as `amount ETB`.
- Long Amharic and Afaan Oromo labels must wrap; do not clip or overflow.
- Translations require review by competent speakers.

## Security and privacy

- Never commit API keys, tokens, credentials, private keys, production database exports or real .env files.
- server/.env.example must contain variable names with blank values only.
- Do not add phone numbers, email addresses, interview-participant identities, recordings or production personal data to repository content, fixtures or screenshots.
- Use synthetic, clearly fictional sample data.
- Do not log passwords, tokens, private messages or unnecessary personal data.
- Treat uploaded content as untrusted input.
- Do not claim a security control, test or deployment exists unless implemented and verified.

## Working style

- Make the smallest safe change that satisfies the task.
- Inspect existing files before editing; avoid destructive rewrites and unrelated refactors.
- Implement working, testable PWA workflows rather than isolated HTML mockups when product development is requested.
- Do not invent endpoints, collections or class attributes before reviewing the draft and source models.
- Explain assumptions and unresolved decisions in the relevant document or pull request.
- Distinguish planned, in progress, implemented, tested and deployed work accurately.
