// SECTION 01 — Asset Management views and columns
// Each column has a data key, visible label, and optional display style.
export const views = [
  {
    key: "assets",
    title: "Acquired assets",
    columns: [
      ["id", "Asset ID"],
      ["name", "Asset name"],
      ["date", "Acquisition date"],
      ["transactionId", "Acquisition transaction"],
      ["cost", "Acquisition cost", "peso"],
      ["usefulLife", "Useful life (months)"],
      ["residualValue", "Residual value", "peso"],
      ["method", "Depreciation method"],
      ["accumulated", "Accumulated depreciation", "peso"],
      ["bookValue", "Net book value", "peso"],
      ["status", "Asset status", "status"],
      ["activity", "Assigned business activity"]
    ],
    empty: "No acquired assets are available.",
    statuses: ["In service", "Idle", "Disposed"]
  },
  {
    key: "depreciation",
    title: "Asset Depreciation Schedule",
    columns: [
      ["assetId", "Asset ID"],
      ["date", "Period end"],
      ["method", "Method"],
      ["transactionId", "Depreciation transaction"],
      ["charge", "Depreciation charge", "peso"],
      ["accumulated", "Accumulated", "peso"],
      ["bookValue", "Net book value", "peso"]
    ],
    empty: "No posted depreciation is available."
  }
];
// END SECTION 01 — Asset Management views and columns
