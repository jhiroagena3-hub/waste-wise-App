# Wastewise Admin — Operational Finance Demo V1.0

All people, organizations, transactions, asset costs, and production quantities in this demo are fictional. Dates use Philippine business days and audit timestamps display in Asia/Manila. Money is displayed in Philippine pesos and calculated in whole centavos.

## Load, reset, and clear

1. Open the full project folder in VS Code. Right-click `ecoscan-starter/index.html`, choose **Open with Live Server**, and select **Wastewise Admin**.
2. The first launch loads the fictional records automatically. In **Demo Workspace**, look for **Passed · 15/15 checks** and choose **View Validation Results** to see the details. Loading again uses the same records.
3. The dashboard starts on **November 2026**. Apply a September range to compare results, or select **Clear** in the date filter to see all three months. Report date filters also apply to the statement and related period views. Registers such as Transactions and Invoices show the full demo history.
4. Refresh on the same hostname, port, and browser profile to see the saved demo. Select **Reset Demo Data** and confirm to rebuild the original records. In **Demo Workspace**, select **Clear Demo Data** and confirm to remove the finance records. Refreshing keeps the data cleared. Use **Load Demo Data** to restore it.

Clears made with V1 predate the initialization marker. V2 treats an empty V1 browser as a first launch.

## Edit the samples

| File in `wastewise-admin/demo-data/` | What to change |
| --- | --- |
| `demo-config.js` | Reporting dates, currency helpers, time zone, business activities, and segments |
| `demo-accounts.js` | Account codes, the chart structure, and the cash accounts |
| `demo-sales.js` | Fictional customers and suppliers, invoice scenarios, stock sold, and customer payments |
| `demo-costs.js` | Operating and direct costs, supplier credit terms, and partial settlements |
| `demo-assets-stock.js` | Hypothetical asset costs, useful lives, inventory quantities, and production stock transfers |
| `demo-funding.js` | Fictional funding sources, projects, restricted terms, and eligible payouts |
| `demo-seeder.js` | Opening balances, transfers, principal repayments, the reversal, the sample status workflow, and the links that build one deterministic dataset |
| `demo-ledger.js` and `demo-subledgers.js` | Posted journal reports plus calculations for receivables, payables, assets, inventory, and funding |
| `demo-reports.js` | Columns and records supplied to existing screens |
| `demo-storage.js` and `demo-validator.js` | The dedicated browser storage key and the integrity checks |

### Add a demonstration transaction

1. Use the closest existing scenario. For a sale, copy a row in `demo-sales.js`. Pick the month and day, an existing fictional customer ID, and an activity from `demo-config.js`. Follow the row comment for its quantity and unit price. If it sells stock, use an existing stock ID and keep enough units available on that date.
2. Use a cash account code for a cash sale, or leave that field `null` and enter a due date for a credit sale. Add a payment only when the scenario includes a collection. The seed links the invoice, payment, stock movement, and journal using their IDs.
3. Run the command below. Fix any failed check, then choose **Reset Demo Data** in the browser to see the new records. Edit the source scenarios for deterministic changes. The module screens are read-only financial previews.

```sh
node wastewise-admin/demo-data/check-demo.mjs
```

The browser also checks a dataset when loading it or restoring it after a refresh. A failed dataset is withheld from the reports. If you change an economic assumption, totals will follow the resulting postings. The November targets are an example for V1.0.

## Reconciliation and accounting assumptions

- An August 31 entry carries the four fictional opening cash balances into the September–November activity. The simulated cash statement is derived at seeding and retained as a separate comparison inside the demo. It has no independent bank source.
- A credit invoice recognizes revenue once. A linked collection reduces receivables. Cash sales have a receipt linked to the same sale without a second posting. Bills and their settlements follow the same link pattern.
- Inventory uses moving weighted-average cost. Sale and consumption issues reduce stock and post cost of sales. Simulated production transfers cost from inputs to finished goods. No yield is a measurement of Wastewise operations.
- Straight-line depreciation starts in the acquisition month in this simplified scenario. Direct costs are included in cost of sales. Shared administrative costs stay in General Business Operations unless specifically assigned to a segment.
- Earned commercial sponsorships are revenue in this scenario. Owner contributions are equity, and loans are liabilities. The fictional donation, grant, and campaign receipts have restrictions. Eligible payouts reduce the restricted liability. **Linked funding uses** also shows allocations of unrestricted receipts to selected existing costs and acquisitions. Those allocations create no new journal lines. Transfers, loan principal repayments, and capital funding do not enter operating profit. No interest or tax is modeled.
- Draft, Pending Approval, and Approved proposals have no posted lines. A reversed posting retains its lines. Its later offset has its own date and journal, so reports for a period between them can still show the original.

## Before a production deployment

Clear demonstration records in any preview browser you used. Replace the demo read adapter with an approved authenticated source. Exclude the demo controls, fixtures, and demo storage code from the production release. The browser key is `wastewise-admin:finance-demo:v1`. A UI-only marker named `wastewise-admin:finance-demo:v1:initialized` remembers that the demo was previously initialized or cleared. Keep the finance namespace separate from production finance and from public ECOScan. Demo audit entries are editable browser records and cannot establish who took a real action.
