// SECTION 01 — Store a browser-local profile ID
ECOScan.connectLocalReportProfile = function () {
  const { readStoredData, writeStoredData } = ECOScan.shared;
  const key = 'local-report-profile';
  const createdAtKey = 'local-report-profile-created-at';
  let profileId = readStoredData(key, null);

  function getOrCreateId() {
    if (profileId) return profileId;
    const newId = 'local-' + Array.from(crypto.getRandomValues(new Uint32Array(4)), number => number.toString(16).padStart(8, '0')).join('');
    if (!writeStoredData(key, newId)) return null;
    profileId = newId;
    writeStoredData(createdAtKey, { id: profileId, occurredAt: new Date().toISOString() });
    return profileId;
  }

  function owns(report) {
    // Display names such as Guest are shared and do not prove ownership.
    return Boolean(profileId && report.ownerProfileId === profileId);
  }

  function readCreatedAt() {
    const event = readStoredData(createdAtKey, null);
    return event?.id === profileId ? event.occurredAt : null;
  }

  return { getOrCreateId, readId: () => profileId, readCreatedAt, owns };
};
// END SECTION 01 — Store a browser-local profile ID

ECOScan.connectMyReports = function (dialog, openButton, { getReports, owns, openReport, viewLocation }) {
  // SECTION 02 — Group owned reports by status
  const { createElement } = ECOScan.shared;
  const filter = dialog.querySelector('select');
  const list = dialog.querySelector('[data-my-reports-list]');
  const ongoingStatuses = ['Verified', 'Scheduled', 'In progress'];

  function groupFor(report) {
    if (report.status === 'Resolved') return 'resolved';
    if (ongoingStatuses.includes(report.status)) return 'ongoing';
    return 'pending';
  }
  // END SECTION 02 — Group owned reports by status

  // SECTION 03 — Display one owned report and its actions
  function renderReport(report) {
    const card = createElement('article', 'panel');
    const reportId = createElement('small', '', 'Report ID: ' + report.id);
    const metadata = createElement('p', 'muted small',
      [report.date || report.createdAt, report.type, report.status].filter(Boolean).join(' · '));
    card.append(reportId, createElement('p', '', report.text), metadata);
    if (report.location) card.append(createElement('p', 'muted small', report.location));

    const actions = createElement('div', 'report-card-actions');
    const original = createElement('button', 'outline', 'Open original report');
    original.type = 'button';
    original.onclick = () => {
      dialog.close();
      openReport(report.id);
    };
    actions.append(original);

    if (ECOScan.location.isPoint(report.wasteLocation)) {
      const map = createElement('button', 'outline', 'View Location');
      map.type = 'button';
      map.onclick = () => viewLocation(report);
      actions.append(map);
    }
    card.append(actions, ECOScan.reportTracking.createTracker(report));
    return card;
  }
  // END SECTION 03 — Display one owned report and its actions

  // SECTION 04 — Refresh totals and filtered results
  function render() {
    const ownedReports = getReports().filter(owns);
    dialog.querySelector('[data-my-total]').textContent = ownedReports.length;
    dialog.querySelector('[data-my-ongoing]').textContent = ownedReports.filter(report => groupFor(report) === 'ongoing').length;
    dialog.querySelector('[data-my-resolved]').textContent = ownedReports.filter(report => groupFor(report) === 'resolved').length;

    const results = ownedReports.filter(report => filter.value === 'all' || groupFor(report) === filter.value);
    list.replaceChildren(...results.map(renderReport));
    if (!results.length) {
      const message = ownedReports.length ? 'No reports match this filter.' : 'No reports have been submitted from this browser profile yet.';
      list.append(createElement('p', 'muted', message));
    }
  }

  filter.addEventListener('change', render);
  openButton.addEventListener('click', () => {
    render();
    dialog.showModal();
  });
  // END SECTION 04 — Refresh totals and filtered results
};
