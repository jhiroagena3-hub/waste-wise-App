# Phase 03 report management

Open the Community Feed through VS Code Live Server. If you edit HTML, rebuild from the project root with `node ecoscan-starter/build.js`, then refresh. For CSS and JavaScript changes, save and refresh.

## 01 — Report progress tracking

| File and sections | What to edit |
| --- | --- |
| `report-tracking/report-tracking.html`, 01 | The Progress label and empty-history message. |
| `report-tracking/report-tracking.css`, 01–02 | The compact toggle, lifecycle stages, and recorded history. |
| `report-tracking/report-tracking.js`, 01–03 | Stage names, the permission and sequence rule for a future backend, and how stored dates, messages, and evidence are displayed. |

Open **Progress** on a waste report. A newly submitted report starts as **Reported** with a real creation time. Older reports keep their existing status, including **Under review**, and show missing history as missing. The stage names show the expected lifecycle. Recorded events appear in a separate chronological list.

History entries use `status` and an ISO date in `occurredAt`. An entry can also have a `message` and an `evidence` object with a `description`, `beforePhoto`, or `afterPhoto`. The tracker displays supplied messages and evidence descriptions. Photo references are available for a future Before & After feature. Official status changes will require permissions checked by the future backend. The current resident interface displays history.

## 02 — Follow Report

| File and sections | What to edit |
| --- | --- |
| `follow-reports/follow-reports.js`, 01–03 | The browser-local follow list, follow/unfollow behavior, and button labels. |
| `follow-reports/follow-reports.css`, 01 | Button size and the Following style. |

Click **Follow report**, refresh, then click **Following** to unfollow. The app stores unique report IDs in `ecoscan-starter-followed-reports`. That key is separate from the feed and any future Saved posts list. The app emits the local `ecoscan:report-follow-changed` event for future integration. Following currently saves a local preference.

## 03 — My Reports

| File and sections | What to edit |
| --- | --- |
| `my-reports/my-reports.html`, 01–03 | Dialog heading, totals, and labels for the four filters. |
| `my-reports/my-reports.css`, 01–02 | The feed button, totals, and report rows. |
| `my-reports/my-reports.js`, 01–04 | Local profile ownership, status grouping, report fields, and filtering. |

Click **My Reports** next to **Create report**. Submit a test report and check it appears in **All reports** and **Pending**. **Pending** covers Reported and legacy Under review. **Ongoing** covers Verified, Scheduled, and In progress. **Resolved** covers Resolved. Totals represent the full local list as you switch filters. The report row shows its ID, description, date, category, and status. Use **Progress**, **Open original report**, or **View Location** for a report with coordinates.

The app assigns a local ID through `ecoscan-starter-local-report-profile` when submitting a new report. The saved `ownerProfileId` must match that browser profile. Older reports without that field stay in the Community Feed. This is browser-local ownership. Using another browser profile or site address gives a separate list.

## 04 — Possible duplicate warnings

| File and sections | What to edit |
| --- | --- |
| `duplicate-detection/duplicate-config.js`, 01 | Distance in metres, age in days, matching category, and unresolved-only settings. |
| `duplicate-detection/duplicate-detection.js`, 01–04 | Time lookup, Haversine matching, warning actions, and the final publishing check. |
| `duplicate-detection/duplicate-warning.html`, 01–02 | Warning wording and the Continue action. |
| `duplicate-detection/duplicate-warning.css`, 01 | Compact warning size and spacing on desktop and phones. |

Submit a local test report with a confirmed pin, then start a second report at the same point in the same category. The warning appears after confirmation. It lists the similar report and its location, distance, category, and status. **View existing report** opens the original card and leaves your draft available when you reopen the composer. **Support report** and **Follow report** use the usual local interactions.

Select **Continue with a separate report**, then **Publish report**. Changing the category or the confirmed pin rechecks the matches. The final Publish action checks again. With the defaults, the warning requires a matching category, an unresolved report no more than seven days old, and a point within 50 metres. Known sample reports and records without a reliable creation time are skipped. Older real reports with the original timestamp-based ID can still be checked. Each separately published report keeps its own ID.
