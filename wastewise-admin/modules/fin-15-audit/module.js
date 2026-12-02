// SECTION 01 — Financial Audit views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "audit",
    title: "Audit history",
    columns: [
      ["date", "Timestamp (Manila)"],
      ["id", "Audit ID"],
      ["actor", "Demo user"],
      ["action", "Action"],
      ["recordId", "Related record"],
      ["before", "Previous state"],
      ["after", "New state"],
      ["reason", "Description"]
    ],
    empty: "No financial audit events are available."
  }
];
// END SECTION 01 — Financial Audit views and columns
