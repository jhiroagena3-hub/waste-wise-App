// SECTION 01 — Chart of Accounts views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "chart-of-accounts",
    title: "Account directory",
    columns: [
      ["code", "Account code"],
      ["name", "Account name"],
      ["class", "Account class"],
      ["parent", "Parent account"],
      ["normalBalance", "Normal balance"],
      ["status", "Status", "status"]
    ],
    empty: "No accounts are available. The account structure is awaiting approval.",
    statuses: ["Active", "Inactive"]
  }
];
// END SECTION 01 — Chart of Accounts views and columns
