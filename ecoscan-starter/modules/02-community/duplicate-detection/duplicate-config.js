// SECTION 01 — Duplicate warning limits
ECOScan.duplicateReportConfig = Object.freeze({
  maxDistanceMeters: 50,        // Straight-line distance between confirmed map pins.
  maxAgeDays: 7,                // Count back from the time the draft is checked.
  requireMatchingCategory: true,
  unresolvedOnly: true
});
// END SECTION 01 — Duplicate warning limits
