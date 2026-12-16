# Use Cases

Source: Chapter Three, section 3.2.5, use-case descriptions UC-01 to UC-08. The descriptions below preserve the source actors, intent and flows.

## UC-01 — Register and access account

| Item | Description |
|---|---|
| Primary actor(s) | Farmer, Buyer, Administrator |
| Purpose | A user creates an account or signs in to access authorized functions. |
| Precondition | User has the application or web interface and can provide the required account information. |
| Main success flow | 1. User opens registration. 2. User selects an allowed role and enters required details. 3. System validates the submitted information. 4. System creates the account with the appropriate initial status. 5. User signs in after approval where required. 6. System grants access according to role and account status. |
| Alternative / exception flow | Required fields are missing or invalid; a phone/account already exists; credentials are incorrect; account is pending or rejected. |
| Postcondition | Account is created or authenticated and the user sees the appropriate account status. |

## UC-02 — Review and approve account

| Item | Description |
|---|---|
| Primary actor(s) | Administrator |
| Purpose | Administrator reviews a submitted account and decides whether it can access restricted marketplace functions. |
| Precondition | Administrator is authenticated and has authorization to manage accounts; an account is awaiting review. |
| Main success flow | 1. Administrator opens pending accounts. 2. System displays submitted profile details. 3. Administrator reviews the information. 4. Administrator approves or rejects the account. 5. System updates the account status. 6. System makes the decision visible to the user or issues a notification where supported. |
| Alternative / exception flow | Information is incomplete; administrator requests correction or rejects the account; account has already been reviewed. |
| Postcondition | Account status is updated and access is controlled accordingly. |

## UC-03 — Create and manage produce listing

| Item | Description |
|---|---|
| Primary actor(s) | Farmer |
| Purpose | Farmer publishes available produce and maintains listing information. |
| Precondition | Farmer is authenticated and permitted to create listings. |
| Main success flow | 1. Farmer opens the listing form. 2. Farmer enters product, quantity, unit, asking price, location and other required details. 3. Farmer sets a minimum order quantity where applicable. 4. System validates the information. 5. Farmer submits the listing. 6. System saves and displays the listing. 7. Farmer may later edit availability or close the listing. |
| Alternative / exception flow | Missing or invalid data; quantity or minimum quantity is inconsistent; connectivity is unavailable; listing cannot be saved. |
| Postcondition | A valid listing is stored and made visible according to its status. |

## UC-04 — Search and view produce listings

| Item | Description |
|---|---|
| Primary actor(s) | Buyer |
| Purpose | Buyer discovers available produce that matches purchasing needs. |
| Precondition | Buyer is authenticated and eligible to use the marketplace. |
| Main success flow | 1. Buyer opens marketplace search. 2. Buyer enters a product or applies filters such as location. 3. System retrieves matching available listings. 4. Buyer reviews the results. 5. Buyer opens a listing to view full details. 6. Buyer may contact the farmer or continue to an order request. |
| Alternative / exception flow | No matching listing exists; listing is unavailable or has been closed; connectivity prevents retrieval. |
| Postcondition | Buyer sees matching listings or a clear no-results message. |

## UC-05 — Communicate with trading party

| Item | Description |
|---|---|
| Primary actor(s) | Farmer, Buyer |
| Purpose | Farmer and buyer exchange information about product availability and proposed trade terms. |
| Precondition | Both users have valid accounts and a relevant listing or order context. |
| Main success flow | 1. User opens a conversation or contact option. 2. System identifies the other party. 3. User writes and sends a message. 4. System stores and delivers the message when connectivity permits. 5. Recipient opens the conversation and responds. |
| Alternative / exception flow | Recipient is unavailable; message cannot be delivered; network connection is interrupted; user lacks permission to access the conversation. |
| Postcondition | A message is stored and available to the conversation participants when delivery succeeds. |

## UC-06 — Submit and respond to order request

| Item | Description |
|---|---|
| Primary actor(s) | Buyer, Farmer |
| Purpose | Buyer requests a quantity and farmer accepts, rejects, or discusses the request. |
| Precondition | Buyer is eligible; listing is available; both parties can access the listing. |
| Main success flow | 1. Buyer selects a listing. 2. Buyer enters requested quantity and proposed details. 3. System checks platform minimum, farmer minimum and available quantity. 4. System creates the request if valid. 5. Farmer receives or views the request. 6. Farmer reviews the request and responds. 7. The parties discuss changes if needed. 8. When they agree, the system records the agreed order details and status. |
| Alternative / exception flow | Requested quantity is below a required minimum or exceeds availability; listing is closed; farmer rejects or proposes changes; buyer withdraws request. |
| Postcondition | The request is recorded with its current status and agreed details where confirmed. Payment and transport remain direct/manual arrangements. |

## UC-07 — View market price information

| Item | Description |
|---|---|
| Primary actor(s) | Farmer, Buyer |
| Purpose | User views available price information to support comparison and negotiation. |
| Precondition | Relevant price records exist and the user is authorized to view them. |
| Main success flow | 1. User opens market information. 2. User selects a product and, where available, a market or location and period. 3. System retrieves relevant records. 4. System presents the values with price type, source and date where available. 5. User interprets the information alongside listing details. |
| Alternative / exception flow | No relevant records exist; records are insufficient or inconsistent for comparison; the system displays a limitation rather than an unsupported suggestion. |
| Postcondition | User sees available price information with its context and limitations. |

## UC-08 — Manage marketplace records

| Item | Description |
|---|---|
| Primary actor(s) | Administrator |
| Purpose | Administrator oversees user and listing records and authorized market information. |
| Precondition | Administrator is authenticated and has the required permission. |
| Main success flow | 1. Administrator opens the management interface. 2. System displays records within the administrator's permissions. 3. Administrator reviews an account or listing. 4. Administrator takes an authorized action. 5. System records the updated status and makes the change visible where appropriate. |
| Alternative / exception flow | Administrator lacks permission; record is no longer active; action fails validation. |
| Postcondition | Authorized administrative changes are saved and reflected in the system. |
