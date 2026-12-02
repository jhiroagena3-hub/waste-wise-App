# Shared location component

The Community Feed uses this component to choose, confirm, and view the site of a waste report. The nearby filter uses the same GPS and distance helpers. Tapping **Use my location** starts a one-time GPS preview for a report without a confirmed pin. **Confirm location** attaches the chosen point to the draft. Reopening an already confirmed location keeps that pin.

| File | Where to edit |
| --- | --- |
| [location-picker.html](location-picker.html) | Sections 01–03 hold the location dialog header, GPS and map tools, Advanced coordinates, and confirmation. |
| [location-viewer.html](location-viewer.html) | Sections 01–03 have the report details, map area, fullscreen control, and actions below the map. |
| [location.css](location.css) | Section 01 sets spacing and desktop map height. Sections 02–05 set the status colors, waste pin, dialog size, phone layout, and fullscreen map. |
| [location-gps.js](location-gps.js) | Section 01 sets the 30-second timeout and the 100-metre threshold for a low-accuracy warning. Sections 02–03 check the page and browser permission. The first request uses low accuracy and accepts a reading up to one minute old. High accuracy requests a fresh reading. |
| [location-map.js](location-map.js) | Section 01 pins the Leaflet version and sets the tile provider, attribution, and zoom. Sections 02–03 load Leaflet and control the map and waste pin. |
| [location-viewer.js](location-viewer.js) | Sections 01–04 match status colors, show report details and controls, and center and resize the viewer. |
| [location-picker.js](location-picker.js) | Sections 01–05 manage the draft, manual entry, GPS feedback, map, and confirmation. |
| [location-distance.js](location-distance.js) | Section 01 checks and formats coordinates. Section 02 calculates straight-line distance in kilometres using the Haversine formula. |

The selector names that start with `data-location-` connect the HTML to JavaScript. If you edit labels or instructions, leave those attributes in place. Rebuild after HTML edits. Save and refresh for CSS or JavaScript edits. The [Community Feed guide](../../modules/02-community/README.md) has Live Server setup and testing steps.

## Report map controls

**Fullscreen map** fills the browser viewport with the map. Press **Exit fullscreen** or **Escape** to return to the regular dialog. The red, blue, orange, purple, and green pins match Reported, Verified, Scheduled, In progress, and Resolved. An older label such as Under review uses a gray pin.

**Copy Coordinates** copies the displayed latitude and longitude. If the browser blocks clipboard access, a manual copy prompt opens. **Get Directions** opens Google Maps with the saved coordinates as the destination. **Open in Google Maps** shows the same coordinates as a map search. Both use public links. [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)

## What the app keeps

- The browser returns latitude, longitude, estimated accuracy in metres, and capture time. The composer shows the estimate and time so people can judge the reading.
- A saved report adds only the confirmed waste latitude and longitude to `wasteLocation`. Accuracy, capture time, and the separate nearby search reference stay out of the saved report. There is no background tracking.
- Older reports keep their text location. They appear normally with **Any distance** and have no **View Location** button. A nearby search with an active radius includes only reports that have coordinates.
- The map loads Leaflet from a CDN and requests OpenStreetMap tiles for the visible area when opened. Keep the visible credit link, the web referrer, and normal browser caching. Manual coordinates work without the map. [Leaflet setup](https://leafletjs.com/install.html) · [OpenStreetMap tile policy](https://operations.osmfoundation.org/policies/tiles/)

## Section index

- `location-picker.html` · 01 Location dialog header · 02 GPS, map, and manual location entry · 03 Confirm location
- `location-viewer.html` · 01 Report details and viewer controls · 02 Map and map feedback · 03 Coordinates and navigation links
- `location.css` · 01 Shared location settings and fields · 02 Map and waste pin colors · 03 Report details, map size, and navigation actions · 04 Phone layout · 05 Fullscreen map
- `location-gps.js` · 01 One-time reading settings · 02 Browser geolocation · 03 Understandable errors
- `location-map.js` · 01 Leaflet and OpenStreetMap settings · 02 Load Leaflet when a map is opened · 03 Show map, display pin, and allow editing when requested
- `location-viewer.js` · 01 Viewer fields and report status colors · 02 Report details and Google Maps links · 03 Fullscreen map and size changes · 04 Open, center, and clean up the map
- `location-picker.js` · 01 Location fields and draft state · 02 Candidate pin and coordinate fields · 03 One-time GPS, retry, and high accuracy · 04 Mount Leaflet after the location dialog opens · 05 Open, cancel, confirm, or clear the location
- `location-distance.js` · 01 Validate and display coordinates · 02 Straight-line distance (Haversine)
