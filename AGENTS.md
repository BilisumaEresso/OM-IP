# AI Coding Assistant Guidance

## Project identity

OmishGo is an Addis Ababa University Industrial Project I group project: **A Mobile and Web Platform for Agricultural Marketplace, Market Price Analysis, and Transport Coordination**. The development method is the Prototyping Model. The repository is a team development scaffold; do not assume an application feature is implemented merely because it appears in documentation.

## Source authority

1. Chapters One, Two and Three in docs/chapters/ are authoritative.
2. If this repository brief conflicts with a chapter, follow the chapter and report the conflict.
3. If chapters conflict with one another, record the disagreement explicitly. Do not silently choose.
4. Do not invent requirement wording, priorities, phase names, WBS codes or assignments, class attributes, endpoint names, collection names, partner commitments, findings, dates, usernames or test results.
5. Preserve source IDs exactly: FR-01–FR-18, NFR-01–NFR-12, BR-01–BR-16 and UC-01–UC-08.

## MVP actors and scope

Actors: Farmer, Buyer (eligible agricultural bulk buyer) and Administrator.

Included capabilities: registration/authentication; profiles and role management; account review/approval; farmer listings; buyer discovery/search/filtering; quantity validation; communication; order details/status; notifications; market-price information and basic comparison when data are sufficient; manual transport details; administration; three-language UI; selected offline drafts/cache.

Outside MVP: Supplier and Driver roles/workflows; integrated/platform-managed payments; automated driver assignment/dispatch; live GPS tracking; ratings; full analytics and predictive forecasting; small-quantity consumer sales.

## Non-negotiable business rules

- Requested quantity must satisfy both the applicable platform/product minimum and the farmer-set minimum, and must not exceed available listing quantity. There is no universal bulk threshold.
- An order request is not a completed sale until the farmer responds and the parties agree on terms.
- Buyer and farmer arrange/settle payment directly. OmishGo does not process, hold or guarantee payment.
- Farmers use the platform free. Buyers pay a service fee; amount and collection method are TBD.
- Transport is manually coordinated by the parties; no driver assignment or live vehicle tracking in the MVP.
- Distinguish market-observed prices, farmer listing/asking prices and successfully completed-order prices. Do not merge them into an undifferentiated value.
- Retain source, date, location/market, product, unit and price-type context; source chapters qualify the availability of some fields. Do not manufacture missing provenance. See docs/requirements/business-rules.md.
- Selected offline drafts/cache are allowed. A local draft is not published or final until server synchronization/confirmation.

## Design and technology constraints

- Mobile: React Native with Expo. Admin web: React. API: Node.js, Express and REST. Database: MongoDB Atlas.
- Auth: JWT, bcrypt and role-based access. Images: Cloudinary. Offline storage: AsyncStorage. i18n: JSON resources for English, Amharic and Afaan Oromo.
- Use large touch targets, limited text, meaningful icons and numeric presentation.
- Farmer surfaces use forest green; buyer surfaces use trust blue; shared navigation uses a dark navy floating pill tab bar.
- Currency is shown as `amount ETB`.
- Long Amharic and Afaan Oromo labels must wrap; do not clip or overflow.
- Translations require review by competent speakers. Never claim machine-generated translations are approved.
- Optimize for lower-end Android devices and limited connectivity.

## Security and privacy

- Never commit API keys, tokens, credentials, private keys, production database exports or real .env files.
- server/.env.example must contain variable names with blank values only.
- Do not add phone numbers, email addresses, interview-participant identities, recordings or production personal data to repository content, fixtures or screenshots.
- Use synthetic, clearly fictional sample data.
- Enforce permissions on the server, not only by hiding client controls.
- Do not log passwords, tokens, private messages or unnecessary personal data.
- Treat uploaded content as untrusted input.
- Do not claim a security control, test or deployment exists unless implemented and verified.

## Working style

- Make the smallest safe change that satisfies the task.
- Inspect existing files before editing; avoid destructive rewrites and unrelated refactors.
- Explain assumptions and unresolved decisions in the relevant document or pull request.
- Do not add application code in a documentation-only task.
- HTML prototypes are allowed only under prototypes/NNN-name/index.html and must be self-contained with synthetic data.
- Distinguish planned, in progress, implemented, tested and deployed work accurately.
