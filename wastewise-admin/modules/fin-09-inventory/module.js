// SECTION 01 — Inventory Valuation views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "inventory-valuation",
    title: "Inventory Valuation",
    columns: [
      ["inventoryId", "Inventory ID"],
      ["item", "Item"],
      ["category", "Category"],
      ["unit", "Unit"],
      ["openingQuantity", "Opening units"],
      ["receipts", "Period receipts"],
      ["issues", "Period issues"],
      ["quantity", "Closing units"],
      ["unitCost", "Weighted unit cost", "peso"],
      ["value", "Carrying value", "peso"],
      ["date", "As-of date"]
    ],
    empty: "No recorded inventory valuations are available."
  },
  {
    key: "inventory-movements",
    title: "Stock movements",
    columns: [
      ["id", "Movement ID"],
      ["date", "Date"],
      ["itemId", "Inventory ID"],
      ["item", "Item"],
      ["kind", "Movement"],
      ["units", "Change in units"],
      ["value", "Change in value", "peso"],
      ["transactionId", "Transaction ID"]
    ],
    empty: "No linked demo records are available."
  }
];
// END SECTION 01 — Inventory Valuation views and columns
