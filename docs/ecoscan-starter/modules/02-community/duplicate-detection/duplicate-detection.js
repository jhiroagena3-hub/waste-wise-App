(function () {
  // SECTION 01 — Read the report creation time
  function reportTime(report) {
    if (typeof report.createdAt === 'string') {
      const createdAt = Date.parse(report.createdAt);
      if (Number.isFinite(createdAt)) return createdAt;
    }

    // The older composer stored its creation time in this exact ID format.
    const legacyId = /^report-(\d{13})$/.exec(report.id);
    return legacyId ? Number(legacyId[1]) : NaN;
  }
  // END SECTION 01 — Read the report creation time

  // SECTION 02 — Find nearby unresolved reports in the same category
  function findMatches(reports, point, category, now = Date.now()) {
    const { maxDistanceMeters, maxAgeDays, requireMatchingCategory, unresolvedOnly } = ECOScan.duplicateReportConfig;
    const { isPoint, distanceKm } = ECOScan.location;
    const maxAgeMs = maxAgeDays * 24 * 60 * 60 * 1000;
    if (!isPoint(point) || !category) return [];

    const matches = [];
    reports.forEach(report => {
      if (/^(example-|demo-report-)/.test(report.id) || !isPoint(report.wasteLocation)) return;
      if (unresolvedOnly && (!report.status || report.status === 'Resolved')) return;
      if (requireMatchingCategory && report.type !== category) return;
      const ageMs = now - reportTime(report);
      if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs > maxAgeMs) return;

      const distanceMeters = distanceKm(point, report.wasteLocation) * 1000;
      if (distanceMeters <= maxDistanceMeters) matches.push({ report, distanceMeters });
    });
    return matches.sort((first, second) => first.distanceMeters - second.distanceMeters);
  }

  ECOScan.findPotentialDuplicateReports = findMatches;
  // END SECTION 02 — Find nearby unresolved reports in the same category
})();

ECOScan.connectDuplicateWarning = function (dialog, { form, category, picker, getReports, follow, support, openReport }) {
  // SECTION 03 — Show a matching report and connect its actions
  const { createElement } = ECOScan.shared;
  const results = dialog.querySelector('[data-duplicate-results]');
  const feedback = dialog.querySelector('[data-duplicate-feedback]');
  const composer = form.closest('dialog');
  let reviewedSignature;
  let displayedSignature;

  function renderMatch(match) {
    const { report, distanceMeters } = match;
    const card = createElement('article', 'panel');
    card.append(createElement('p', '', report.text),
      createElement('p', 'muted small', [report.location, Math.round(distanceMeters) + ' m away', report.type, report.status].filter(Boolean).join(' · ')));

    const actions = createElement('div', 'report-card-actions');
    const view = createElement('button', 'outline', 'View existing report');
    view.type = 'button';
    view.onclick = () => {
      dialog.close();
      openReport(report.id);
    };

    const supportButton = createElement('button', 'outline');
    supportButton.type = 'button';
    function updateSupportButton() {
      supportButton.textContent = report.supported ? 'Supported' : 'Support report';
      supportButton.setAttribute('aria-pressed', String(Boolean(report.supported)));
    }
    supportButton.onclick = () => {
      feedback.textContent = '';
      if (!support(report)) feedback.textContent = 'The support change could only be kept for this session.';
      updateSupportButton();
    };
    updateSupportButton();
    actions.append(view, supportButton, follow.createButton(report.id, message => { feedback.textContent = message; }));
    card.append(actions);
    return card;
  }
  // END SECTION 03 — Show a matching report and connect its actions

  // SECTION 04 — Recheck the draft and remember what the user reviewed
  function canPublish() {
    const point = picker.readConfirmedPoint();
    const matches = ECOScan.findPotentialDuplicateReports(getReports(), point, category.value);
    if (!matches.length) return true;

    const signature = JSON.stringify([point.latitude, point.longitude, category.value,
      matches.map(({ report }) => [report.id, report.status])]);
    if (signature === reviewedSignature) return true;
    if (dialog.open) return false;

    displayedSignature = signature;
    feedback.textContent = '';
    results.replaceChildren(...matches.map(renderMatch));
    dialog.showModal();
    return false;
  }

  function resetReview() {
    reviewedSignature = undefined;
  }

  function checkUpdatedDraft() {
    resetReview();
    if (composer.open && picker.readConfirmedPoint()) canPublish();
  }

  category.addEventListener('change', checkUpdatedDraft);
  form.addEventListener('ecoscan:report-location-confirmation-changed', checkUpdatedDraft);
  dialog.querySelector('[data-duplicate-continue]').addEventListener('click', () => {
    reviewedSignature = displayedSignature;
    dialog.close();
    form.querySelector('[type="submit"]').focus();
  });

  return { canPublish, resetReview };
  // END SECTION 04 — Recheck the draft and remember what the user reviewed
};
