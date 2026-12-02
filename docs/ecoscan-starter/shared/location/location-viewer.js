ECOScan.location.connectViewer = function (dialog) {
  // SECTION 01 — Viewer fields and report status colors
  const fields = name => dialog.querySelector('[data-location-' + name + ']');
  const place = fields('viewer-place');
  const category = fields('viewer-category');
  const resolution = fields('viewer-status');
  const coordinates = fields('viewer-coordinates');
  const container = fields('map');
  const mapStatus = fields('map-status');
  const copyStatus = fields('copy-status');
  const fullscreenButton = fields('fullscreen');
  const directionsLink = fields('directions');
  const googleMapsLink = fields('google-map');
  const markerTones = new Map([
    ['reported', 'reported'],
    ['verified', 'verified'],
    ['scheduled', 'scheduled'],
    ['in progress', 'in-progress'],
    ['resolved', 'resolved']
  ]);

  let map;
  let sizeObserver;
  let requestVersion = 0;
  // END SECTION 01 — Viewer fields and report status colors

  // SECTION 02 — Report details and Google Maps links
  function showReportDetails(report) {
    const label = report.label?.trim();
    const status = report.status?.trim();
    place.textContent = label || '';
    place.hidden = !label;
    category.textContent = report.category?.trim() || 'Unspecified';
    resolution.textContent = status || 'Unspecified';
    // Keep legacy status labels such as Under review and give them a neutral pin.
    const markerTone = markerTones.get(status?.toLowerCase()) || 'neutral';
    resolution.dataset.locationTone = markerTone;

    // The display, clipboard, and navigation links all use the saved precision.
    const coordinateText = value => value.toLocaleString('en-US', {
      useGrouping: false, maximumSignificantDigits: 21
    });
    const latitude = coordinateText(report.point.latitude);
    const longitude = coordinateText(report.point.longitude);
    const point = latitude + ',' + longitude;
    coordinates.textContent = latitude + ', ' + longitude;
    directionsLink.href = 'https://www.google.com/maps/dir/?' + new URLSearchParams({ api: '1', destination: point });
    googleMapsLink.href = 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query: point });
    copyStatus.textContent = '';
    return markerTone;
  }

  fields('copy').addEventListener('click', async () => {
    const request = requestVersion;
    const text = coordinates.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (dialog.open && request === requestVersion) copyStatus.textContent = 'Coordinates copied.';
    } catch (error) {
      if (dialog.open && request === requestVersion) window.prompt('Copy these coordinates:', text);
    }
  });
  // END SECTION 02 — Report details and Google Maps links

  // SECTION 03 — Fullscreen map and size changes
  function setFullscreen(fullscreen) {
    dialog.classList.toggle('is-fullscreen', fullscreen);
    fullscreenButton.textContent = fullscreen ? 'Exit fullscreen' : 'Fullscreen map';
    if (fullscreen) dialog.scrollTop = 0;
    map?.resize();
  }

  fullscreenButton.addEventListener('click', () => setFullscreen(!dialog.classList.contains('is-fullscreen')));
  function exitFullscreenOnDismiss(event) {
    if (dialog.classList.contains('is-fullscreen')) {
      event.preventDefault();
      setFullscreen(false);
    }
  }

  dialog.addEventListener('cancel', exitFullscreenOnDismiss);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') exitFullscreenOnDismiss(event);
  });
  // END SECTION 03 — Fullscreen map and size changes

  // SECTION 04 — Open, center, and clean up the map
  function clearMap() {
    requestVersion++;
    sizeObserver?.disconnect();
    sizeObserver = undefined;
    map?.remove();
    map = undefined;
    container.hidden = true;
    fullscreenButton.disabled = true;
    setFullscreen(false);
  }

  dialog.addEventListener('close', () => {
    if (!dialog.open) clearMap();
  });

  return async function viewLocation(report) {
    if (dialog.open) return;
    clearMap();
    const request = requestVersion;
    const isCurrent = () => request === requestVersion && dialog.open;
    dialog.querySelector('h2').textContent = report.title || 'Waste report location';
    fields('status-label').textContent = report.title ? 'Status' : 'Resolution status';
    const markerTone = showReportDetails(report);

    container.hidden = false;
    mapStatus.hidden = false;
    mapStatus.textContent = 'Loading map…';
    dialog.showModal();

    try {
      const newMap = await ECOScan.location.mountMap(container, () => report.point, message => {
        mapStatus.textContent = message;
        mapStatus.hidden = false;
      }, undefined, isCurrent, markerTone);
      if (!isCurrent() || !newMap) return;

      map = newMap;
      if (mapStatus.textContent === 'Loading map…') mapStatus.hidden = true;
      fullscreenButton.disabled = false;

      // The dialog is now visible. Measure again before centering on the report.
      map.resize();
      map.showPoint(report.point, true);
      if (typeof ResizeObserver === 'function') {
        sizeObserver = new ResizeObserver(() => {
          if (isCurrent()) map.resize();
        });
        sizeObserver.observe(container);
      }
    } catch (error) {
      if (!isCurrent()) return;
      container.hidden = true;
      mapStatus.textContent = error.message;
    }
  };
  // END SECTION 04 — Open, center, and clean up the map
};
