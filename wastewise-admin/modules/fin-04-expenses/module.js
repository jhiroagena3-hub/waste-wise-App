import { transactionStatuses } from '../../shared/finance-data.js';

// SECTION 01 — Expense Management views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "expenses",
    title: "Expense register",
    columns: [
      ["id", "Expense ID"],
      ["date", "Incurred date"],
      ["description", "Description"],
      ["supplier", "Fictional supplier"],
      ["billId", "Bill ID"],
      ["category", "Expense category"],
      ["costClass", "Cost classification"],
      ["account", "Account"],
      ["amount", "Amount", "peso"],
      ["status", "Status", "status"]
    ],
    empty: "No expenses are available.",
    statuses: transactionStatuses
  },
  {
    key: "expense-categories",
    title: "Expense categories",
    columns: [
      ["name", "Category"],
      ["status", "Status", "status"],
      ["name", "Preview setting", "toggle"]
    ],
    empty: "No categories are available.",
    statuses: ["Active", "Inactive"],
    // These are editable demonstration presets. Nothing is written to storage.
    rows: [
      {"name": "Direct materials", "status": "Inactive"},
      {"name": "Direct labor", "status": "Inactive"},
      {"name": "Waste processing costs", "status": "Inactive"},
      {"name": "Waste collection costs", "status": "Inactive"},
      {"name": "Cleanup costs", "status": "Inactive"},
      {"name": "Transportation", "status": "Inactive"},
      {"name": "Machine maintenance", "status": "Inactive"},
      {"name": "Technology expenses", "status": "Inactive"},
      {"name": "Utilities", "status": "Inactive"},
      {"name": "Salaries", "status": "Inactive"},
      {"name": "Rent", "status": "Inactive"},
      {"name": "Marketing", "status": "Inactive"},
      {"name": "Administrative expenses", "status": "Inactive"},
      {"name": "Depreciation", "status": "Inactive"},
      {"name": "Waste disposal", "status": "Inactive"},
      {"name": "Other operating expenses", "status": "Inactive"}
    ]
  },
  {
    key: "expense-breakdown",
    title: "Expense Breakdown",
    columns: [
      ["category", "Category"],
      ["activity", "Business activity"],
      ["costClass", "Cost classification"],
      ["amount", "Expense total", "peso"]
    ],
    empty: "No posted expenses are available."
  }
];
// END SECTION 01 — Expense Management views and columns
