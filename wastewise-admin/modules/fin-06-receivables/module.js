// SECTION 01 — Accounts Receivable views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "receivables",
    title: "Outstanding invoices",
    columns: [
      ["invoiceId", "Invoice ID"],
      ["customer", "Fictional customer"],
      ["date", "Issue date"],
      ["dueDate", "Due date"],
      ["amount", "Invoice total", "peso"],
      ["paid", "Collected", "peso"],
      ["outstanding", "Outstanding", "peso"],
      ["aging", "Aging"],
      ["status", "Status", "status"]
    ],
    empty: "No receivables are available.",
    statuses: ["Partially paid", "Unpaid", "Overdue", "Overdue · partially paid"]
  },
  {
    key: "receivables-aging",
    title: "Receivables Aging",
    columns: [
      ["customer", "Fictional customer"],
      ["current", "Current", "peso"],
      ["age30", "1–30 days", "peso"],
      ["age60", "31–60 days", "peso"],
      ["age90", "61–90 days", "peso"],
      ["over90", "Over 90 days", "peso"]
    ],
    empty: "No posted receivable balances are available."
  }
];
// END SECTION 01 — Accounts Receivable views and columns
