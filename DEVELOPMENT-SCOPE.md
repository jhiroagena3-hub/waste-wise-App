# ECOScan by Wastewise — Approved Community Feed Development Scope

**Scope status** Approved. The baseline covers five primary filters, ten content types, and nine functionality items. Implement features individually when instructed.

**Implementation review** December 2, 2026. This review checks the workspace source and uses earlier localhost browser checks where available. The current Community Feed is a browser-local waste-reporting prototype. Reports and interactions are stored in the current browser profile. Account management, a central database, and shared multi-user interactions belong to a later phase.

## 01 — Primary Community Feed filters

Keep these five filters in this order. Additional content types should appear under the appropriate filters. Get approval before adding any primary filter.

| Order | Approved filter | Status | Current evidence |
| --- | --- | --- | --- |
| 1 | All posts | Tested | Opens by default. Lists existing reports and any available supported type. All ten types were checked using temporary browser test data. |
| 2 | Nearby | Tested | Shows the distance control here. All five radii and explicit GPS activation were checked using browser location emulation. |
| 3 | Reports | Tested | Shows only waste reports, including older saved posts without a type. The existing status options were checked. |
| 4 | Cleanups | Tested | Matches cleanup posts and displays an empty state when none are available. Both states were checked with temporary browser test data. |
| 5 | Campaigns | Tested | Matches campaign posts and displays an empty state when none are available. Both states were checked with temporary browser test data. |

Phase 01 Deliverable 01 adds the `postType` field for new reports and recognizes all ten approved type values. Older reports are classified when read. No migration is needed. Residents currently publish waste reports through the composer. Phase 04 also displays a clearly labeled demo poll. See the Phase 02 deliverable rows and CHANGELOG.md for current template progress.

## 02 — Approved content types

Statuses refer to the content type in the **Community Feed**. The publisher column records the proposed starting permissions for the account-management phase.

| ID | Content type | Proposed publisher | Status | Current evidence |
| --- | --- | --- | --- | --- |
| CT-01 | Waste reports | Community members | Tested | The Guest composer publishes reports with an accepted in-app camera still and confirmed location. Waste reports use the shared card with their own category, location, map action, and share text. Legacy data, photos, local persistence, and existing report interactions have been checked in a browser. |
| CT-02 | Community cleanups | Authorized organizers | Tested | Dedicated Phase 02 browser demo. Shared the existing registration, local capacity, schedule, map and notification flow. |
| CT-03 | Campaigns | Wastewise or authorized partners | Tested | Dedicated Phase 02 browser demo. Sample progress is illustrative and funding still uses the demo pledge form. |
| CT-04 | Before & After posts | Authorized organizations | Tested | Dedicated Phase 02 browser demo. Existing report IDs are linked. No official report status changes. |
| CT-05 | Machine deployment posts | Wastewise | Tested | Dedicated Phase 02 browser demo. Installation point and equipment concepts are illustrative. No live telemetry. |
| CT-06 | Waste recovery stories | Wastewise or authorized partners | Tested | Dedicated Phase 02 browser demo. Only supplied measurements appear. Seed values are explicitly illustrative. |
| CT-07 | Environmental awareness posts | Authorized publishers | Tested | Dedicated Phase 02 browser demo. Read-only educational demo. Optional references accept HTTP(S). |
| CT-08 | Collection announcements | Authorized organizations | Tested | Dedicated Phase 02 browser demo. Schedule notices use the existing notification API when supplied a real change event. No publisher workflow. |
| CT-09 | Community recognition | Authorized organizations | Tested | Dedicated Phase 02 browser demo. Profile links require matching IDs. No verified achievements are present in the demo. |
| CT-10 | Community polls | Authorized publishers | Tested | The demo poll uses the shared card, scheduled voting, one local vote per profile, and labeled sample counts. Official publishing is pending. |

## 03 — Approved functionality

| ID | Feature | Status | Current evidence |
| --- | --- | --- | --- |
| FN-01 | Report progress tracking | Tested | New reports record a timestamped Reported event. The compact tracker reads chronological history and preserves legacy statuses. Official updates require future backend permissions. |
| FN-02 | Follow report | Tested | Follow and unfollow use a separate browser-local list of unique report IDs. A local event is available to future notification code. |
| FN-03 | Saved posts | Tested | Bookmarks store original IDs by profile. The dedicated page filters and opens saved posts and handles unavailable records. |
| FN-04 | My reports | Tested | The dedicated view filters reports owned by the current browser profile, with totals, original card links, progress, and map actions. Unowned legacy reports remain in the feed. |
| FN-05 | Verified organization accounts | Not started | The map can display a **Verified** report status. Organization accounts, sign-in, and verification are pending. |
| FN-06 | Duplicate report detection | Tested | The report composer warns about nearby unresolved matches in the same category, using the configurable 50 m and 7 day limits. Users can review, support, follow, or publish a separate report. |
| FN-07 | Community polls | Tested | The demo supports scheduled single-choice voting, results, and a persisted selection. Official publishing and shared vote totals are pending. |
| FN-08 | Volunteer profiles | Tested | The local profile supports photo, name, and biography edits. Report ownership and cleanup registrations drive its statistics. Verified attendance and hours await a trusted source. |
| FN-09 | Notifications | Tested | The header bell shows actual local report, comment, and cleanup events with persistent read states, links, and eight available categories. External delivery is pending. |

## 04 — Existing requirements to preserve

| Requirement | Status | Current evidence |
| --- | --- | --- |
| Community Feed as the main homepage | Tested | The app opens the feed by default. Startup and navigation were checked previously. |
| Compact single-row reporting composer | Tested | The avatar and prompt open the composer. The 76 px row was measured in the browser. |
| Popup waste reporting form | Tested | The compact form has a fixed publish area, a separate location dialog, and an 80 px thumbnail with full preview and removal. New reports require a description, category, accepted in-app camera still, and confirmed location. The gallery upload was removed. Legacy posts and photos remain readable. Drafts survive switching dialogs. Save failure leaves the draft open. |
| Mandatory live camera evidence | Tested with simulated hardware | Edge on localhost exercised the camera flow, permissions, track shutdown, publishing, persistence, and legacy reports. Browser/OS camera behavior, rear-camera selection, and torch still need real device testing. See the [camera guide](ecoscan-starter/shared/camera/README.md) for evidence fields and HTTPS testing. |
| Browser-based geolocation | Tested | Tapping **Use my location** starts a one-time GPS preview if no pin is confirmed. **Confirm location** attaches the selected point to the draft. The first request uses low accuracy and a 30-second timeout, with retry and optional high accuracy. Approval, denial, and simulated timeout were tested. |
| OpenStreetMap and Leaflet integration | Tested | The separate picker loaded live Leaflet/OpenStreetMap tiles with attribution on localhost. Direct-file launch shows Live Server instructions. |
| Manual map pin selection | Tested | The map supports placing and dragging the pin. The picker also supports manual coordinates. |
| Waste location confirmation | Tested | Publishing requires a confirmed point. Changing the selection requires confirmation again. |
| Nearby distance filtering | Tested | The existing control uses straight-line distance and supports 1, 3, 5, 10, and 20 km. |
| Existing reports, comments, reactions, and sharing | Tested | Prior checks covered legacy reports, comments, Support reactions, the Share action, and browser storage. |
| Beginner-friendly modular source code | Implemented | The feed, composer, dialog, nearby control, and shared location helpers have separate editable files and numbered sections. |

A consolidated Community Map View is outside the approved scope. Retain the existing individual report maps and GPS functionality.

## 05 — Proposed development phases

| Phase | Focus | Planned work |
| --- | --- | --- |
| 01 | Interface foundation | Deliverable 01 is Tested, including the five filters and their responsive layout. Deliverable 02 is Tested. The shared card is connected to waste reports and provides common fields for approved types. Phase 04 connects the poll template. Phase 02 connects the remaining eight dedicated templates. Secure publishing remains Phase 05. |
| 02 | Community content | 8/8 additional dedicated content types tested in the local prototype. See CHANGELOG.md for the resume point. |
| 03 | Report management | P3-01 through P3-04 are Tested in the browser-local prototype. Official status updates, authenticated ownership, and shared notifications require a future backend. |
| 04 | Personal experience | P4-01 through P4-05 are Tested in the browser-local prototype. The header profile menu links to personal pages and existing report tools. |
| 05 | Accounts and backend | User authentication, verified organization accounts, publisher permissions, a central database, and persistent multi-user interactions. |

Deliverable 02 organizes the [shared post card](ecoscan-starter/modules/02-community/post-card/README.md) into seven numbered sections. Browser checks covered photos and text-only reports, safe text rendering, the Leaflet and OpenStreetMap viewer, counts from stored data, reactions, comments, sharing, reload, and responsive layouts. The three-dot menu remains reserved. Phase 04 fills the Save slot with a local bookmark. A share count appears when the stored record contains a count. The current local app does not record new share counts.

The [Phase 03 report management guide](ecoscan-starter/modules/02-community/REPORT-MANAGEMENT.md) records editable sections, local storage behavior, and preview steps.

The [Phase 04 personal experience guide](ecoscan-starter/PERSONAL-EXPERIENCE.md) records editable sections, preview steps, and the browser-local storage boundaries. Phase 02 feed templates now reuse the shared card. Publisher authentication remains Phase 05.

### Proposed Community module folders

Use this proposal when the relevant implementation work is requested. The current workspace uses a flatter Community module layout with the shared card in `02-community/post-card/`.

```text
02-community/
├── 01-layout/
├── 02-post-composer/
├── 03-feed-filters/
├── 04-post-types/
│   ├── waste-report/
│   ├── cleanup/
│   ├── campaign/
│   ├── before-after/
│   ├── machine-deployment/
│   ├── waste-recovery/
│   ├── environmental-awareness/
│   ├── collection-announcement/
│   ├── community-recognition/
│   └── poll/
├── 05-post-interactions/
├── 06-comments/
├── 07-report-tracking/
├── 08-follow-reports/
├── 09-saved-posts/
├── 10-my-reports/
├── 11-duplicate-detection/
├── 12-sample-data/
└── README.md
```

Keep notifications, organization verification, and volunteer profiles in shared or application-level modules so other ECOScan features can use them.

## 06 — Development rules

- Organize each content type into independently editable components. Reuse shared post card components where practical.
- Use numbered sections, descriptive filenames, and plain-language comments.
- Preserve existing functionality, reports, and storage keys.
- Implement features individually when instructed. Follow the approval rules in [AGENTS.md](AGENTS.md) for major structural changes.
- Clearly label frontend demonstrations and describe what is backed by a real account or shared database. Never present a simulated verified organization account as a real one.
- Flag potential duplicate reports for review. Never automatically merge or delete them.
- Get approval before introducing paid services.

## 07 — How to read implementation status

| Status | Meaning |
| --- | --- |
| Not started | The approved feature has no dedicated implementation in its intended area. A related demo, label, or control may already exist. |
| In development | Dedicated implementation exists and the intended workflow is still being built. |
| Frontend prototype | A demonstration of the intended workflow is available in the browser. Production or shared behavior is pending. |
| Implemented | The intended behavior is present at the stated scope and has been verified by source inspection. |
| Tested | The intended behavior at the stated scope has also been exercised in a browser. For local prototype features, this records local testing. |

Current references include the [Community source](ecoscan-starter/modules/02-community/community.js), [Community testing guide](ecoscan-starter/modules/02-community/README.md), [location guide](ecoscan-starter/shared/location/README.md), [Cleanup demo](ecoscan-starter/modules/07-cleanups/README.md), and [Funding demo](ecoscan-starter/modules/06-funding/README.md).

## 08 — Separate Wastewise Admin finance foundation

The [Wastewise Admin finance workspace](wastewise-admin/README.md) is a separate local interface preview. Fifteen operational modules now support a fictional September–November 2026 finance dataset. The Admin preview loads the fictional ledger on first launch. **Demo Workspace** opens the controls and integrity results. Clear the finance demo to return to empty states. Preliminary costing, feasibility, projections and spreadsheets remain separate. The public ECOScan sidebar links directly to the finance preview. The two applications have separate data, and the finance preview uses demonstration material.

See the [admin scope](ADMIN-DEVELOPMENT-SCOPE.md) for planned operational connections and role permissions and the [financial scope](FINANCIAL-DEVELOPMENT-SCOPE.md) for the proposed accounting architecture and verification status. The next task is approval of accounting rules, database design, and server-side permissions.

See the [Demo Data Guide](DEMO-DATA-GUIDE.md) for editing and verifying the isolated finance dataset.

The [Admin UI Guide](ADMIN-UI-GUIDE.md) covers the V2 finance dashboard, shared tables, and optional menu access. Public ECOScan source is outside that redesign.
