(function () {
  // SECTION 01 — Image size and compression
  const maximumEdge = 1280; // Resize larger frames to save browser storage.
  const jpegQuality = 0.76; // A value between 0 and 1. Higher values use more space.
  const method = 'in-app-camera';
  // END SECTION 01 — Image size and compression

  // SECTION 02 — Save one frame and its evidence details
  ECOScan.captureCameraFrame = function (video) {
    const capturedAt = new Date().toISOString();
    if (!video.videoWidth || !video.videoHeight || video.readyState < 2) {
      throw new Error('The camera preview is not ready.');
    }

    const scale = Math.min(1, maximumEdge / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    // Drawing the frame into a fresh canvas preserves its ratio and drops original image metadata.
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const image = canvas.toDataURL('image/jpeg', jpegQuality);
    if (!image.startsWith('data:image/jpeg;base64,')) throw new Error('The photo could not be encoded.');

    const id = 'photo-' + Array.from(crypto.getRandomValues(new Uint32Array(4)), value =>
      value.toString(16).padStart(8, '0')).join('');
    return { image, id, capturedAt, method, width: canvas.width, height: canvas.height };
  };
  // END SECTION 02 — Save one frame and its evidence details
})();
