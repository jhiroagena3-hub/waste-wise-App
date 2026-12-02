// SECTION 01 — Funding and Sponsorships views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "funding",
    title: "Funding register",
    columns: [
      ["id", "Funding ID"],
      ["source", "Fictional source"],
      ["classification", "Classification"],
      ["date", "Receipt date"],
      ["project", "Related project"],
      ["restrictions", "Restrictions"],
      ["received", "Received", "peso"],
      ["utilized", "Utilized", "peso"],
      ["remaining", "Restricted balance", "peso"],
      ["transactionId", "Accounting transaction"]
    ],
    empty: "No funding receipts are available."
  },
  {
    key: "fund-utilization",
    title: "Campaign Fund Utilization",
    columns: [
      ["id", "Funding ID"],
      ["campaignId", "Campaign ID"],
      ["project", "Fictional project"],
      ["received", "Restricted receipts", "peso"],
      ["utilized", "Eligible utilization", "peso"],
      ["remaining", "Remaining balance", "peso"],
      ["transactionId", "Receipt transaction"]
    ],
    empty: "No restricted balances are available."
  },
  {
    key: "funding-use-details",
    title: "Linked funding uses",
    columns: [
      ["id", "Use reference"],
      ["fundingId", "Funding ID"],
      ["date", "Date"],
      ["kind", "Use type"],
      ["transactionId", "Linked transaction"],
      ["amount", "Amount utilized", "peso"]
    ],
    empty: "No linked fund uses are available."
  }
];
// END SECTION 01 — Funding and Sponsorships views and columns
