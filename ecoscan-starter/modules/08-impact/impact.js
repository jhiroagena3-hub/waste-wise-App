// SECTION 01 — Display the local report count
ECOScan.updateLocalReportCount = function (count) {
  // The Community Feed provides this count. Sample waste figures live in impact.html.
  ECOScan.shared.findById('report-count').textContent = count;
};
// END SECTION 01 — Display the local report count
