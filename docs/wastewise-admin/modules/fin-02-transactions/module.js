import { transactionStatuses } from '../../shared/finance-data.js';

// SECTION 01 — Transactions views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "transactions",
    title: "Transaction register",
    columns: [
      ["date", "Date"],
      ["id", "Transaction ID"],
      ["type", "Transaction type"],
      ["description", "Description"],
      ["activity", "Business activity"],
      ["accounts", "Account codes"],
      ["source", "Source module and record"],
      ["paymentMethod", "Payment method"],
      ["amount", "Amount", "peso"],
      ["status", "Status", "status"],
      ["demo", "Data"]
    ],
    empty: "No financial transactions are available.",
    statuses: transactionStatuses
  }
];
// END SECTION 01 — Transactions views and columns
