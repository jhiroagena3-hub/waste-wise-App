(function () {
  // SECTION 01 — Official lifecycle and initial report history
  const stages = Object.freeze(['Reported', 'Verified', 'Scheduled', 'In progress', 'Resolved']);
  const initialStatus = stages[0];

  function createInitialProgress() {
    const createdAt = new Date().toISOString();
    return { status: initialStatus, createdAt, statusHistory: [{ status: initialStatus, occurredAt: createdAt }] };
  }
  // END SECTION 01 — Official lifecycle and initial report history

  // SECTION 02 — Future permission and transition policy
  // A future backend must check this permission from an authenticated account.
  // The browser exposes a rule for integration, with no action that edits official status.
  function canAdvanceStatus(currentStatus, nextStatus, permissions) {
    if (permissions?.canManageReportStatus !== true) return false;
    const currentStep = stages.indexOf(currentStatus);
    return currentStep >= 0 && stages[currentStep + 1] === nextStatus && stages.includes(nextStatus);
  }

  function historyTime(entry) {
    return typeof entry?.occurredAt === 'string' ? Date.parse(entry.occurredAt) : NaN;
  }

  function recordedHistory(report) {
    const records = Array.isArray(report.statusHistory) ? report.statusHistory : [];
    // Sort a copy so displaying a legacy report never rewrites saved history.
    return records.filter(entry => typeof entry?.status === 'string' && Number.isFinite(historyTime(entry)))
      .sort((first, second) => historyTime(first) - historyTime(second));
  }
  // END SECTION 02 — Future permission and transition policy

  // SECTION 03 — Read-only progress tracker
  function createTracker(report) {
    const { findById, createElement } = ECOScan.shared;
    const tracker = findById('report-tracking-template').content.firstElementChild.cloneNode(true);
    tracker.querySelector('[data-progress-current]').textContent = report.status ? '· ' + report.status : '';
    const stageList = tracker.querySelector('[data-progress-stages]');
    stages.forEach(stage => {
      const item = createElement('li', '', stage);
      if (stage === report.status) item.setAttribute('aria-current', 'step');
      stageList.append(item);
    });

    const history = recordedHistory(report);
    const historyList = tracker.querySelector('[data-progress-history]');
    tracker.querySelector('[data-progress-empty]').hidden = history.length > 0;
    history.forEach(entry => {
      const item = createElement('li');
      const timestamp = createElement('time', 'muted', ' · ' + new Date(historyTime(entry)).toLocaleString());
      timestamp.dateTime = entry.occurredAt;
      item.append(createElement('strong', '', entry.status), timestamp);
      if (entry.message) item.append(createElement('p', '', entry.message));
      // A future Before & After post can use the referenced photos on this evidence record.
      if (entry.evidence?.description) item.append(createElement('p', 'muted', entry.evidence.description));
      historyList.append(item);
    });

    return tracker;
  }

  ECOScan.reportTracking = { createInitialProgress, canAdvanceStatus, createTracker };
  // END SECTION 03 — Read-only progress tracker
})();
