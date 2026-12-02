// SECTION 01 — Accounts Payable views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "payables",
    title: "Outstanding bills",
    columns: [
      ["id", "Bill ID"],
      ["supplier", "Fictional supplier"],
      ["description", "Purchase description"],
      ["date", "Bill date"],
      ["dueDate", "Due date"],
      ["amount", "Original amount", "peso"],
      ["paid", "Paid", "peso"],
      ["outstanding", "Outstanding", "peso"],
      ["aging", "Aging"],
      ["status", "Status", "status"]
    ],
    empty: "No payables are available.",
    statuses: ["Partially paid", "Unpaid"]
  },
  {
    key: "payables-aging",
    title: "Payables Aging",
    columns: [
      ["supplier", "Fictional supplier"],
      ["current", "Current", "peso"],
      ["age30", "1–30 days", "peso"],
      ["age60", "31–60 days", "peso"],
      ["age90", "61–90 days", "peso"],
      ["over90", "Over 90 days", "peso"]
    ],
    empty: "No posted payable balances are available."
  },
  {
    key: "supplier-payments",
    title: "Supplier settlements",
    columns: [
      ["id", "Settlement ID"],
      ["billId", "Bill ID"],
      ["supplier", "Fictional supplier"],
      ["date", "Date"],
      ["transactionId", "Transaction ID"],
      ["paymentMethod", "Method"],
      ["amount", "Paid", "peso"]
    ],
    empty: "No linked demo records are available."
  }
];
// END SECTION 01 — Accounts Payable views and columns
