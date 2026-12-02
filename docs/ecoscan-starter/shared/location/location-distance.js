window.ECOScan.location = {};

// SECTION 01 — Validate and display coordinates
ECOScan.location.isPoint = function (point) {
  return Number.isFinite(point?.latitude) && Math.abs(point.latitude) <= 90 &&
    Number.isFinite(point?.longitude) && Math.abs(point.longitude) <= 180;
};

ECOScan.location.formatPoint = function (point) {
  return point.latitude.toFixed(6) + ', ' + point.longitude.toFixed(6);
};
// END SECTION 01 — Validate and display coordinates

// SECTION 02 — Straight-line distance (Haversine)
ECOScan.location.distanceKm = function (start, end) {
  const earthRadiusKm = 6371; // Mean Earth radius. Distances are approximate.
  const toRadians = degrees => degrees * Math.PI / 180;
  const startLatitude = toRadians(start.latitude);
  const endLatitude = toRadians(end.latitude);
  const latitudeDifference = endLatitude - startLatitude;
  const longitudeDifference = toRadians(end.longitude - start.longitude);

  // Haversine measures the shortest path over the surface, without roads.
  const halfChord = Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(startLatitude) * Math.cos(endLatitude) * Math.sin(longitudeDifference / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(Math.min(1, Math.max(0, halfChord))));
};
// END SECTION 02 — Straight-line distance (Haversine)
