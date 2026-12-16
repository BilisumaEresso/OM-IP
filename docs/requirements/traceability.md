# Requirements Traceability

This is an initial analysis mapping from Chapter Two functional requirements to Chapter Three use cases, business rules and conceptual classes. The accountable owner column is a proposed mapping to Chapter One's WBS leads and the assigned team roles; it is not a separately stated requirement in the chapters. All statuses are **Not started** for this scaffold unless explicitly changed by the team.

| FR | UC | BR | Conceptual class(es) | Proposed owner | Status |
|---|---|---|---|---|---|
| FR-01 | UC-01 | BR-01, BR-03, BR-15 | User, Farmer, Buyer, Administrator | Rabira Asfaw | Not started |
| FR-02 | UC-01, UC-08 | BR-02, BR-03, BR-15 | User, Farmer, Buyer, Administrator | Abinu Mathewos | Not started |
| FR-03 | UC-02 | BR-03, BR-15 | User, Administrator, Notification | Bilisuma Ereso | Not started |
| FR-04 | UC-03 | BR-04, BR-05, BR-16 | Farmer, ProductListing | Bilisuma Ereso | Not started |
| FR-05 | UC-03, UC-06 | BR-06, BR-07 | Farmer, ProductListing, Order | Abinu Mathewos | Not started |
| FR-06 | UC-04 | BR-08 | Buyer, ProductListing | Bilisuma Ereso | Not started |
| FR-07 | UC-04 | BR-08 | Buyer, ProductListing | Bilisuma Ereso | Not started |
| FR-08 | UC-06 | BR-06, BR-07, BR-08 | Farmer, Buyer, ProductListing, Order | Abinu Mathewos | Not started |
| FR-09 | UC-05 | BR-09, BR-10, BR-15 | Farmer, Buyer, Message | Abinu Mathewos | Not started |
| FR-10 | UC-06 | BR-09, BR-10, BR-11 | Farmer, Buyer, ProductListing, Order | Abinu Mathewos | Not started |
| FR-11 | UC-01, UC-02, UC-03, UC-05, UC-06, UC-08 | BR-03, BR-10, BR-15 | User, Notification, Message, Order | Abinu Mathewos | Not started |
| FR-12 | UC-07 | BR-13, BR-14 | MarketPriceRecord | Abinu Mathewos | Not started |
| FR-13 | UC-07 | BR-13, BR-14 | MarketPriceRecord, ProductListing, Order | Abinu Mathewos | Not started |
| FR-14 | UC-07 | BR-14 | MarketPriceRecord | Abinu Mathewos | Not started |
| FR-15 | UC-06 | BR-12 | Order, TransportArrangement | Abinu Mathewos | Not started |
| FR-16 | UC-02, UC-08 | BR-03, BR-15, BR-16 | Administrator, User, ProductListing, Order, MarketPriceRecord, Notification | Bilisuma Ereso | Not started |
| FR-17 | UC-01, UC-03, UC-04, UC-05, UC-06, UC-07, UC-08 | — | User | Eyob Beneberu | Not started |
| FR-18 | UC-03, UC-04, UC-05, UC-06 | BR-16 | User, ProductListing, Order, Message, Notification | Bilisuma Ereso | Not started |

## Mapping notes

- Use cases, rules and classes are mapped where their responsibilities directly support the requirement; this is an analysis traceability proposal for team review.
- NFR cross-links are recorded in the related requirements and test plan rather than this required FR-to-UC matrix.
- FR-17 is a cross-cutting localization requirement; Chapter Three does not assign it a specific business rule.
- Owners are proposed from the WBS: backend/API and data tasks generally map to Abinu; authentication/security to Rabira; mobile and web frontend to Bilisuma; design/prototypes to Eyob; research to Alazar; reports/docs to Biniyam.
- Update the matrix as requirements are clarified and implementation/test status changes. Do not mark a requirement implemented or verified without evidence.
