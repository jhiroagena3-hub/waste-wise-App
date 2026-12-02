ECOScan.connectCamera = function (dialog, { onAccept, onClose }) {
  // SECTION 01 — Camera controls and request state
  const control = name => dialog.querySelector('[data-camera-' + name + ']');
  const video = control('video');
  const review = control('review');
  const status = control('status');
  const captureButton = control('capture');
  const switchButton = control('switch');
  const torchButton = control('torch');
  const retryButton = control('retry');
  const retakeButton = control('retake');
  const acceptButton = control('accept');
  let stream = null;
  let candidate = null;
  let nextDeviceId = null;
  let requestNumber = 0;
  // END SECTION 01 — Camera controls and request state

  // SECTION 02 — Turn off the camera and explain failures
  function stopTracks(media) {
    media?.getTracks().forEach(track => track.stop());
  }

  function stopPreview() {
    requestNumber++;
    stopTracks(stream);
    stream = null;
    video.srcObject = null;
    video.hidden = true;
    captureButton.disabled = true;
    nextDeviceId = null;
    switchButton.hidden = torchButton.hidden = true;
    torchButton.disabled = false;
    torchButton.setAttribute('aria-pressed', 'false');
  }

  function showFailure(message) {
    stopPreview();
    captureButton.hidden = true;
    retryButton.hidden = false;
    status.textContent = message + ' A camera photo is required for a new waste report.';
    retryButton.focus();
  }

  function cameraError(error) {
    switch (error.name) {
      case 'NotAllowedError':
      case 'SecurityError':
        return 'Camera access was blocked. Allow Camera in this site’s browser settings and try again.';
      case 'NotFoundError':
      case 'OverconstrainedError':
        return 'No suitable camera was found. Connect or enable a camera and try again.';
      case 'NotReadableError':
      case 'AbortError':
        return 'The camera could not start. Close any other app using it and try again.';
      default:
        return 'The camera could not start. Check that it is connected and try again.';
    }
  }

  function clearReview() {
    candidate = null;
    review.hidden = retakeButton.hidden = acceptButton.hidden = true;
    review.removeAttribute('src');
  }
  // END SECTION 02 — Turn off the camera and explain failures

  // SECTION 03 — Start a silent live preview after an explicit click
  async function start(deviceId) {
    stopPreview();
    clearReview();
    retryButton.hidden = true;
    captureButton.hidden = false;
    status.textContent = 'Waiting for the camera…';
    if (!window.isSecureContext) {
      showFailure('Camera access needs HTTPS or localhost.');
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      showFailure('This browser does not support in-app camera access.');
      return;
    }

    const request = requestNumber;
    try {
      // An ideal rear camera still lets a desktop use its available webcam.
      const media = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: deviceId ? { deviceId: { exact: deviceId } } : { facingMode: { ideal: 'environment' } }
      });
      // Permission may resolve after the camera window was closed.
      if (request !== requestNumber || !dialog.open) {
        stopTracks(media);
        return;
      }

      stream = media;
      const track = stream.getVideoTracks()[0];
      if (!track) throw new Error('No video track');
      track.addEventListener('ended', () => {
        if (stream === media) showFailure('The camera disconnected. Check your camera and try again.');
      });
      video.srcObject = stream;
      video.hidden = false;
      await video.play();
      if (request !== requestNumber) return;

      captureButton.disabled = false;
      status.textContent = 'Center the waste issue, then select Capture photo.';
      updateOptionalControls(track, request);
    } catch (error) {
      if (request === requestNumber) showFailure(cameraError(error));
    }
  }
  // END SECTION 03 — Start a silent live preview after an explicit click

  // SECTION 04 — Show camera switching and torch when supported
  async function updateOptionalControls(track, request) {
    try {
      const torch = track.getCapabilities?.().torch;
      torchButton.hidden = !(torch === true || (Array.isArray(torch) && torch.includes(true)));
      const cameras = (await navigator.mediaDevices.enumerateDevices())
        .filter(device => device.kind === 'videoinput' && device.deviceId);
      if (request !== requestNumber || cameras.length < 2) return;
      const current = cameras.findIndex(device => device.deviceId === track.getSettings().deviceId);
      nextDeviceId = cameras[(current + 1) % cameras.length].deviceId;
      switchButton.hidden = false;
    } catch {
      // A browser can allow basic capture while limiting optional hardware controls.
    }
  }

  switchButton.addEventListener('click', () => start(nextDeviceId));
  torchButton.addEventListener('click', async () => {
    const track = stream?.getVideoTracks()[0];
    if (!track) return;
    const request = requestNumber;
    const enabled = torchButton.getAttribute('aria-pressed') !== 'true';
    torchButton.disabled = true;
    try {
      await track.applyConstraints({ advanced: [{ torch: enabled }] });
      if (request === requestNumber) torchButton.setAttribute('aria-pressed', String(enabled));
    } catch {
      if (request === requestNumber) status.textContent = 'The camera torch could not be changed. You can still capture a photo.';
    } finally {
      if (request === requestNumber) torchButton.disabled = false;
    }
  });
  // END SECTION 04 — Show camera switching and torch when supported

  // SECTION 05 — Capture, review, and release the camera
  captureButton.addEventListener('click', () => {
    if (!stream || captureButton.disabled) return;
    try {
      candidate = ECOScan.captureCameraFrame(video);
    } catch {
      showFailure('The photo could not be captured. Wait for a live preview and try again.');
      return;
    }

    stopPreview();
    captureButton.hidden = true;
    review.src = candidate.image;
    review.hidden = retakeButton.hidden = acceptButton.hidden = false;
    status.textContent = 'Review this photo, then use it or take another.';
    acceptButton.focus();
  });

  function close() {
    stopPreview();
    clearReview();
    if (dialog.open) dialog.close();
  }

  retryButton.addEventListener('click', () => start());
  retakeButton.addEventListener('click', () => start());
  acceptButton.addEventListener('click', () => {
    if (!candidate) return;
    onAccept(candidate);
    close();
  });
  control('close').addEventListener('click', close);
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    stopPreview();
    clearReview();
    onClose();
  });
  window.addEventListener('pagehide', close);

  return {
    open() {
      if (dialog.open) return;
      dialog.showModal();
      start();
    },
    close
  };
  // END SECTION 05 — Capture, review, and release the camera
};
