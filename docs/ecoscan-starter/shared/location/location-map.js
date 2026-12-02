(function () {
  // SECTION 01 — Leaflet and OpenStreetMap settings
  const leafletUrl = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/';
  const leafletStyleHash = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
  const leafletScriptHash = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
  const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const selectedPointZoom = 16;
  const worldZoom = 2; // The world view has no selected pin.
  let leafletLoading;
  // END SECTION 01 — Leaflet and OpenStreetMap settings

  // SECTION 02 — Load Leaflet when a map is opened
  function loadLeaflet() {
    if (!leafletLoading) {
      const style = document.createElement('link');
      style.rel = 'stylesheet';
      style.href = leafletUrl + 'leaflet.css';
      style.integrity = leafletStyleHash;
      style.crossOrigin = 'anonymous';

      const script = document.createElement('script');
      script.src = leafletUrl + 'leaflet.js';
      script.integrity = leafletScriptHash;
      script.crossOrigin = 'anonymous';

      const waitForLoad = element => new Promise((resolve, reject) => {
        element.onload = resolve;
        element.onerror = reject;
        document.head.append(element);
      });

      leafletLoading = Promise.all([waitForLoad(style), waitForLoad(script)]).catch(() => {
        style.remove();
        script.remove();
        leafletLoading = undefined;
        throw new Error('The map library could not load. Check your connection and try again.');
      });
    }
    return leafletLoading;
  }
  // END SECTION 02 — Load Leaflet when a map is opened

  // SECTION 03 — Show map, display pin, and allow editing when requested
  ECOScan.location.mountMap = async function (container, getPoint, onTileMessage, onMove, isCurrent, markerTone = 'draft') {
    // A local file cannot send the web referrer required by OpenStreetMap tiles.
    if (window.location.protocol === 'file:') {
      throw new Error('This page was opened as a file. In VS Code, right-click ecoscan-starter/index.html and choose Open with Live Server to load the map.');
    }

    await loadLeaflet();
    // The picker or dialog may have closed while the library was loading.
    if (!isCurrent() || container.hidden || !container.getClientRects().length) return null;

    const leaflet = window.L;
    // The viewer can close immediately after a drag, so skip momentum there.
    const map = leaflet.map(container, { scrollWheelZoom: false, maxZoom: 19, inertia: Boolean(onMove) });
    map.attributionControl.setPrefix(false);
    const tiles = leaflet.tileLayer(tileUrl, { attribution, maxZoom: 19 });
    tiles.on('tileerror', () => onTileMessage('Some map tiles are unavailable. The coordinates are still shown.'));
    tiles.addTo(map);
    let marker;

    // Leaflet numbers world copies across the date line. Wrap picks back to ±180°.
    function acceptMapPoint(latlng) {
      const point = latlng.wrap();
      onMove({ latitude: point.lat, longitude: point.lng });
    }

    function showPoint(point, center = false) {
      if (!point) {
        marker?.remove();
        marker = undefined;
        return;
      }

      const coords = [point.latitude, point.longitude];
      if (!marker) {
        // The tip of the waste pin is the point Leaflet places on the map.
        const icon = leaflet.divIcon({
          className: 'location-map-pin location-pin--' + markerTone,
          html: '<span class="location-pin-symbol" aria-hidden="true"></span>',
          iconSize: [36, 38],
          iconAnchor: [18, 36]
        });
        marker = leaflet.marker(coords, { icon, draggable: Boolean(onMove), title: 'Waste location' }).addTo(map);
        if (onMove) marker.on('dragend', () => acceptMapPoint(marker.getLatLng()));
      } else {
        marker.setLatLng(coords);
      }
      if (center) map.setView(coords, Math.max(map.getZoom(), selectedPointZoom), { animate: false });
    }

    const point = getPoint();
    map.setView(point ? [point.latitude, point.longitude] : [0, 0], point ? selectedPointZoom : worldZoom);
    showPoint(point);
    if (onMove) map.on('click', event => acceptMapPoint(event.latlng));

    return { showPoint, resize: () => map.invalidateSize(), remove: () => map.remove() };
  };
  // END SECTION 03 — Show map, display pin, and allow editing when requested
})();
