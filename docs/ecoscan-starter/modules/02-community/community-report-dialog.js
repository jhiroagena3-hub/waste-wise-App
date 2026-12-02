ECOScan.connectReportDialog = function (dialog, openButtons, { hasDraft, resetDraft }) {
  // SECTION 01 — Dialog controls
  const description = dialog.querySelector('#report-text');
  const closeButton = dialog.querySelector('[data-close-report]');
  const discardButton = dialog.querySelector('[data-discard-report]');
  let opener;
  // END SECTION 01 — Dialog controls

  // SECTION 02 — Open and restore keyboard focus
  function open(event) {
    if (dialog.open) return;

    opener = event.currentTarget;
    document.documentElement.classList.add('report-dialog-open');
    dialog.showModal();
    const name = ECOScan.readVolunteerDetails?.().displayName || 'Guest';
    dialog.querySelector('[data-report-profile-name]').textContent = name;
    dialog.querySelector('[data-report-profile-avatar]').textContent = name.charAt(0).toUpperCase();
    description.focus();
  }

  function close() {
    if (!dialog.open) return;

    dialog.close();
    document.documentElement.classList.remove('report-dialog-open');
    opener?.focus({ preventScroll: true });
  }

  openButtons.forEach(button => button.addEventListener('click', open));
  closeButton.addEventListener('click', close);
  function keepDraftAndClose(event) {
    event.preventDefault();
    close();
  }

  dialog.addEventListener('cancel', keepDraftAndClose);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') keepDraftAndClose(event);
  });
  // END SECTION 02 — Open and restore keyboard focus

  // SECTION 03 — Discard only with confirmation
  discardButton.addEventListener('click', () => {
    if (hasDraft() && !window.confirm('Discard this unfinished waste report?')) return;

    resetDraft();
    close();
  });

  return { close };
  // END SECTION 03 — Discard only with confirmation
};
