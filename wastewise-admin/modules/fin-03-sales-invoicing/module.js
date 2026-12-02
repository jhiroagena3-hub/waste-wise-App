// SECTION 01 — Sales and Invoicing views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "invoices",
    title: "Invoices",
    columns: [
      ["id", "Invoice ID"],
      ["customer", "Fictional customer"],
      ["customerType", "Customer type"],
      ["date", "Issue date"],
      ["dueDate", "Due date"],
      ["items", "Line items"],
      ["amount", "Invoice total", "peso"],
      ["paid", "Collected", "peso"],
      ["outstanding", "Outstanding", "peso"],
      ["status", "Payment status", "status"]
    ],
    empty: "No invoices are available.",
    statuses: ["Paid", "Partially paid", "Unpaid", "Overdue", "Overdue · partially paid"]
  },
  {
    key: "revenue-categories",
    title: "Revenue categories",
    columns: [
      ["name", "Category"],
      ["status", "Status", "status"],
      ["name", "Preview setting", "toggle"]
    ],
    empty: "No categories are available.",
    statuses: ["Active", "Inactive"],
    // These are editable demonstration presets. Nothing is written to storage.
    rows: [
      {"name": "Machine sales", "status": "Inactive"},
      {"name": "Recovered oil sales", "status": "Inactive"},
      {"name": "Organic product sales", "status": "Inactive"},
      {"name": "Recyclable material sales", "status": "Inactive"},
      {"name": "Waste collection services", "status": "Inactive"},
      {"name": "Waste processing services", "status": "Inactive"},
      {"name": "Paid cleanup services", "status": "Inactive"},
      {"name": "Commercial sponsorships", "status": "Inactive"},
      {"name": "Maintenance services", "status": "Inactive"},
      {"name": "Other operating revenue", "status": "Inactive"}
    ]
  },
  {
    key: "invoice-lines",
    title: "Invoice line items",
    columns: [
      ["invoiceId", "Invoice ID"],
      ["customer", "Fictional customer"],
      ["description", "Item or service"],
      ["inventoryId", "Inventory ID"],
      ["quantity", "Quantity"],
      ["unitPrice", "Unit price", "peso"],
      ["amount", "Line total", "peso"]
    ],
    empty: "No linked demo records are available."
  },
  {
    key: "customer-payments",
    title: "Customer payments",
    columns: [
      ["id", "Receipt ID"],
      ["invoiceId", "Invoice ID"],
      ["customer", "Fictional customer"],
      ["date", "Date"],
      ["transactionId", "Transaction ID"],
      ["paymentMethod", "Method"],
      ["amount", "Collected", "peso"]
    ],
    empty: "No linked demo records are available."
  }
];
// END SECTION 01 — Sales and Invoicing views and columns
