ECOScan.connectReportPhoto = function (form, cameraDialog, viewer, onChange) {
  // SECTION 01 — Camera evidence and thumbnail controls
  const takeButton = form.querySelector('[data-report-camera-open]');
  const retakeButton = form.querySelector('[data-photo-retake]');
  const row = form.querySelector('[data-report-photo-row]');
  const preview = form.querySelector('#photo-preview');
  const time = form.querySelector('[data-photo-time]');
  const full = viewer.querySelector('[data-photo-full]');
  const openButton = form.querySelector('[data-photo-open]');
  let opener;
  let evidence = null;
  // END SECTION 01 — Camera evidence and thumbnail controls

  // SECTION 02 — Use only a still photo accepted in the camera dialog
  const camera = ECOScan.connectCamera(cameraDialog, {
    onAccept(photo) {
      evidence = photo;
      preview.src = photo.image;
      time.dateTime = photo.capturedAt;
      time.textContent = 'Captured ' + new Date(photo.capturedAt).toLocaleString();
      row.hidden = false;
      takeButton.hidden = true;
      onChange();
    },
    onClose() {
      if (!form.closest('dialog').open) return;
      (opener?.hidden ? openButton : opener)?.focus();
    }
  });

  function openCamera(event) {
    opener = event.currentTarget;
    camera.open();
  }

  takeButton.addEventListener('click', openCamera);
  retakeButton.addEventListener('click', openCamera);

  function reset() {
    camera.close();
    evidence = null;
    preview.removeAttribute('src');
    time.removeAttribute('datetime');
    time.textContent = '';
    row.hidden = true;
    takeButton.hidden = false;
    onChange();
  }
  // END SECTION 02 — Use only a still photo accepted in the camera dialog

  // SECTION 03 — Review or remove accepted evidence
  openButton.addEventListener('click', () => {
    if (!evidence) return;
    full.src = evidence.image;
    viewer.showModal();
  });
  viewer.querySelector('[data-photo-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    full.removeAttribute('src');
    openButton.focus();
  });
  form.querySelector('[data-photo-remove]').addEventListener('click', () => {
    reset();
    takeButton.focus();
  });

  return { reset, read: () => evidence, closeCamera: camera.close };
  // END SECTION 03 — Review or remove accepted evidence
};
