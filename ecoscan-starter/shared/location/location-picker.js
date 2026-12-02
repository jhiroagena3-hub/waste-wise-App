ECOScan.location.connectPicker = function (picker, form) {
  // SECTION 01 — Location fields and draft state
  const { isPoint, requestPosition, preferredAccuracyMeters, mountMap } = ECOScan.location;
  const get = selector => picker.querySelector(selector);
  const openButton = form.querySelector('[data-location-open]');
  const initialButtonLabel = openButton.textContent;
  const summary = form.querySelector('[data-location-summary]');
  const gpsButton = get('[data-location-gps]');
  const preciseButton = get('[data-location-precise]');
  const editor = get('[data-location-editor]');
  const latitudeInput = get('[data-location-latitude]');
  const longitudeInput = get('[data-location-longitude]');
  const description = get('#report-location');
  const confirmButton = get('[data-location-confirm]');
  const status = get('[data-location-status]');
  const mapButton = get('[data-location-show-map]');
  const mapContainer = get('[data-location-map]');
  const mapStatus = get('[data-location-map-status]');
  const initialMessage = status.textContent;
  let candidate = null;
  let confirmedPoint = null;
  let confirmedDescription = '';
  let gpsRequest = 0;
  let mapRequest = 0;
  let map;
  // END SECTION 01 — Location fields and draft state

  // SECTION 02 — Candidate pin and coordinate fields
  function cancelGpsResult() {
    // Manual picks and closed popups take priority over a late GPS callback.
    gpsRequest++;
    gpsButton.disabled = preciseButton.disabled = false;
    preciseButton.hidden = false;
    status.removeAttribute('aria-busy');
  }

  function setPoint(point, center = false) {
    candidate = point;
    latitudeInput.value = point?.latitude ?? '';
    longitudeInput.value = point?.longitude ?? '';
    map?.showPoint(point, center);
  }

  function readCoordinate(input) {
    const value = input.value.trim().replace(',', '.');
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) ? Number(value) : NaN;
  }

  function editCoordinates() {
    cancelGpsResult();
    const point = { latitude: readCoordinate(latitudeInput), longitude: readCoordinate(longitudeInput), source: 'manual' };
    candidate = isPoint(point) ? point : null;
    map?.showPoint(candidate, Boolean(candidate));
    status.textContent = candidate ? 'Review the pin, then confirm the location.' : 'Enter a valid latitude and longitude.';
  }

  latitudeInput.addEventListener('input', editCoordinates);
  longitudeInput.addEventListener('input', editCoordinates);
  // END SECTION 02 — Candidate pin and coordinate fields

  // SECTION 03 — One-time GPS, retry, and high accuracy
  async function locate(highAccuracy) {
    const request = ++gpsRequest;
    gpsButton.disabled = preciseButton.disabled = true;
    status.setAttribute('aria-busy', 'true');
    status.textContent = 'Looking for your location (up to 30 seconds)…';
    try {
      const reading = await requestPosition({ highAccuracy });
      if (request !== gpsRequest) return;
      gpsButton.hidden = true;
      setPoint({
        latitude: reading.latitude,
        longitude: reading.longitude,
        source: 'gps',
        gpsReading: {
          accuracyMeters: reading.accuracyMeters,
          capturedAt: new Date(reading.capturedAt).toISOString()
        }
      }, true);
      const accuracy = Math.ceil(reading.accuracyMeters);
      status.textContent = 'Estimated accuracy: ±' + accuracy + ' m. ' +
        (accuracy > preferredAccuracyMeters ? 'Move the pin or try high accuracy if needed.' : 'Check that the pin marks the waste site.');
    } catch (error) {
      if (request !== gpsRequest) return;
      gpsButton.hidden = false;
      status.textContent = error.message + ' You can still choose a pin or enter coordinates.';
    } finally {
      if (request === gpsRequest) cancelGpsResult();
    }
  }

  gpsButton.addEventListener('click', () => locate(false));
  preciseButton.addEventListener('click', () => locate(true));
  // END SECTION 03 — One-time GPS, retry, and high accuracy

  // SECTION 04 — Mount Leaflet after the location dialog opens
  async function showMap() {
    if (map) { map.resize(); return; }
    const request = ++mapRequest;
    mapButton.hidden = true;
    mapContainer.hidden = false;
    mapStatus.hidden = false;
    mapStatus.textContent = 'Loading map…';

    try {
      const instance = await mountMap(mapContainer, () => candidate, message => {
        mapStatus.textContent = message;
        mapStatus.hidden = false;
      }, point => {
        if (!isPoint(point)) return;
        cancelGpsResult();
        setPoint({ ...point, source: 'manual' });
        status.textContent = 'Pin selected. Check the location description before confirming.';
      }, () => picker.open && request === mapRequest);
      if (request !== mapRequest || !instance) return;
      map = instance;
      map.resize();
      if (mapStatus.textContent === 'Loading map…') mapStatus.hidden = true;
    } catch (error) {
      if (request !== mapRequest) return;
      mapContainer.hidden = true;
      mapStatus.textContent = error.message + ' You can still enter coordinates under Advanced.';
      mapButton.hidden = false;
    }
  }

  mapButton.addEventListener('click', showMap);
  // END SECTION 04 — Mount Leaflet after the location dialog opens

  // SECTION 05 — Open, cancel, confirm, or clear the location
  function open() {
    if (picker.open) return;
    picker.showModal();
    description.value = confirmedDescription;
    setPoint(confirmedPoint, true);
    status.textContent = initialMessage;
    gpsButton.hidden = true;
    preciseButton.hidden = !confirmedPoint;
    showMap();
    get('[data-location-cancel]').focus();
    // Opening the selector is the user action for a one-time GPS preview.
    // Reopening a confirmed location keeps that pin until the user changes it.
    if (!confirmedPoint) locate(false);
  }

  function close() {
    cancelGpsResult();
    mapRequest++;
    picker.close();
    openButton.focus();
  }

  openButton.addEventListener('click', open);
  get('[data-location-cancel]').addEventListener('click', close);
  picker.addEventListener('cancel', event => { event.preventDefault(); close(); });
  confirmButton.addEventListener('click', () => {
    if (!candidate) {
      status.textContent = 'Wait for GPS, choose a point on the map, or enter valid coordinates.';
      return;
    }
    if (!description.value.trim()) {
      status.textContent = 'Enter a short description of the waste site.';
      description.focus();
      return;
    }
    const changed = candidate.latitude !== confirmedPoint?.latitude ||
      candidate.longitude !== confirmedPoint?.longitude;
    confirmedPoint = { ...candidate };
    confirmedDescription = description.value.trim();
    summary.textContent = confirmedDescription;
    openButton.textContent = 'Change location';
    close();
    // The duplicate checker lives on the report form, outside this popup.
    if (changed) form.dispatchEvent(new Event('ecoscan:report-location-confirmation-changed', { bubbles: true }));
  });

  function reset() {
    cancelGpsResult();
    mapRequest++;
    map?.remove();
    map = undefined;
    mapContainer.hidden = true;
    mapStatus.hidden = true;
    editor.open = false;
    confirmedPoint = null;
    confirmedDescription = '';
    setPoint(null);
    description.value = '';
    summary.textContent = 'No location selected';
    openButton.textContent = initialButtonLabel;
  }

  return {
    readConfirmedPoint: () => confirmedPoint,
    readDescription: () => confirmedDescription,
    hasDraft: () => Boolean(confirmedPoint),
    reset
  };
  // END SECTION 05 — Open, cancel, confirm, or clear the location
};
