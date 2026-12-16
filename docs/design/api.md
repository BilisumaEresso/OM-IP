# REST API Design

**DRAFT — no endpoint paths, HTTP methods, payloads or status-code contract is fixed here.**

Selected stack: Node.js, Express and REST. Chapter Three's conceptual classes do not prescribe endpoints or database collections. API design must be derived from approved requirements and the validated conceptual model.

## Expected API capability areas

- Registration, sign-in and role-based authorization.
- Profile and role management.
- Administrator account review/approval.
- Farmer product listings and listing availability.
- Buyer browse/search/filter and listing details.
- Quantity validation and order requests/responses.
- Farmer–buyer messaging and notifications.
- Market-price observations and basic comparisons.
- Manual transport arrangement details.
- Administrator oversight of authorized records.

## Endpoint contract checklist

For each approved operation, document:

| Concern | Required definition |
|---|---|
| Traceability | Original FR/NFR/BR/UC IDs |
| Actor/auth | Permitted role, ownership and authorization checks |
| Request | Required fields, types, validation, limits and examples |
| Response | Response shape and data minimization |
| State transitions | Valid transitions and server-side invariants |
| Errors | Validation, authentication, authorization, conflict and not-found behavior |
| Privacy | Personal information returned and why it is necessary |
| Offline | What may be drafted locally and what requires server confirmation |
| Tests | Positive, negative, boundary, retry and authorization cases |

## Mandatory business invariants

- Validate requested quantity against the platform/product minimum and farmer-set minimum.
- Reject requests exceeding current available listing quantity.
- An order request is not a completed sale.
- Do not add payment processing, escrow or platform-held funds to the MVP.
- Keep market-observed, asking and completed-order prices distinct.
- Do not present unsupported comparisons or suggestions from insufficient/incomplete data.
- Transport remains manually coordinated; no driver assignment or live tracking.
- Local draft changes are not published/final until server confirmation.

## Open API decisions

Endpoint naming/versioning, token expiry/renewal, request/response schema, pagination, sorting/filter syntax, idempotency, upload flow, rate limits, notification transport and error format are TBD. Confirm them with the backend lead before implementation. Update API docs and tests together after a contract is approved.
