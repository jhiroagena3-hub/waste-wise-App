import { transactionStatuses } from '../../shared/finance-data.js';

// SECTION 01 — Journal Entries views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "journals",
    title: "Journal entries",
    columns: [
      ["id", "Journal ID"],
      ["transactionId", "Transaction ID"],
      ["date", "Accounting date"],
      ["periodId", "Accounting period"],
      ["debits", "Debits", "peso"],
      ["credits", "Credits", "peso"],
      ["reversalOf", "Reversal of"],
      ["status", "Status", "status"]
    ],
    empty: "No journal entries are available.",
    statuses: transactionStatuses
  },
  {
    key: "journal-lines",
    title: "Debit and credit lines",
    columns: [
      ["journalId", "Journal ID"],
      ["lineId", "Line ID"],
      ["account", "Account"],
      ["debit", "Debit", "peso"],
      ["credit", "Credit", "peso"],
      ["source", "Source reference"]
    ],
    empty: "No journal lines are available."
  }
];
// END SECTION 01 — Journal Entries views and columns
