# Wastewise — Operational Financial Management Scope

## 01 — Delivered foundation

Status is **implemented and browser-tested as a local frontend**. Use the [admin editing and preview guide](wastewise-admin/README.md) to explore it. This workspace is for actual business operations once the accounting system is approved. Financial planning, feasibility, preliminary BioRecover and BioDecomp costing, supplier price research, application costing, startup investment, projected break-even and projected cash flow remain in separate Google Sheets. Spreadsheet synchronization is outside this scope.

| ID | Module | Prepared interface |
| --- | --- | --- |
| FIN-01 | Financial Overview | Date range, operating performance, balances, revenue by activity, expenses by category, monthly results, and recent transactions |
| FIN-02 | Transactions | Transaction register, source references, and all five status filters |
| FIN-03 | Sales and Invoicing | Invoice register and inactive revenue category presets |
| FIN-04 | Expense Management | Expense register, inactive expense category presets, and expense breakdown |
| FIN-05 | Cash and Bank Accounts | Account balance and reconciliation views |
| FIN-06 | Accounts Receivable | Outstanding customer invoices and receivables aging |
| FIN-07 | Accounts Payable | Outstanding supplier bills and payables aging |
| FIN-08 | Asset Management | Acquired asset register and depreciation schedule |
| FIN-09 | Inventory Valuation | Quantity, valuation, and source inventory reference |
| FIN-10 | Funding and Sponsorships | Funding register and restricted campaign fund utilization |
| FIN-11 | Operational Profitability | Activity revenue, direct costs, operating expenses, and posted profitability |
| FIN-12 | Chart of Accounts | Account code, class, parent, normal balance, and active status |
| FIN-13 | Journal Entries | Accounting period, balanced-entry columns, debit and credit lines, and reversals |
| FIN-14 | Financial Statements | Income Statement, Balance Sheet, Cash Flow Statement, Trial Balance, General Ledger, and links to the operating reports |
| FIN-15 | Financial Audit | Event dates, authorized actors, record references, and reasons |

The nine overview figures cover revenue, cost of sales, gross profit, operating expenses, operating profit, net income, cash balances, receivables, and payables. A dash means the amount is unavailable. A confirmed zero will display as Philippine pesos. The demo computes performance within the selected period and balances as of its end from fictional posted entries. With the demo cleared, the same screens return to empty states. The future backend will supply real posted records. The dashboard should show the returned reporting period and currency, and separate record unavailability from a verified zero balance.

Use **Sales and Invoicing → Revenue categories** for machine, recovered oil, organic product and recyclable material sales, collection and processing services, paid cleanups, commercial sponsorships, maintenance, and other operating revenue. Use **Expense Management → Expense categories** for direct materials, direct labor, processing, collection, cleanups, transportation, machine maintenance, technology, utilities, salaries, rent, marketing, administration, depreciation, disposal, and other operating expenses. All presets start inactive. The preview allows activation for display only. Production categories need stable IDs and controlled configuration history. Where a cost belongs depends on the approved chart and policy.

## 02 — Proposed records and controls

| Proposed record | Important fields and rules |
| --- | --- |
| Business activity and category | Stable ID, label, type, active flag, and optional approved account mapping. Retain prior IDs when a label changes or becomes inactive. |
| Account | Unique code and ID, display name, class, normal balance, optional parent, and active flag. Historical entries retain the same account IDs. |
| Accounting period | Start date, end date, state, closed by, and closed at. The posting service verifies the period is open. |
| Transaction and source references | Unique transaction ID, accounting date, activity ID, source system and record type, linked source IDs, status, and approval and posting metadata. Support Machine, Customer, Supplier, Cleanup, Campaign, Recovery Batch, Inventory Record, Asset, and Invoice IDs. Use links to approved source records rather than copying them. |
| Journal entry and lines | Unique entry ID, transaction ID, period ID, approval and posting references, optional reversal-of ID, and at least two account lines. Each line has a debit or a credit in integer centavos. The server checks the sums match before posting. |
| Invoices, bills, and allocations | Customer or supplier reference, issue and due dates, amounts, posted receivable or payable control-account references, and payment allocations. Aging reads outstanding posted balances as of the selected date. |
| Cash and reconciliation | Cash or bank account link, statement-date and statement-line references, approved matches with posted ledger lines, outstanding differences, and review metadata. |
| Asset register | Actual acquired asset ID and name, acquisition date and cost, useful life, residual value, depreciation method, accumulated depreciation, net book value, status, and assigned activity. Eligible classes cover BioRecover, BioDecomp, other ECOScan equipment, vehicles, tools, computers, and eligible software. |
| Inventory value | Source inventory and recovery batch links, item, quantity and unit, as-of date, approved valuation method, and posted value. An inventory activity alone does not post a financial entry. |
| Funding and utilization | Separate types for commercial sponsorships, donations, grants, restricted campaign funds, capital contributions, and loans. Record receipts, eligible utilization, related project, and remaining restricted balance from authorized entries. The ledger treatment depends on approved terms. A receipt is not automatically sales revenue. |
| Audit event | Unique event ID and timestamp, authorized actor, action, record reference, and reason. Record approvals, posting, reversals, reconciliations, and relevant access or configuration changes. |

### Posting and corrections after approval

- Proposed lifecycle is **Draft → Pending Approval → Approved → Posted**. A separate authorized reversal can give the original transaction an effective **Reversed** status. Its posted lines remain intact.
- Enforce server-side authorization, balanced debits and credits, legal status transitions, an eligible accounting period, and immutable posted amounts and lines. Use database transactions so related records either all post or all remain unchanged. A retry must not create duplicate entries.
- Correct posted figures with an authorized reversal or adjustment. Retain the original entry, reason, actor, and a link between records. Define report treatment for reversal dates so the original and reversal remain visible in the correct periods.
- Source financial reports from approved posted journal lines and reconciled subledgers. Track direct costs, operating expenses, and capital expenditure separately. Approve the exact chart of accounts, period rules, class mappings, statement formulas, and reporting conventions before implementation.

## 03 — Source and verification

The separate `wastewise-admin/` folder contains a static entry point, shared layout and data helpers, and 15 module folders with independent HTML, CSS, JavaScript and editing notes. Root changes are limited to the project README, finance and admin scope documents, development scope, and changelog.

Local Edge checks covered all 15 routes, date range validation and reset, unavailable figures, peso formatting, separate workspace scrolling, phone navigation at 320 px and 390 px, horizontal overflow contained within tables, status options, both category lists, category search and activation, refresh reset, direct report links, and zero preview writes to browser storage. JavaScript syntax and console checks passed. A separate public ECOScan check exercised feed scrolling and all six other sidebar pages. A later section records the browser-local demo checks. Production accounting, authentication, authorization, and server persistence are outside this scope.

## 04 — Exact next task

Conduct a design review for the **operational accounting rules, database, and server-side permissions**. The review should produce an approved chart of accounts and cost mapping, sample balanced entries for each operational source, posting and reversal rules, period and reconciliation rules, and a role matrix with a reviewed database schema. Once approved, begin with authenticated read-only ledger access and server-side authorization tests before building financial posting.


## 05 — Operational finance demo V1.0

The [Demo Data Guide](DEMO-DATA-GUIDE.md) covers preview, editing, checks, and removal. The demo spans September–November 2026 with one August 31 opening entry. All parties, projects, and operational details are fictional. It contains 106 transactions including that opening entry, 25 invoices, 30 expenses, six bills, four cash accounts, eight acquired assets, 20 inventory items, eight funding records, and 341 audit events. The demo uses only its own browser key and does not share data with the public ECOScan app.

All 15 existing modules use the same ledger or the linked source documents. November shows revenue **₱185,000**, cost of sales **₱82,000**, gross profit **₱103,000**, operating expenses **₱62,500**, and operating profit and net income **₱40,500** each. These are calculated totals. Cash closes at **₱573,980**, receivables at **₱134,210**, and payables at **₱286,450**. Profit-and-loss views use dates within the selected period. The balance sheet, trial balance, and subledger balances use cumulative posted activity through the end date.

Changes include scenario, storage, report, validation, and command-line files under `wastewise-admin/demo-data/`. The shared adapter, period controls, table rendering, workspace controls and styles, and affected module column definitions were updated. Tests and limitations are recorded in [CHANGELOG.md](CHANGELOG.md). The next approval task remains the accounting design review described in Section 04.


## 06 — Finance presentation in Admin V2.0

The existing November 2026 snapshot remains the default reporting period. The overview shows revenue, total costs and expenses, net income, and available cash as primary figures. Detailed profitability and balances stay visible beside an SVG chart populated by the same monthly report results. Revenue and expense charts read the existing calculated breakdowns. The 15 routes share paginated tables while retaining their existing fields, filters, and report links.

The Demo Workspace menu uses the existing dataset and integrity checker. First launch loads the demo when the browser has no saved or initialized state. Reset and Clear both ask for confirmation. A separate UI marker preserves an intentionally cleared state on later launches. The data key, seed records, postings, and calculation files were preserved.
