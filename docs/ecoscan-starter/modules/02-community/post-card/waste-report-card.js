ECOScan.connectWasteReportCard = function (renderPostCard, viewReportLocation, following) {
  // SECTION 01 — Connect waste reports to the shared card
  const { createElement } = ECOScan.shared;

  function renderWasteReportCard(report) {
    return renderPostCard(report, {
      status: report.status,
      photoLabel: 'Photo attached to waste report',
      fillDetails: details => {
        showReportDetails(details, report);
        details.append(ECOScan.reportTracking.createTracker(report));
      },
      share: {
        label: 'Report',
        summary: report.text + '\nLocation: ' + report.location + '\nStatus: ' + report.status
      }
    });
  }
  // END SECTION 01 — Connect waste reports to the shared card

  // SECTION 02 — Waste category, location, and GPS
  function showReportDetails(details, report) {
    const description = [report.location, report.type].filter(Boolean).join(' · ');
    if (description) details.append(createElement('p', 'post-location', '⌖ ' + description));

    const actions = createElement('div', 'report-card-actions');
    actions.append(following.createButton(report.id));
    details.append(actions);

    // Older reports can have a place label without GPS coordinates.
    if (!ECOScan.location.isPoint(report.wasteLocation)) return;

    const button = createElement('button', 'outline post-view-location', 'View Location');
    button.type = 'button';
    button.onclick = () => viewReportLocation(report);
    actions.prepend(button);
  }

  return renderWasteReportCard;
  // END SECTION 02 — Waste category, location, and GPS
};
