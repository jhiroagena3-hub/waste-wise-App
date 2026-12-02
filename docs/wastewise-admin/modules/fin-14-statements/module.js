// SECTION 01 — Financial Statements views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "income-statement",
    title: "Income Statement",
    columns: [
      ["line", "Line item"],
      ["period", "Period"],
      ["amount", "Amount", "peso"]
    ],
    empty: "No posted income statement is available."
  },
  {
    key: "balance-sheet",
    title: "Balance Sheet",
    columns: [
      ["account", "Account group"],
      ["date", "As-of date"],
      ["amount", "Balance", "peso"]
    ],
    empty: "No posted balance sheet is available."
  },
  {
    key: "cash-flow",
    title: "Cash Flow Statement",
    columns: [
      ["section", "Cash flow activity"],
      ["line", "Line item"],
      ["period", "Period"],
      ["amount", "Amount", "peso"]
    ],
    empty: "No posted cash flow statement is available."
  },
  {
    key: "trial-balance",
    title: "Trial Balance",
    columns: [
      ["code", "Account code"],
      ["account", "Account"],
      ["debit", "Debits", "peso"],
      ["credit", "Credits", "peso"]
    ],
    empty: "No posted trial balance is available."
  },
  {
    key: "general-ledger",
    title: "General Ledger",
    columns: [
      ["date", "Date"],
      ["account", "Account"],
      ["journalId", "Journal ID"],
      ["debit", "Debit", "peso"],
      ["credit", "Credit", "peso"],
      ["balance", "Running balance", "peso"]
    ],
    empty: "No posted general ledger is available."
  }
];
// END SECTION 01 — Financial Statements views and columns
