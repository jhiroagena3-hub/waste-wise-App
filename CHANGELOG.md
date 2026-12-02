# ECOScan development changelog

## December 2, 2026 — Asia/Manila

### P2-01 — Cleanup

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/cleanup.js`.
- Modified: source HTML template, generated entry point, scope and changelog. Also added the shared content renderer and stylesheet, and connected cleanup, profile ownership, geographic filters, and the shared map viewer.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Shared the existing registration, local capacity, schedule, map and notification flow.
- Last completed: P2-01.
- Next: P2-02 Campaign

### P2-02 — Campaign

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/campaign.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Sample progress is illustrative and funding still uses the demo pledge form.
- Last completed: P2-02.
- Next: P2-03 Before & After

### P2-03 — Before & After

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/before-after.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Existing report IDs are linked. No official report status changes.
- Last completed: P2-03.
- Next: P2-04 Machine Deployment

### P2-04 — Machine Deployment

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/machine-deployment.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Installation point and equipment concepts are illustrative. No live telemetry.
- Last completed: P2-04.
- Next: P2-05 Waste Recovery

### P2-05 — Waste Recovery

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/waste-recovery.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Only supplied measurements appear. Seed values are explicitly illustrative.
- Last completed: P2-05.
- Next: P2-06 Environmental Awareness

### P2-06 — Environmental Awareness

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/environmental-awareness.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Read-only educational demo. Optional references accept HTTP(S).
- Last completed: P2-06.
- Next: P2-07 Collection Announcement

### P2-07 — Collection Announcement

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/collection-announcement.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Schedule notices use the existing notification API when supplied a real change event. No publisher workflow.
- Last completed: P2-07.
- Next: P2-08 Community Recognition

### P2-08 — Community Recognition

- Status: Tested in the browser-local prototype.
- Created: `ecoscan-starter/modules/02-community/community-content/community-recognition.js`.
- Modified: source HTML template, generated entry point, scope and changelog.
- Tests: Build, syntax, independent localhost desktop and 390 px browser checks.
- Boundary: Profile links require matching IDs. No verified achievements are present in the demo.
- Last completed: P2-08.
- Next: Run end-to-end Phase 02 regression checks and review readiness for Phase 05.

### Phase 02 final verification

- Last completed: P2-08 and combined Phase 02 regression.
- Passed: all eight standalone browser checks; ten rendered types; five filters; emulated GPS with 1/20 km geographic checks; cleanup registration and zero capacity; linked pledge IDs; all three machine catalog links; live Leaflet tiles; new images; original-card links; local profile author and ownership total; reactions, comments, simulated Share clipboard; saved post and refresh persistence; schedule event deduplication; 390 px layout; syntax checks and a reproducible build.
- No failures in the final checks. Physical phone/GPS, external services, authorization, and multi-user concurrency were outside these tests.
- Remaining local limitations: one cleanup activity participates in the current registration controller. There is no official publisher workflow, shared registration system, or payment processing.
- Exact next development task: approve a Phase 05 design for authentication and server-enforced publisher and organizer permissions before adding shared storage.

**Files created after the audit snapshot**

- `CHANGELOG.md`
- `ecoscan-starter/assets/demo-content/README.md`
- `ecoscan-starter/assets/demo-content/clean-walkway.jpg`
- `ecoscan-starter/assets/demo-content/smartsort-concept.jpg`
- `ecoscan-starter/modules/02-community/community-content/README.md`
- `ecoscan-starter/modules/02-community/community-content/before-after.js`
- `ecoscan-starter/modules/02-community/community-content/campaign.js`
- `ecoscan-starter/modules/02-community/community-content/cleanup.js`
- `ecoscan-starter/modules/02-community/community-content/collection-announcement.js`
- `ecoscan-starter/modules/02-community/community-content/community-recognition.js`
- `ecoscan-starter/modules/02-community/community-content/content.css`
- `ecoscan-starter/modules/02-community/community-content/content.js`
- `ecoscan-starter/modules/02-community/community-content/environmental-awareness.js`
- `ecoscan-starter/modules/02-community/community-content/machine-deployment.js`
- `ecoscan-starter/modules/02-community/community-content/samples.js`
- `ecoscan-starter/modules/02-community/community-content/waste-recovery.js`

**Files modified after the audit snapshot**

- `DEVELOPMENT-SCOPE.md`
- `README.md`
- `ecoscan-starter/index.html`
- `ecoscan-starter/modules/02-community/README.md`
- `ecoscan-starter/modules/02-community/community-feed-filters.js`
- `ecoscan-starter/modules/02-community/community.js`
- `ecoscan-starter/modules/03-machines/machines.html`
- `ecoscan-starter/modules/03-machines/machines.js`
- `ecoscan-starter/modules/06-funding/funding.html`
- `ecoscan-starter/modules/06-funding/funding.js`
- `ecoscan-starter/modules/07-cleanups/cleanups.html`
- `ecoscan-starter/modules/07-cleanups/cleanups.js`
- `ecoscan-starter/script.js`
- `ecoscan-starter/shared/helpers.js`
- `ecoscan-starter/shared/index.template.html`
- `ecoscan-starter/shared/location/location-viewer.html`
- `ecoscan-starter/shared/location/location-viewer.js`
- `ecoscan-starter/shared/volunteer-profile/volunteer-profile.js`
- `ecoscan-starter/style.css`

### Reporting popup and GPS update — December 2, 2026

- Status: Tested on localhost in an isolated Edge profile.
- Changed: Compact scrollable report popup with fixed header and publish footer, separate location confirmation dialog, permission and secure-context checks, 30-second low-accuracy default, retry and optional high accuracy, and a separate full-photo preview with 80 px thumbnail and removal.
- Files: `community-report-dialog.html`, `community-report-dialog.js`, `community-report-photo.js` (new), `community-composer.css`, `community.js`, `shared/location/location-picker.html`, `location-picker.js`, `location-gps.js`, `location-map.js`, `shared/index.template.html`, generated `index.html`, root and component guides, and `DEVELOPMENT-SCOPE.md`.
- Passed: Browser permission approval and denial, emulated coordinates, simulated timeout and retry, live Leaflet with OpenStreetMap attribution, manual map and coordinate picks, focus and confirmation, photo preview/removal and original asset publishing, Reported status, notification, duplicate warning after returning to the main popup, 390 × 640 px layout, and direct-file map guidance.
- Known boundary: The old code requested a fresh high-accuracy fix with a 12-second timeout. Device conditions for the reported timeout were unavailable. Geolocation and phone viewport were emulated. The map needs localhost or HTTPS and access to the external assets.

### Mandatory live camera evidence — December 2, 2026

- Status — Implemented and tested with a simulated camera and GPS in Edge on localhost. Physical camera hardware and mobile browser permission behavior remain untested.
- New waste reports require an accepted in-app still, description, category, and confirmed waste location. Removed gallery upload from the composer and blocked image paste and file drops. Added preview, capture, retake, removal, track shutdown, and device switching and torch when supported.
- A compressed JPEG remains in the existing photo field. New evidence records contain a photo ID, timestamp, capture method, dimensions, and confirmed location reference. The report records whether the confirmed location came from GPS or a manual selection. Existing posts, IDs, uploaded photos, and storage keys are preserved. Removed the earlier startup cleanup so the app no longer deletes saved copies of the retired examples.
- Files changed — New `shared/camera/camera.html`, `camera.css`, `camera.js`, `camera-capture.js`, and `README.md`. Updated `community-report-dialog.html`, `community-report-photo.js`, `community-composer.css`, `community.js`, `shared/location/location-picker.js`, `shared/index.template.html`, `style.css`, the generated `index.html`, the root and Community READMEs, `AGENTS.md`, and `DEVELOPMENT-SCOPE.md`.
- Checks passed — Permission gating and denial, rear preference and no audio, simulated live preview, cancellation and late permission shutdown, capture, review, acceptance, retake and removal, image input restrictions, publication requirements, simulated storage overflow, refresh persistence, GPS and manual provenance, duplicate warnings, desktop and phone layouts, legacy data, and simulated switching and torch. No page exceptions or console errors were reported.
- Evidence is browser-generated. It cannot verify authenticity, time, or presence at the waste site. For secure phone testing, see the [camera guide](ecoscan-starter/shared/camera/README.md).

### One-step GPS preview for waste reports — December 2, 2026

- **Select Waste Location** starts a one-time GPS preview. The user still confirms the pin before including it in the report.
- Reopening a confirmed pin keeps the selection. Retry, high accuracy, map pin selection, and manual coordinates remain available.

### Wastewise Admin operational finance foundation — December 2, 2026

- Added a separate local entry point at `wastewise-admin/index.html`, shared layout, navigation, filtering, and data readers under `wastewise-admin/shared/`, and 15 independently editable modules under `wastewise-admin/modules/`. Each module has an HTML, CSS, JavaScript, and README file. Public ECOScan application files were preserved.
- Prepared the financial overview, dated reports, source references, transaction statuses, acquired assets, funding classifications, reconciliation, and accounting and audit screens. Prototype results are empty. The interactive revenue and expense category presets reset on refresh.
- Passed in Edge on localhost — All 15 modules, date range and validation, peso formatting, search and statuses, category activation and reset, direct report navigation, desktop shell scrolling, 320 px and 390 px mobile navigation, contained table scrolling, no storage writes, and no JavaScript console errors. A separate check passed for public ECOScan feed scrolling and its other sidebar pages.
- Updated `FINANCIAL-DEVELOPMENT-SCOPE.md`, `ADMIN-DEVELOPMENT-SCOPE.md`, `DEVELOPMENT-SCOPE.md`, and the root and admin READMEs. Live finance data, record posting, and secure accounts remain pending.
- Next task — Review and approve business accounting rules, the accounting database schema, and server-side authentication and authorization before connecting real records.

### Operational finance demo dataset V1.0 — December 2, 2026

- Implemented the deterministic fictional ledger, source records, report calculations, and browser-isolated demo controls under `wastewise-admin/`. The seed creates 106 transactions including one opening entry, 25 invoices, six bills, 30 expenses, 20 stock items, eight assets, and eight funding records.
- All 15 integrity checks pass against the generated seed. November revenue, cost of sales, operating expenses, and net income derive from posted lines and match the requested scenario.
- Passed in Edge on localhost — All 15 module routes, linked invoice and supplier payment views, inventory and funding views, report dates, exact November figures, refresh persistence, repeated-load deduplication, reset confirmation, rejection of damaged data, and clearing only the finance key. A 390 px finance preview and public ECOScan navigation and scroll checks passed. No page console errors were reported.
- Passed in Node — All 15 integrity checks, deterministic re-seeding, eight deliberate integrity failures, reversal date boundaries, aging buckets, and peso zero formatting. No verification failures remain open for the tested demo.
- Files added and updated — The new `wastewise-admin/demo-data/` files and `DEMO-DATA-GUIDE.md` describe the seed, reports, validation, and editing. Updated the Admin entry page, shared controls and data adapters, dashboard and register modules, scope documents, and Admin editing guides.
- Unperformed — Independent production accounting, external bank reconciliation, and other browsers. The bank statement and audit trail are synthetic browser data.

### Wastewise Admin UI/UX V2.0 — December 2, 2026

- Baseline before source changes — All 15 finance demo integrity checks passed.
- Redesigned the Admin frame and navigation with separate portal destinations, nested finance groups, breadcrumbs, and a responsive drawer. Added the demo and profile menus to the header. Existing finance routes remain in use.
- Rebuilt Financial Overview with four primary metrics, detailed balances, date presets, interactive SVG performance charts, revenue and expense breakdowns, and eight recent posted records. All figures come from the existing report functions.
- Updated the shared finance tables with compact rows, sticky headings, contained scrolling, and pagination. Existing columns, views, and filters are available.
- Added first-launch initialization and confirmation for clearing demo records. The original dataset and its storage key are unchanged. A UI marker keeps the cleared state after refresh.
- Passed in Edge on localhost — All 15 finance routes, report deep links, November totals, chart values and keyboard tooltips, date presets and custom ranges, filtering, pagination, drawer navigation, and the demo lifecycle at desktop, tablet, and phone sizes. Visual review covered the desktop and phone dashboard. JavaScript syntax and page console checks passed.
- Baseline comparison — The 15 integrity checks passed again. All demo-data files and all 127 public ECOScan files matched their pre-redesign checksums. Public navigation and feed scrolling passed a separate browser check. Other browser engines and physical mobile devices were not tested.
- Editing and preview instructions are in `ADMIN-UI-GUIDE.md`.

### GitHub Pages deployment preparation — December 2, 2026

- Rebuilt ECOScan and added `docs/` with a relative redirect into public ECOScan, `.nojekyll`, and the runtime files for both applications. Added the unsecured demonstration notice to the deployed Admin copy. The deployed app logic matches the source.
- Added `prepare-pages.mjs` for repeatable builds and `GITHUB-PAGES.md` for local preview and GitHub publishing. The package includes fictional fixtures, with source notes, build tools, test utilities, backups, and browser records kept outside the deployment folder.
- Passed in Edge using local HTTP under a repository-style URL. Tested the root entry, cross-app navigation, photos, simulated camera and GPS, live OpenStreetMap, local report interactions and persistence, all 15 finance routes, validation, and a phone-sized viewport. Static relative paths, JavaScript syntax, and repeat builds also passed.
- Prepared locally. Live GitHub Pages and physical mobile hardware remain untested.
