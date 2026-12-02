// SECTION 01 — Cash and Bank Accounts views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "cash-bank",
    title: "Cash and bank accounts",
    columns: [
      ["id", "Account ID"],
      ["name", "Account"],
      ["opening", "Opening balance", "peso"],
      ["receipts", "Period receipts", "peso"],
      ["disbursements", "Period disbursements", "peso"],
      ["balance", "Closing book balance", "peso"],
      ["date", "As-of date"]
    ],
    empty: "No cash or bank accounts are available."
  },
  {
    key: "reconciliations",
    title: "Reconciliations",
    columns: [
      ["accountId", "Account ID"],
      ["statementId", "Demo statement reference"],
      ["date", "Statement date"],
      ["matchedEntryId", "Matched journal"],
      ["movement", "Statement movement", "peso"],
      ["difference", "Difference", "peso"],
      ["reviewer", "Demo reviewer"]
    ],
    empty: "No reconciliation records are available."
  }
];
// END SECTION 01 — Cash and Bank Accounts views and columns
