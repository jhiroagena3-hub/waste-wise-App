(function () {
  // SECTION 01 — One-time reading settings
  const timeoutMs = 30000; // Allow up to 30 seconds for a location fix.
  ECOScan.location.preferredAccuracyMeters = 100; // Warn when the estimated error is larger.
  // END SECTION 01 — One-time reading settings

  // SECTION 02 — Browser geolocation
  ECOScan.location.requestPosition = async function ({ highAccuracy = false } = {}) {
    if (!window.isSecureContext) throw new Error('Location access requires HTTPS or localhost.');
    if (!navigator.geolocation) throw new Error('This browser does not offer location access.');

    // Some browsers do not support querying geolocation permission. The location API is the fallback.
    let permission;
    try { permission = await navigator.permissions?.query({ name: 'geolocation' }); } catch (error) { }
    if (permission?.state === 'denied') throw new Error(locationErrorMessage(1));

    return new Promise((resolve, reject) => {

      // Only call this function from a location button. It takes one reading.
      navigator.geolocation.getCurrentPosition(position => {
        const reading = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracyMeters: position.coords.accuracy,
          capturedAt: position.timestamp
        };
        if (!ECOScan.location.isPoint(reading) ||
            !Number.isFinite(reading.accuracyMeters) || reading.accuracyMeters < 0 ||
            !Number.isFinite(reading.capturedAt)) {
          reject(new Error('Your device did not provide a usable location reading.'));
          return;
        }
        resolve(reading);
      }, error => {
        reject(new Error(locationErrorMessage(error.code)));
      }, { enableHighAccuracy: highAccuracy, maximumAge: highAccuracy ? 0 : 60000, timeout: timeoutMs });
    });
  };
  // END SECTION 02 — Browser geolocation

  // SECTION 03 — Understandable errors
  function locationErrorMessage(code) {
    if (code === 1) return 'Location permission was denied or blocked. Allow Location in this site’s browser settings, then retry.';
    if (code === 2) return 'Your device could not determine your location.';
    if (code === 3) return 'The location request timed out.';
    return 'Your device could not provide a location reading.';
  }
  // END SECTION 03 — Understandable errors
})();
