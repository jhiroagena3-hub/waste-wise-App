# Wastewise Admin — Development Scope

## Current delivery

The operational finance foundation is implemented in the separate [Wastewise Admin local workspace](wastewise-admin/README.md). It contains 15 finance routes, shared tables and filters, and a read-only interface for future posted accounting records. No other admin applications were present in this workspace. The public `ecoscan-starter/` sidebar links directly to the preview, and both pages retain their own entry points. **Back to ECOScan** returns to the public feed.

This is a local interface preview for demonstration material. It has no sign-in or runtime financial endpoints. Only fictional finance examples are stored in a dedicated browser key. See the [Demo Data Guide](DEMO-DATA-GUIDE.md) for loading and clearing them.

## Planned access

| Role | Proposed access for approval |
| --- | --- |
| Administrator | Manage internal role assignments and workspace settings. Financial approval and posting remain separate permissions. |
| Finance manager | Review and approve eligible transactions, authorize corrections, and approve period close within assigned scope. |
| Accountant | Prepare entries and reconciliations. Whether they can post approved entries is a separate decision. |
| Auditor | Read-only access to permitted statements, ledger, reconciliation history, and audit events. |

The future server must authenticate staff and check authorization on every financial request and record. Role labels in frontend code, hiding links, and separating paths provide no authentication. Finance should be served behind authenticated internal access before connecting real records. Public ECOScan users must receive no financial records. The database and server must enforce role and record scope, audit sensitive changes, and prevent unauthorized data from being cached in clients.

## Operational connections to prepare

| Future admin workspace | Proposed source linkage |
| --- | --- |
| Machine Management | Machine ID and linked Asset ID. |
| Waste Recovery | Recovery Batch ID and related Inventory Record ID. |
| Community Cleanups | Cleanup ID for separately authorized costs or paid services. |
| Campaigns | Campaign ID and project or funding reference. |
| Inventory | Inventory Record ID and the associated movement or valuation reference. |
| Deployment Management | Deployment record ID with Machine ID or Asset ID as applicable. |
| Customer Management | Customer ID and Invoice ID. Supplier costs use Supplier ID. |
| Partnership Management | Partner record ID and the related sponsorship or funding agreement. |

Finance keeps source IDs and authorized accounting facts. Operational modules remain the source of their own records. A cleanup registration, waste report, campaign interaction, or other non-financial activity cannot create an accounting transaction on its own.

## Next development task

Review and approve the accounting rules, relational database design, and server-side role and approval matrix in the [operational finance scope](FINANCIAL-DEVELOPMENT-SCOPE.md). That review is the next task before implementation of authentication, financial data entry, or posting.


## Admin UI/UX V2.0

The Admin shell now groups Workspace and Administration destinations, with Finance expandable inside Workspace. All 15 existing finance routes and direct report URLs remain available. Destinations outside Finance show clearly labeled placeholders. The local preview profile menu includes Settings and Back to ECOScan.

The redesigned finance dashboard adds four primary metrics, period shortcuts, and charts from the existing posted demo records. All record modules share compact filters, sticky table headings, record counts, and pagination. The [Admin UI Guide](ADMIN-UI-GUIDE.md) identifies the editing points and responsive layout. [CHANGELOG.md](CHANGELOG.md) records local verification.
