ECOScan.connectReportFollowing = function () {
  // SECTION 01 — Browser-local follow records
  const { readStoredData, writeStoredData, createElement, showNotification } = ECOScan.shared;
  const storageKey = 'followed-reports';
  const savedIds = readStoredData(storageKey, []);
  const followedIds = new Set(Array.isArray(savedIds) ? savedIds.filter(id => typeof id === 'string') : []);

  function isFollowing(reportId) {
    return followedIds.has(reportId);
  }
  // END SECTION 01 — Browser-local follow records

  // SECTION 02 — Follow and unfollow one report
  function toggle(reportId) {
    const next = new Set(followedIds);
    if (next.has(reportId)) next.delete(reportId);
    else next.add(reportId);
    if (!writeStoredData(storageKey, [...next])) return false;

    const following = next.has(reportId);
    if (following) followedIds.add(reportId);
    else followedIds.delete(reportId);

    document.querySelectorAll('[data-follow-report]').forEach(button => {
      if (button.dataset.followReport === reportId) updateButton(button, reportId);
    });

    // A future notification feature can listen for this local event.
    document.dispatchEvent(new CustomEvent('ecoscan:report-follow-changed', {
      detail: { reportId, following }
    }));
    return true;
  }
  // END SECTION 02 — Follow and unfollow one report

  // SECTION 03 — Reusable follow button
  function updateButton(button, reportId) {
    const following = isFollowing(reportId);
    button.setAttribute('aria-pressed', String(following));
    button.textContent = following ? 'Following' : 'Follow report';
    button.title = following ? 'Unfollow this report' : 'Follow this report on this browser';
  }

  function createButton(reportId, onFailure = showNotification) {
    const button = createElement('button', 'outline report-follow-button');
    button.type = 'button';
    button.dataset.followReport = reportId;
    updateButton(button, reportId);
    button.onclick = () => {
      if (!toggle(reportId)) onFailure('Could not save the follow change on this browser.');
    };
    return button;
  }

  return { isFollowing, createButton, getIds: () => [...followedIds] };
  // END SECTION 03 — Reusable follow button
};
