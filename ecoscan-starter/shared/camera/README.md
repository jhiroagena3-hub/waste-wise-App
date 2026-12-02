# Shared camera

The report composer opens a still-photo dialog when the user clicks **Take Photo**. The browser requests video access with audio turned off. The app prefers a rear-facing camera, accepts available desktop cameras, and shows **Switch camera** or **Torch** when the browser exposes those controls. Capture, cancellation, and leaving the page release camera tracks. Users can review a still before keeping it.

| File | Where to edit |
| --- | --- |
| `camera.html` | Sections 01–03 contain the safety reminder, preview area, and button labels. Keep the `data-camera-…` attributes. |
| `camera.css` | Section 01 sets the dialog width and preview height. Section 02 controls padding, the preview shape, and the buttons. |
| `camera.js` | Sections 01–05 manage permission, preview, device switching and torch support, reviews, errors, and camera shutdown. |
| `camera-capture.js` | Section 01 sets the 1280 px maximum image edge and JPEG quality. Section 02 draws a still into a fresh canvas, stores its dimensions and timestamp, and creates a unique photo ID. |
| `../../modules/02-community/community-report-photo.js` | Connects an accepted image to the report draft and manages the thumbnail, full preview, retake, and removal. |
| `../../modules/02-community/community.js` | Section 02 controls the publish button, validates the report, and writes evidence alongside the existing report photo. |

Run `node ecoscan-starter/build.js` from the project root after changing source HTML, then refresh. CSS and JavaScript edits are loaded on refresh.

## Test on a computer or phone

1. On a computer, open `ecoscan-starter/index.html` through VS Code Live Server and check the URL starts with `http://localhost:` or `http://127.0.0.1:`. Use the same address and browser profile as before to see the same local reports.
2. On a phone, open the app from a trusted HTTPS deployment or an HTTPS development server with a certificate trusted by the phone. A regular Live Server address such as `http://192.168.x.x:5500` does not meet this requirement. Use a current Chrome, Safari, or Edge version that supports camera access.
3. Open **Create report**, then **Take Photo**. Allow camera access and confirm there is a live view. A phone should prefer its rear camera when supported. If **Switch camera** or **Torch** appears, try it. Capture one photo. The live view should stop, and the phone’s active camera indicator should turn off.
4. Try **Retake photo**, **Cancel** and **Use photo**. Cancel during the preview to check that the camera stops. Once a photo is accepted, check the timestamp and thumbnail, open the full preview, and remove the photo. Publish should be disabled again.
5. Take another photo, add a description, and confirm a waste location. Publish, then refresh. The report and image should still appear. Repeat with camera permission blocked to see the error message and the disabled publish button.

## Evidence saved with a new waste report

- `photo` keeps the JPEG for the existing post viewer. A fresh canvas keeps the photo’s shape and strips original image metadata. The app stores one still per report.
- `photoEvidence[0]` records the photo ID, capture timestamp, `in-app-camera` method, width, height, and a reference to the confirmed `wasteLocation` in the same report.
- `wasteLocation.source` identifies `gps` or `manual`. Confirmed GPS locations store the browser’s accuracy and reading time separately in `wasteLocation.gpsReading`. A photo points to that reading only when the two timestamps are within one minute. The camera does not trigger GPS. Moving the map pin or typing coordinates makes the location manual.
- The evidence is browser-local. A future server can use this structure as input to validation. Browser-generated timestamps and GPS readings can be changed. This feature cannot establish that an image is authentic, unmodified, or taken at the pinned site. A new report starts as **Reported**.
