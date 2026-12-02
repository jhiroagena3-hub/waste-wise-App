# 02 Community Feed

This module contains the compact composer, report popup, feed, five primary filters, and each report's Support, Comments, and Share buttons.

| File | Where to edit |
| --- | --- |
| `community.html` | Section 02 places the compact composer and report popup. Section 03 places the filters below the composer. Section 05 has the information cards, including **My Reports** and **Create report** at the top of **Community Action**. |
| `community-composer.html` | Section 01 contains the feed avatar and opening prompt. |
| `community-report-dialog.html` | Sections 01–04 contain the popup heading, profile, report fields, location picker, photo, and actions. |
| `community-composer.css` | Sections 01–05 control the 76px compact card, popup size and scrolling, form fields, actions, and phone layout. |
| `community-report-dialog.js` | Sections 01–03 manage opening, focus, closing, and draft discard confirmation. |
| `community-feed-filters.html` | Section 01 has the approved primary labels and order. Sections 02 and 03 contain the Nearby distance and Reports status options. |
| `community-feed-filters.css` | Sections 01–03 control the green active state, option styling, and phone spacing. |
| `community-feed-filters.js` | Sections 01–04 set the default, switch options, match post types, show empty states, and return to All posts after publishing. |
| `community-post-types.js` | Section 01 lists the ten approved post types. Section 02 reads older posts as waste reports. |
| `community-demo-posts.js` | Section 01 has the ten fictional location-and-photo reports. Section 02 sets their shared demo labels and feed fields. |
| `community.css` | Sections 01–05 style the feed layout, composer photo preview, right-side cards, and scrolling on desktop and smaller screens. |
| [`post-card/`](post-card/README.md) | The shared card has seven matching numbered sections in HTML, CSS, and JavaScript. The waste report file supplies category, location, GPS, and report share text. |
| `community.js` | Section 01 has report settings. Sections 02–04 keep the draft, validate and save the report, apply the filters, and connect the shared card. Section 05 reads existing reports and adds missing demo cards. |
| `community-nearby.js` | Sections 01–03 hold the search reference for this visit, check distance, and connect the nearby location button. |

The reusable [location files](../../shared/location/README.md) hold the picker, viewer, map, GPS, and distance code. The ten **ECOScan Demo** reports appear alongside the existing feed. Each has an illustrative map pin and a local photo. A saved record with the same ID takes priority, so refreshes keep reactions and comments without duplicating demo cards. The report key is still `ecoscan-starter-posts`.

## Edit the feed filters

- Edit the visible labels in `community-feed-filters.html`, Section 01. Keep the five approved filters and their `data-feed-filter` values in place. Get approval for changes to the approved list. Rebuild after editing HTML.
- Adjust button spacing, color, or phone sizing in `community-feed-filters.css`. Change matching rules and empty messages in `community-feed-filters.js`. Save and refresh after CSS or JavaScript edits.
- `postType` identifies a content type, such as `waste-report`, `cleanup`, or `campaign`. The existing `type` field still stores a waste category such as Food waste. Existing records with no `postType` are read as waste reports. New reports save `postType: 'waste-report'`.
- All posts can show any approved type that is available in the feed. Waste reports are the only type the current app creates. Cleanups and Campaigns have empty states until their feed posts are available. The separate Cleanups and Funding modules still have their own demos.
- Nearby and Reports retain their own selections when switching filters. Nearby asks for location after **Use my location for nearby reports** is clicked. While a distance filter is active, results require saved coordinates. Successful publication resets the view to All posts so the new report is visible.

The [shared post card guide](post-card/README.md) explains how to edit the author, type, content, details, counts, interactions, and comments independently.

## Personal experience

The [Phase 04 guide](../../PERSONAL-EXPERIENCE.md) covers the Save button, Saved Posts page, demo polls, profile, notifications, and header shortcuts.

## Report management

Use the [report management guide](REPORT-MANAGEMENT.md) to edit and test Progress, Follow Report, My Reports, or duplicate warnings. The four components have separate folders under the Community module.

## Test with VS Code Live Server

1. Run `node ecoscan-starter/build.js` from the project root after changing any HTML. Open the project folder in VS Code. If needed, install [Live Server by Ritwick Dey](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).
2. Right-click `ecoscan-starter/index.html` and choose **Open with Live Server**. The address should start with `http://127.0.0.1:` or `http://localhost:`. Use the same browser profile, hostname, and port between tests to see the same saved reports.
3. Use a public test spot or made-up test coordinates. If you want repeatable GPS approval tests without using your physical position, open **Developer Tools → More tools → Sensors** in Chromium-based browsers such as Edge. Set **Location** to a custom position, then allow the browser permission when the app asks.

| Check | What to do and expect |
| --- | --- |
| Primary filters | Check the order **All posts**, **Nearby**, **Reports**, **Cleanups**, **Campaigns**. All posts starts active. Each selection should turn green. Reports shows its status menu. Nearby shows its distance menu. Cleanups and Campaigns show their own empty states in the current demo. Try a narrow viewport and use Tab to reach the last filter. |
| Compact composer and draft | Click the avatar row’s prompt or **Create report**. Focus should move to the description. Enter details, select a waste type, take and accept a camera photo, and close with **Close** or **Escape**. Focus should return to the button you used. Reopen and check that the fields and photo are still there. Try **Discard draft**, cancel once, then confirm. The popup should close with a blank form on reopen. Drafts are kept while the page is open. |
| Permission and accuracy | Open the report popup. Tap **Use my location** and allow the one-time GPS request if asked. Check the preview pin and estimated accuracy before confirming. The coordinates are under **Advanced**. If the reading is imprecise, the status asks you to verify or adjust it. |
| Denial or unavailable GPS | Use the site's permission menu to block Location, then try again. Open **Use my location** to start the one-time request. The status explains denied access. You can retry or pick independently on the map. You can also choose **Location unavailable** in DevTools Sensors to test the unavailable case. |
| Manual pin and confirmation | Open **Use my location**. Tap the map or type valid coordinates under **Advanced**. Enter a place description, then confirm. The report should display a short location summary. Reopen and cancel a change to verify that the original confirmation is kept. |
| Submit and view | Enter a description, take and accept a live camera photo, and confirm the waste location. Publish and check that the popup closes, the report appears first, and reopening starts a blank draft. Click **View Location** on the new card. Check the place label, category, and status above the map, and the coordinates below it. The map should open centered on the waste pin with visible OpenStreetMap credit. Refresh and check that the report and its location are still available. |
| Map actions | Click **Copy Coordinates** and paste into a text editor. **Get Directions** should set the report as the destination. **Open in Google Maps** should find the same point. Enter and exit **Fullscreen map**, then close and reopen the viewer to check that it centers on the pin again. |
| Nearby reports | In Sensors, set a reference such as latitude `14.6000`, longitude `120.9800`. Publish test reports at that longitude and latitudes `14.6050`, `14.6200`, `14.6350`, `14.6650`, and `14.7350`. Open **Nearby**, select **Within 1 km** and click **Use my location for nearby reports**. The first report should match. Changing to 3, 5, 10, and 20 km should add one test report each. **Any distance** should show older reports with text-only locations again. |
| Phone layout | In responsive preview, set the width to about 390 px. Open the popup and scroll its form. The header and Close button should stay visible. Open the picker map, close the popup, then reopen it. The map should still fit and show the selected pin. |

## Deployment and storage

Deploy on **HTTPS** with a valid certificate. Browsers allow one-time geolocation in a secure context. HTTP works on localhost or `127.0.0.1` for same-device testing. An ordinary HTTP address on your local network, such as your computer's Wi-Fi IP opened from a phone, does not get the localhost exception. [W3C Geolocation](https://www.w3.org/TR/geolocation/) · [W3C Secure Contexts](https://www.w3.org/TR/secure-contexts/)

The current demo stores reports per browser profile and address. The pin confirmed for a report appears wherever that report is viewable. Only explicitly confirmed GPS coordinates and their reading details are saved with a report. Nearby search readings stay private to the visit. Double-click preview still supports manual coordinates. Open through Live Server or HTTPS for OpenStreetMap tiles.

## Phase 02 Community Content

The [content guide](community-content/README.md) explains how to edit the eight demo types and their stable links.

## Reporting popups and location troubleshooting

In VS Code, open the project folder, then right-click `ecoscan-starter/index.html` and select **Open with Live Server**. Look for an address such as `http://127.0.0.1:5500/ecoscan-starter/index.html` or `http://localhost:5500/ecoscan-starter/index.html`. If the command is missing, check that the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) is enabled. Use the same hostname and port as before to access the same browser storage.

**Use my location** opens the Leaflet map and starts a one-time GPS preview if no location is confirmed yet. **Confirm location** attaches the chosen pin to the draft. If the browser blocks location, allow it from the site settings and retry. The first request uses low accuracy, a 30-second timeout, and may use a reading up to one minute old. **High accuracy** explicitly asks for a fresh reading. A location can still be selected by pin or typed under **Advanced**. Opening the HTML file from disk triggers the app's map guard because the tile requests lack a website referrer. Live Server or HTTPS enables the map when the Leaflet CDN and OpenStreetMap tiles are reachable.

New reports require an accepted photo from **Take Photo**. The publish button enables once the description, category, photo, and confirmed location are ready. The 80 px thumbnail shows the capture time. Click it to see the full image, use **Retake Photo** to replace it, or **Remove Photo** to clear it and disable publishing. Previously published reports and uploaded photos remain accessible. See the [shared camera guide](../../shared/camera/README.md) for editing, storage, and real phone testing.

## Feed scrolling and column sizes

At widths over 1100 px and heights of at least 720 px, only the center Community Feed scrolls. The header, left menu, and right information cards stay visible. The heading, composer, filters, and posts all scroll together. At smaller sizes, the whole page scrolls and the information cards follow the posts. Other pages use regular page scrolling.

| Setting | Where to change it |
| --- | --- |
| Header height | `shared/global.css`, Section 01, `--header-height`. The feed uses the space left below the header automatically. |
| Left menu width and workspace width | `modules/01-dashboard/dashboard.css`, Section 01, `--sidebar-width` and `--workspace-max-width`. |
| Right sidebar width and gap beside it | `community.css`, Section 01, `--feed-info-width` and `--feed-gap`. |
| When feed-only scrolling starts | `community.css`, Sections 04 and 05. Change both cutoffs together. Keep enough height for the right cards and left menu, and enough width for the center column. |

1. Open the app and set your browser preview to 1440 × 900 px. Scroll over the posts to the last card. The header and sidebars should remain visible, and you should be able to reach the bottom of the card. You can also focus the feed with Tab and scroll with Page Down.
2. Select **Community feed** in the left menu. The center column should return to the heading. Select **Nearby** to see the distance choices below the composer.
3. Try 900 × 800 and 390 × 640 px. The document should scroll normally, with the right-side information cards below the posts and no horizontal page scrollbar.

