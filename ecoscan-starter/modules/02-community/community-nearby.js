ECOScan.connectNearbyFilter = function (filter, onChange) {
  // SECTION 01 — Controls and private search reference
  const { isPoint, distanceKm, requestPosition, preferredAccuracyMeters } = ECOScan.location;
  const radius = filter.querySelector('select');
  const locateButton = filter.querySelector('button');
  const status = filter.querySelector('[role="status"]');

  // Keep the search reference in memory only. It never becomes part of a report.
  let origin = null;
  let impreciseReading = false;
  let requestVersion = 0;
  // END SECTION 01 — Controls and private search reference

  // SECTION 02 — Distance matching and control state
  function isActive() {
    return Boolean(radius.value && origin);
  }

  function matches(point) {
    return !isActive() || (isPoint(point) && distanceKm(origin, point) <= Number(radius.value));
  }

  function updateStatus(message) {
    const prompt = radius.value ? 'Use your current location to apply the nearby filter.' : '';
    const warning = impreciseReading ? ' The reading is imprecise, so results near the limit may vary.' : '';
    const activeMessage = 'Showing reports within ' + radius.value + ' km of your reading.' + warning;
    status.textContent = message ?? (isActive() ? activeMessage : prompt);
    locateButton.hidden = !radius.value;
    onChange();
  }

  function clearReference() {
    requestVersion++;
    origin = null;
    impreciseReading = false;
    locateButton.disabled = false;
  }

  radius.addEventListener('change', () => {
    if (!radius.value) clearReference();
    updateStatus();
  });
  // END SECTION 02 — Distance matching and control state

  // SECTION 03 — Request location only on button activation
  locateButton.addEventListener('click', async () => {
    const request = ++requestVersion;
    locateButton.disabled = true;
    origin = null;
    updateStatus('Requesting your location for this search…');
    try {
      const reading = await requestPosition();
      if (request !== requestVersion) return;
      origin = { latitude: reading.latitude, longitude: reading.longitude };
      impreciseReading = reading.accuracyMeters > preferredAccuracyMeters;
      updateStatus();
    } catch (error) {
      if (request !== requestVersion) return;
      updateStatus(error.message + ' The nearby filter is off.');
    } finally {
      if (request === requestVersion) locateButton.disabled = false;
    }
  });

  function reset() {
    radius.value = '';
    clearReference();
    updateStatus('');
  }

  return { matches, isActive, reset };
  // END SECTION 03 — Request location only on button activation
};
