# Functional Requirements

Source: Chapter Two, section 2.3.1, Table 2.6. Statements and IDs are transcribed from the chapter.

| ID | Name | Requirement |
|---|---|---|
| FR-01 | User registration and authentication | The system shall allow users to create accounts and sign in using their approved credentials. Authentication shall distinguish the supported user roles. |
| FR-02 | User profile and role management | The system shall maintain user profile information and identify whether an account is a farmer, buyer, or administrator. Supplier and driver roles are not part of the initial MVP. |
| FR-03 | Account review and approval | The system shall allow an administrator to review and approve or reject accounts before restricted marketplace functions are made available. |
| FR-04 | Farmer product listing | The system shall allow an approved farmer to create, view, update, and manage a produce listing containing product/crop, variety or grade where available, quantity, unit, location, price or price basis, minimum order quantity, description, and images where supported. |
| FR-05 | Farmer minimum quantity | The system shall allow a farmer to specify the minimum quantity accepted for a single order. The listing shall also respect any product-specific minimum quantity set by the platform. |
| FR-06 | Buyer product discovery | The system shall allow approved buyers to browse and search available listings and view relevant product, quantity, price, location, and seller details. |
| FR-07 | Buyer search and filtering | The system shall support filtering or searching by relevant listing attributes such as crop, location, and quantity, subject to the data available in each listing. |
| FR-08 | Quantity eligibility validation | The system shall prevent an order request from being accepted when it is below the applicable platform or farmer minimum quantity, or exceeds the available listing quantity. |
| FR-09 | Farmer–buyer communication | The system shall provide a communication channel through which farmers and buyers can discuss product availability, price, quantity, quality, and transaction arrangements. |
| FR-10 | Order and transaction details | The system shall record the relevant details of an order or transaction within the platform, including the parties, product, quantity, agreed terms where entered, and status. It shall not represent this record as proof that an off-platform payment has been received. |
| FR-11 | Notifications | The system shall notify users about relevant account, listing, message, and order-related events supported by the MVP. |
| FR-12 | Market-price information | The system shall store market-price observations with the product, location or market, date, unit, value, and source where those details are available. |
| FR-13 | Price-type distinction | The system shall distinguish market-observed prices, farmer listing or asking prices, and prices recorded for successfully completed orders. These values shall not be merged into one undifferentiated price. |
| FR-14 | Basic price comparison | Where sufficient and relevant records exist, the system shall present basic comparisons or price suggestions with their source and time context. It shall not generate unsupported forecasts or present incomplete data as definitive market prices. |
| FR-15 | Manual transport coordination | The system shall allow parties to record or exchange pickup point, destination, quantity/load, and preferred timing information to support manual transport arrangements. |
| FR-16 | Administration | The system shall provide administrators with functions to review accounts, manage inappropriate or incomplete listings, and oversee the core marketplace records. |
| FR-17 | Language support | The system shall provide interface text in English, Amharic, and Afaan Oromo for the supported MVP screens. |
| FR-18 | Selected offline support | The system shall support selected local drafts and cached information where specified, and synchronize eligible changes when connectivity becomes available. |
