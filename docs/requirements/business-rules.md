# Business Rules

Source: Chapter Three, section 3.2.2, Table 3.2. IDs and statements are transcribed from the chapter.

| ID | Business rule |
|---|---|
| BR-01 | A user must register and authenticate before accessing functions that require an account. |
| BR-02 | The initial user roles are Farmer, Buyer, and Administrator. Supplier and Driver roles are outside the initial MVP. |
| BR-03 | An account may require administrator review and approval before the user can access restricted marketplace functions. |
| BR-04 | Only a Farmer can create and manage that farmer's own produce listings. |
| BR-05 | A listing must identify the produce, available quantity and unit, asking price, location, and other required details before it can be published. |
| BR-06 | A farmer may specify the minimum quantity accepted for a single order. The platform may also define a product-specific minimum quantity. |
| BR-07 | A buyer's requested quantity must satisfy the applicable platform minimum and farmer-set minimum and must not exceed the available quantity. |
| BR-08 | Only eligible agricultural buyers may use the marketplace for bulk purchasing. Individual consumers seeking small quantities are outside the target buyer group. |
| BR-09 | A buyer may submit an order request against an available listing. The request is not a completed sale until the farmer responds and the parties agree on the terms. |
| BR-10 | Order status and agreed details must be recorded so that both parties can refer to the same request and its current state. |
| BR-11 | Payments are arranged and settled directly between the farmer and buyer outside OmishGo. The platform does not process, hold, or guarantee payment in the initial version. |
| BR-12 | Transport is coordinated manually by the farmer and buyer. The platform may retain agreed pickup and destination details, but it does not assign drivers or provide live tracking in the MVP. |
| BR-13 | Market-price information must distinguish market-observed prices, farmer listing/asking prices, and prices recorded for successfully completed orders. |
| BR-14 | A price record should retain its product, price, price type, source, date, and location/market where available. Comparisons or suggestions should be shown only when the available data are sufficient. |
| BR-15 | Users may access only the functions and records permitted by their roles. Administrative actions must be restricted to authorized administrators. |
| BR-16 | Selected drafts and cached information may be stored locally, but server-dependent changes must be synchronized and confirmed before being treated as published or final. |

## Additional project constraints

- Farmers use the platform free of charge; buyers pay a service fee. Chapter One states that the amount and collection method are not yet determined.
- Click-to-call is a communication fallback where included in the MVP.
- Currency presentation in UI guidance is `amount ETB` (e.g., `11,400 ETB`); standardized measurement unit is `Kuntal (100 kg)`.
- UI color and navigation roles: farmer forest green (`#1B5E20`), buyer trust blue (`#1565C0`), white docked mobile bottom tab bar (aligned with the approved Figma visual baseline).

## Price provenance reconciliation note

The project brief supplied for repository setup requires every price record to retain source, date, location, product and unit. The chapters are not perfectly uniform: Chapter One, section 1.10.5, says each record should identify source, date, location, product and price type; Chapter Two FR-12/NFR-11 qualify some fields with “where available”; Chapter Three BR-14 specifically qualifies location/market as “where available” and does not list unit in that rule. This is a source-level wording discrepancy. Preserve available provenance, identify missing fields explicitly and do not generate unsupported comparisons. Confirm with the advisor whether source/date/location/product/unit are mandatory for every record before finalizing the data validation contract.

The chapters explicitly avoid a universal bulk-quantity threshold. Apply the applicable product/platform minimum and farmer-set minimum, and do not exceed availability.
