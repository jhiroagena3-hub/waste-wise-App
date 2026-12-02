// SECTION 01 — Operational Profitability views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "activity-profitability",
    title: "Operational Profitability",
    columns: [
      ["activity", "Business activity"],
      ["date", "Period"],
      ["revenue", "Revenue", "peso"],
      ["directCosts", "Direct costs", "peso"],
      ["grossProfit", "Gross profit", "peso"],
      ["operatingExpenses", "Operating expenses", "peso"],
      ["operatingProfit", "Operating profit", "peso"],
      ["margin", "Operating margin"]
    ],
    empty: "No posted activity results are available."
  },
  {
    key: "activity-revenue",
    title: "Revenue by Business Activity",
    columns: [
      ["activity", "Business activity"],
      ["date", "Period"],
      ["category", "Revenue category"],
      ["revenue", "Posted revenue", "peso"]
    ],
    empty: "No posted activity revenue is available."
  }
];
// END SECTION 01 — Operational Profitability views and columns
