# ECOScan by Wastewise

ECOScan is a local waste-management prototype built with HTML, CSS, and JavaScript. Start with the README for the feature you want to edit. HTML controls what appears, CSS controls how it looks, and JavaScript controls what happens when someone uses it.

## Preview and edit

1. In VS Code, open the project folder and find `ecoscan-starter/index.html`. Open that file in your browser. The app opens on **Community feed**. You can preview the included copy of the app without installing packages or running a server.
2. Open the README for the module you want to change. Edit its source HTML, CSS, or JavaScript.
3. **After an HTML edit**, open **Terminal → New Terminal** in VS Code. From the project root, run:

   ```sh
   node ecoscan-starter/build.js
   ```

   Node.js runs the small script that combines the shared and module HTML into `index.html`. The script needs Node.js available in the terminal and uses only its built-in tools. Edit the module or shared HTML files directly so your changes are picked up the next time the page is built.
4. **After a CSS or JavaScript edit**, save the file and refresh the browser. You can skip the build step for those edits.

An optional local server is useful if your browser restricts opening local files. With Python 3 available, run the following from the project root and open `http://127.0.0.1:8000/`. Press **Control+C** in the terminal to stop it.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory ecoscan-starter
```

For GPS and interactive maps, use [VS Code Live Server and the Community test guide](ecoscan-starter/modules/02-community/README.md). Deploy with HTTPS.

Use the same browser, profile, and address where you originally saved your demo data. For a server, the hostname and port are part of that address. Opening a file directly and viewing the app through a server can show separate saved feeds.

## Wastewise Admin preview

Open the full project folder in VS Code, right-click `ecoscan-starter/index.html`, and choose **Open with Live Server**. Select **Wastewise Admin** in the ECOScan sidebar. The admin page opens **Financial Overview** and includes a **Back to ECOScan** button. If you use Python for this preview, serve the project root so both folders are available. See the [admin editing and testing guide](wastewise-admin/README.md) and the [financial development scope](FINANCIAL-DEVELOPMENT-SCOPE.md).

## GitHub Pages package

The ready-to-publish copy is in `docs/`. See the [GitHub Pages guide](GITHUB-PAGES.md) for local preview, rebuilding the package, and choosing the branch and folder in GitHub.

## Folder structure

```text
waste wise App/
├── AGENTS.md
├── App.md
├── README.md
├── backups/
│   └── ecoscan-before-modular-restructure.zip
└── ecoscan-starter/
    ├── index.html
    ├── build.js
    ├── script.js
    ├── style.css
    ├── START-HERE.txt
    ├── assets/
    ├── shared/
    │   └── location/
    └── modules/
        ├── 01-dashboard/
        ├── 02-community/
        ├── 03-machines/
        ├── 04-locator/
        ├── 05-updates/
        ├── 06-funding/
        ├── 07-cleanups/
        └── 08-impact/
```

### Entry point, shared files, and project guides

| File | Purpose |
| --- | --- |
| [README.md](README.md) | This project guide and numbered section index. |
| [AGENTS.md](AGENTS.md) | Development and testing rules for future changes. |
| [App.md](App.md) | The original empty project file. |
| [Backups archive](backups/ecoscan-before-modular-restructure.zip) | Copy of the workspace files before the restructure. Browser storage is managed separately by the browser. |
| [index.html](ecoscan-starter/index.html) | The assembled application page. Open it to preview. |
| [build.js](ecoscan-starter/build.js) | Combines the HTML files named in `INCLUDE` comments and refreshes `index.html`. |
| [script.js](ecoscan-starter/script.js) | Starts navigation, interactive modules, and the local personal features. |
| [Phase 04 personal experience guide](ecoscan-starter/PERSONAL-EXPERIENCE.md) | Editing and test instructions for Saved Posts, polls, profiles, notifications, and the personal menu. |
| [style.css](ecoscan-starter/style.css) | Loads the shared styles followed by the module styles. |
| [START-HERE.txt](ecoscan-starter/START-HERE.txt) | Short instructions for opening the app and finding the editing guide. |
| [assets/README.md](ecoscan-starter/assets/README.md) | Explains where to put project images and how to link them. |
| [shared/index.template.html](ecoscan-starter/shared/index.template.html) | Sets the browser title, lists the scripts, and marks where the header, dashboard, and feedback popup appear. |
| [shared/header.html](ecoscan-starter/shared/header.html) | Brand, demo label, bell, and personal profile menu. |
| [shared/header.css](ecoscan-starter/shared/header.css) | Header appearance and phone layout. |
| [shared/sidebar.html](ecoscan-starter/shared/sidebar.html) | Sidebar heading, navigation slot, and sidebar message. |
| [shared/sidebar.css](ecoscan-starter/shared/sidebar.css) | Sidebar appearance and phone layout. |
| [shared/navigation.html](ecoscan-starter/shared/navigation.html) | The seven menu buttons and the section each opens. |
| [shared/navigation.css](ecoscan-starter/shared/navigation.css) | Menu appearance, active state, and scrollable phone layout. |
| [shared/navigation.js](ecoscan-starter/shared/navigation.js) | Shows the selected section, hides the others, and highlights the menu button. |
| [shared/global.css](ecoscan-starter/shared/global.css) | Theme colors, fonts, common spacing, cards, buttons, forms, and feedback popup. |
| [shared/helpers.js](ecoscan-starter/shared/helpers.js) | Shared functions for page elements, browser storage, feedback, and saving demo forms. |
| [shared/location/README.md](ecoscan-starter/shared/location/README.md) | Location file guide, section index, and privacy details. |
| [shared/location/location-picker.html](ecoscan-starter/shared/location/location-picker.html) | GPS button, manual fields, map picker, and confirmation. |
| [shared/location/location-viewer.html](ecoscan-starter/shared/location/location-viewer.html) | Dialog layout, report details, fullscreen toggle, and navigation controls. |
| [shared/location/location-viewer.js](ecoscan-starter/shared/location/location-viewer.js) | Opens and centers the report map, displays its status, and handles fullscreen, copying, and map links. |
| [shared/location/location.css](ecoscan-starter/shared/location/location.css) | Location component styles and phone layout. |
| [shared/location/location-gps.js](ecoscan-starter/shared/location/location-gps.js) | One-time geolocation request, timeout, and error messages. |
| [shared/location/location-map.js](ecoscan-starter/shared/location/location-map.js) | Loads Leaflet and OpenStreetMap tiles and controls the pin. |
| [shared/camera/](ecoscan-starter/shared/camera/README.md) | Shared live camera dialog, still-photo capture, compression, and camera testing. |
| [shared/location/location-picker.js](ecoscan-starter/shared/location/location-picker.js) | Tracks the current selection and requires confirmation. |
| [shared/location/location-distance.js](ecoscan-starter/shared/location/location-distance.js) | Coordinate validation and Haversine distance calculation. |
| [community-feed-filters.html](ecoscan-starter/modules/02-community/community-feed-filters.html) | Five primary Community Feed filters and their options. |
| [community-feed-filters.css](ecoscan-starter/modules/02-community/community-feed-filters.css) | Compact layout and active filter styling. |
| [community-feed-filters.js](ecoscan-starter/modules/02-community/community-feed-filters.js) | Filter selection, matching, empty states, and reset after publishing. |
| [community-post-types.js](ecoscan-starter/modules/02-community/community-post-types.js) | Approved type values and compatibility for older reports. |
| [Report management guide](ecoscan-starter/modules/02-community/REPORT-MANAGEMENT.md) | Progress history, following, My Reports, duplicate criteria, and editable sections for each component. |
| [Community post card guide](ecoscan-starter/modules/02-community/post-card/README.md) | Editing directions and tests for the seven shared card sections. |
| [post-card.html](ecoscan-starter/modules/02-community/post-card/post-card.html) | The shared card template copied for each feed post. |
| [post-card.css](ecoscan-starter/modules/02-community/post-card/post-card.css) | Styles for the seven sections. |
| [post-card.js](ecoscan-starter/modules/02-community/post-card/post-card.js) | Fills the template, handles engagement and comments, and calls back to the feed to save. |
| [waste-report-card.js](ecoscan-starter/modules/02-community/post-card/waste-report-card.js) | Adds the report status, category, location, map button, and share text. |
| [community-demo-posts.js](ecoscan-starter/modules/02-community/community-demo-posts.js) | Ten fictional waste reports with map pins and local photos. |
| [community-nearby.js](ecoscan-starter/modules/02-community/community-nearby.js) | Applies the radius filter using a temporary GPS reference. |

### Module files

Each link opens the source file or editing guide for that module. The Dashboard is the existing workspace layout. The app still has seven visible sections.

| Module | HTML structure | CSS appearance | JavaScript behavior | Editing guide |
| --- | --- | --- | --- | --- |
| **01 Dashboard** | [dashboard.html](ecoscan-starter/modules/01-dashboard/dashboard.html) · Workspace, section order, and footer | [dashboard.css](ecoscan-starter/modules/01-dashboard/dashboard.css) · Sidebar widths and content spacing | [dashboard.js](ecoscan-starter/modules/01-dashboard/dashboard.js) · Starting section | [README](ecoscan-starter/modules/01-dashboard/README.md) |
| **02 Community** | [community.html](ecoscan-starter/modules/02-community/community.html) · Report form, filters, and information cards | [community.css](ecoscan-starter/modules/02-community/community.css) · Feed layout, cards, and badges | [community.js](ecoscan-starter/modules/02-community/community.js) · Sample reports, posting, filters, reactions, comments, sharing, and storage | [README](ecoscan-starter/modules/02-community/README.md) |
| **03 Machines** | [machines.html](ecoscan-starter/modules/03-machines/machines.html) · Catalog and inquiry form | [machines.css](ecoscan-starter/modules/03-machines/machines.css) · Catalog grid and inquiry width | [machines.js](ecoscan-starter/modules/03-machines/machines.js) · Connects the inquiry form to local saving | [README](ecoscan-starter/modules/03-machines/README.md) |
| **04 Locator** | [locator.html](ecoscan-starter/modules/04-locator/locator.html) · Search field and results area | [locator.css](ecoscan-starter/modules/04-locator/locator.css) · Directory width and result rows | [locator.js](ecoscan-starter/modules/04-locator/locator.js) · Sample bins and search | [README](ecoscan-starter/modules/04-locator/README.md) |
| **05 Updates** | [updates.html](ecoscan-starter/modules/05-updates/updates.html) · Sample announcements | [updates.css](ecoscan-starter/modules/05-updates/updates.css) · Announcement card width | [updates.js](ecoscan-starter/modules/05-updates/updates.js) · Reserved for future interactions | [README](ecoscan-starter/modules/05-updates/README.md) |
| **06 Funding** | [funding.html](ecoscan-starter/modules/06-funding/funding.html) · Campaign and pledge form | [funding.css](ecoscan-starter/modules/06-funding/funding.css) · Campaign card width | [funding.js](ecoscan-starter/modules/06-funding/funding.js) · Connects the pledge form to local saving | [README](ecoscan-starter/modules/06-funding/README.md) |
| **07 Cleanups** | [cleanups.html](ecoscan-starter/modules/07-cleanups/cleanups.html) · Sample event and proposal form | [cleanups.css](ecoscan-starter/modules/07-cleanups/cleanups.css) · Event and proposal card widths | [cleanups.js](ecoscan-starter/modules/07-cleanups/cleanups.js) · Join, cancel, and save a proposal | [README](ecoscan-starter/modules/07-cleanups/README.md) |
| **08 Impact** | [impact.html](ecoscan-starter/modules/08-impact/impact.html) · Sample figures, progress bar, and report count | [impact.css](ecoscan-starter/modules/08-impact/impact.css) · Figure layout and progress bar | [impact.js](ecoscan-starter/modules/08-impact/impact.js) · Shows the local report count | [README](ecoscan-starter/modules/08-impact/README.md) |

## Where to make common edits

See the [Phase 02 Community Content guide](ecoscan-starter/modules/02-community/community-content/README.md) for each of the eight content types, local limitations, and test steps.

| To change | Open |
| --- | --- |
| Main colors, font, or card padding | `shared/global.css`, Section 01 |
| Browser tab title | `shared/index.template.html`, Section 01 |
| Header profile menu or notifications | [Phase 04 personal experience guide](ecoscan-starter/PERSONAL-EXPERIENCE.md) |
| Menu wording | `shared/navigation.html`, Section 01. Keep each `data-page` value matched to its section ID. |
| Sidebar width or default screen | `dashboard.css` or `dashboard.js`, Section 01 |
| Community Feed scrolling, right sidebar width, or desktop cutoff | [Community Feed layout guide](ecoscan-starter/modules/02-community/README.md#feed-scrolling-and-column-sizes) |
| Compact composer prompt and height | `community-composer.html` and `community-composer.css`, Section 01 |
| Community Feed filter labels, appearance, or matching | `community-feed-filters.html`, `community-feed-filters.css`, or `community-feed-filters.js` |
| Shared post card details, photos, styles, or interactions | [Report management guide](ecoscan-starter/modules/02-community/REPORT-MANAGEMENT.md) | Progress history, following, My Reports, duplicate criteria, and editable sections for each component. |
| [Community post card guide](ecoscan-starter/modules/02-community/post-card/README.md) |
| Report form labels or waste type options | `community-report-dialog.html`, Section 02 |
| GPS accuracy warning, timeout, or map height | [Shared location editing guide](ecoscan-starter/shared/location/README.md) |
| Demo reports | `community-demo-posts.js`, Section 01 |
| Live camera dialog, photo compression, and testing | [Shared camera guide](ecoscan-starter/shared/camera/README.md) |
| Machine catalog and inquiry choices | `machines.html`, Sections 02 and 03 |
| Sample bin names, locations, and status | `locator.js`, Section 01 |
| Announcements | `updates.html`, Section 02 |
| Funding campaign, options, or amount field | `funding.html`, Section 02 |
| Cleanup event or proposal fields | `cleanups.html`, Sections 02 and 03 |
| Sample waste totals and recovery percentage | `impact.html`, Sections 02 and 03 |

Paths starting with `shared/` or `modules/` are inside `ecoscan-starter/`. A section number starts over in each source file. In VS Code, search for a heading such as `SECTION 02 — Compact composer and report popup` to jump to it.

## Test changes

Use made-up details. To keep test entries separate from your regular browser data, use a separate browser profile. Confirm that browser storage is available if you are checking persistence.

| Area | Steps and expected result |
| --- | --- |
| Launch and navigation | Open `index.html`. Community Feed opens. Click all seven menu items and check that one section appears at a time and the active item is highlighted. Click the logo to return to the feed. **Explore activities** should open Cleanups. |
| Report form | Open **Create report**. Check that **Publish report** is disabled. Enter a description and choose a waste type. Open **Take Photo**, allow camera access, capture a still, and choose **Use photo**. Select and confirm the waste location. Publish and refresh. The newest report should appear as **Reported** with its camera photo. |
| Community Feed filters | Verify the five filters below the composer. All posts starts active. Nearby shows the distance control and Reports shows the status control. Cleanups and Campaigns show their empty states when they have no feed posts. |
| GPS and nearby reports | Use the [Community GPS tests](ecoscan-starter/modules/02-community/README.md) on Live Server to check permission, map selection, confirmation, and the five distance options. |
| Report draft | Enter details and close the popup with **Escape**. Reopen to check the draft. Use **Discard draft** and cancel at the confirmation once before confirming a reset. |
| Feed interactions | Open **Reports** and switch its status to **Resolved**, then **All reports**. Toggle Support twice and confirm the count increases and decreases. Open Comments, add a comment, and refresh. Open Comments again to see the saved comment. **Share** copies a summary or opens a prompt for manual copying. |
| Machine inquiry | Choose a machine and enter a test name, valid email, and inquiry. Save and confirm the form clears and displays a local-save message. |
| Bin locator | Search for `MARKET`, then a term that matches nothing. Check for one matching bin, then the empty-results message. Clear the search to see both sample bins. |
| Updates | Check that both announcements appear and are readable on a narrow screen. |
| Funding | Enter a sample name and try an amount of 0, then 25.50. The first amount is rejected. The second saves a pledge locally and clears the form. |
| Cleanups | Join and refresh. The cancel button should appear. Cancel and refresh to see the join button again. Fill and save a sample proposal and check the confirmation. |
| Impact | Check the sample totals. Publish one new report and confirm **Your local reports** increases by one. |
| Responsive layout | At 1440 × 900 px, scroll the Community Feed to the last card. The header and both sidebars stay in place. At 900 × 800 or 390 × 640 px, the whole page scrolls and the information cards follow the feed. At phone width, the menu scrolls horizontally. |

## Troubleshooting

| What you see | What to check |
| --- | --- |
| HTML edits do not appear | Edit the module or shared HTML, run `node ecoscan-starter/build.js` from the project root, then refresh the generated page. |
| The terminal says `node: command not found` | Node.js needs to be available in the VS Code terminal to rebuild HTML. You can still open the last generated `index.html`. |
| The page opens without styles or buttons do nothing | Keep `index.html`, `style.css`, `script.js`, `shared/`, and `modules/` together inside `ecoscan-starter/`. Look in the browser console for a missing or renamed file. |
| A menu button shows the wrong section | Compare its `data-page` in `shared/navigation.html` with the module HTML's `id`. Rebuild after correcting it. |
| Saved reports seem missing | Check that you are in the same browser profile and at the same file path or server address as before. Some browsers limit storage on direct file pages. |
| Demo post edits do not show up | A saved version of a demo report takes priority. Use a fresh browser profile to preview the source examples without erasing saved reports. |
| The app says storage is unavailable or full | Check the browser's storage settings. Photos take up more space than text. Try a private test profile or a local server to diagnose the issue without clearing your existing entries. |

Report management adds `ecoscan-starter-followed-reports` for following and `ecoscan-starter-local-report-profile` for local report ownership. The existing storage keys remain `ecoscan-starter-posts` for reports, reactions, and comments, `ecoscan-starter-joined` for cleanup registration, and `ecoscan-starter-requests` for the three demo forms. All are local to the browser.

## Numbered section index

The generated `index.html` includes the numbered sections from its template and fragments. The lists below point to the source files where you make edits. The [shared location guide](ecoscan-starter/shared/location/README.md#section-index) lists that component’s numbered sections.

### Entry point and shared files

- [`build.js`](ecoscan-starter/build.js) — 01 Paths and generated-file notice · 02 Assemble HTML pieces · 03 Write the app entry point
- [`script.js`](ecoscan-starter/script.js) — 01 Start navigation · 02 Start interactive modules · 03 Connect the local personal features
- [`shared/global.css`](ecoscan-starter/shared/global.css) — 01 Theme and editing settings · 02 Base typography and accessibility · 03 Shared cards, buttons and badges · 04 Shared form fields · 05 Feedback popup · 06 Shared phone layout
- [`shared/header.css`](ecoscan-starter/shared/header.css) — 01 Header and profile · 02 Header on phones
- [`shared/header.html`](ecoscan-starter/shared/header.html) — 01 Brand and personal header controls
- [`shared/helpers.js`](ecoscan-starter/shared/helpers.js) — 01 Shared settings · 02 Page elements · 03 Browser storage · 04 Feedback popup · 05 Local demo forms · 06 Functions available to modules
- [`shared/index.template.html`](ecoscan-starter/shared/index.template.html) — 01 Browser title, styles and scripts · 02 Shared header and dashboard · 03 Feedback popup
- [`shared/navigation.css`](ecoscan-starter/shared/navigation.css) — 01 Menu labels and buttons · 02 Scrollable phone menu
- [`shared/navigation.html`](ecoscan-starter/shared/navigation.html) — 01 Menu labels and section links
- [`shared/navigation.js`](ecoscan-starter/shared/navigation.js) — 01 Show a section and highlight its menu button · 02 Connect navigation buttons and open the starting section
- [`shared/sidebar.css`](ecoscan-starter/shared/sidebar.css) — 01 Sidebar and message · 02 Sidebar on phones · 03 Admin workspace link
- [`shared/sidebar.html`](ecoscan-starter/shared/sidebar.html) — 01 Sidebar heading and navigation · 02 Link to the Admin workspace · 03 Sidebar message
- [`style.css`](ecoscan-starter/style.css) — 01 Shared styles · 02 Module styles

### 01 Dashboard

- [`modules/01-dashboard/dashboard.css`](ecoscan-starter/modules/01-dashboard/dashboard.css) — 01 Workspace dimensions · 02 Main content and footer · 03 Tablet and phone layout
- [`modules/01-dashboard/dashboard.html`](ecoscan-starter/modules/01-dashboard/dashboard.html) — 01 Sidebar slot · 02 Module order · 03 Workspace footer
- [`modules/01-dashboard/dashboard.js`](ecoscan-starter/modules/01-dashboard/dashboard.js) — 01 Starting section

### 02 Community

- [Shared post card section index](ecoscan-starter/modules/02-community/post-card/README.md) — matching Sections 01–07 in HTML, CSS, and JavaScript, plus Sections 01–02 in the waste report file.
- [`modules/02-community/community-feed-filters.html`](ecoscan-starter/modules/02-community/community-feed-filters.html) — 01 Primary filter labels and order · 02 Nearby distance options · 03 Report status options
- [`modules/02-community/community-feed-filters.css`](ecoscan-starter/modules/02-community/community-feed-filters.css) — 01 Compact filter bar and active color · 02 Distance and status controls · 03 Phone spacing
- [`modules/02-community/community-feed-filters.js`](ecoscan-starter/modules/02-community/community-feed-filters.js) — 01 Filter settings and controls · 02 Active filter and visible options · 03 Match posts and explain empty results · 04 Show a newly published report in All posts
- [`modules/02-community/community-post-types.js`](ecoscan-starter/modules/02-community/community-post-types.js) — 01 Approved feed post types · 02 Read older reports without rewriting them
- [`modules/02-community/community-composer.html`](ecoscan-starter/modules/02-community/community-composer.html) — 01 Avatar and popup trigger
- [`modules/02-community/community-report-dialog.html`](ecoscan-starter/modules/02-community/community-report-dialog.html) — 01 Title and close button · 02 Profile and report fields · 03 Compact location summary · 04 Camera evidence, feedback, and publishing
- [`modules/02-community/community-composer.css`](ecoscan-starter/modules/02-community/community-composer.css) — 01 Compact composer settings and trigger · 02 Dialog size and scrolling · 03 Report fields and photo · 04 Publish and discard actions · 05 Phone layout
- [`modules/02-community/community-report-dialog.js`](ecoscan-starter/modules/02-community/community-report-dialog.js) — 01 Dialog controls · 02 Open and restore keyboard focus · 03 Discard only with confirmation
- [`modules/02-community/community-demo-posts.js`](ecoscan-starter/modules/02-community/community-demo-posts.js) — 01 Fictional waste report examples · 02 Convert the examples into feed records
- [`modules/02-community/community-nearby.js`](ecoscan-starter/modules/02-community/community-nearby.js) — 01 Controls and private search reference · 02 Distance matching and control state · 03 Request location only on button activation
- [`modules/02-community/community.css`](ecoscan-starter/modules/02-community/community.css) — 01 Feed layout settings · 02 Photo preview in the reporting popup · 03 Community information cards · 04 Responsive fallback and stacked information cards · 05 Desktop feed-only scrolling
- [`modules/02-community/community.html`](ecoscan-starter/modules/02-community/community.html) — 01 Page heading · 02 Compact composer and report popup · 03 Feed filters · 04 Report list · 05 Community information cards and report buttons
- [`modules/02-community/community.js`](ecoscan-starter/modules/02-community/community.js) — 01 Report settings · 02 Report draft, photo, and publishing · 03 Feed filters and report list · 04 Connect the shared post card · 05 Report data storage · 06 Start the Community Feed

### 03 Machines

- [`modules/03-machines/machines.css`](ecoscan-starter/modules/03-machines/machines.css) — 01 Inquiry card width · 02 Machine catalog grid and cards · 03 Catalog on phones
- [`modules/03-machines/machines.html`](ecoscan-starter/modules/03-machines/machines.html) — 01 Page heading · 02 Machine catalog · 03 Machine inquiry form
- [`modules/03-machines/machines.js`](ecoscan-starter/modules/03-machines/machines.js) — 01 Machine inquiry form

### 04 Locator

- [`modules/04-locator/locator.css`](ecoscan-starter/modules/04-locator/locator.css) — 01 Directory card width · 02 Bin result rows
- [`modules/04-locator/locator.html`](ecoscan-starter/modules/04-locator/locator.html) — 01 Page heading · 02 Bin search and results
- [`modules/04-locator/locator.js`](ecoscan-starter/modules/04-locator/locator.js) — 01 Sample bin settings · 02 Bin search and results

### 05 Updates

- [`modules/05-updates/updates.css`](ecoscan-starter/modules/05-updates/updates.css) — 01 Announcement card width
- [`modules/05-updates/updates.html`](ecoscan-starter/modules/05-updates/updates.html) — 01 Page heading · 02 Sample announcements
- [`modules/05-updates/updates.js`](ecoscan-starter/modules/05-updates/updates.js) — 01 Announcement behavior

### 06 Funding

- [`modules/06-funding/funding.css`](ecoscan-starter/modules/06-funding/funding.css) — 01 Funding card width
- [`modules/06-funding/funding.html`](ecoscan-starter/modules/06-funding/funding.html) — 01 Page heading · 02 Sample campaign and pledge form
- [`modules/06-funding/funding.js`](ecoscan-starter/modules/06-funding/funding.js) — 01 Funding pledge form

### 07 Cleanups

- [`modules/07-cleanups/cleanups.css`](ecoscan-starter/modules/07-cleanups/cleanups.css) — 01 Cleanup card width
- [`modules/07-cleanups/cleanups.html`](ecoscan-starter/modules/07-cleanups/cleanups.html) — 01 Page heading · 02 Sample cleanup and registration · 03 Cleanup proposal form
- [`modules/07-cleanups/cleanups.js`](ecoscan-starter/modules/07-cleanups/cleanups.js) — 01 Registration button labels · 02 Join and cancel registration · 03 Cleanup proposal form

### 08 Impact

- [`modules/08-impact/impact.css`](ecoscan-starter/modules/08-impact/impact.css) — 01 Recovery card width · 02 Impact statistics grid · 03 Recovery progress bar · 04 Statistics on phones
- [`modules/08-impact/impact.html`](ecoscan-starter/modules/08-impact/impact.html) — 01 Page heading · 02 Impact figures and local report count · 03 Waste recovery progress
- [`modules/08-impact/impact.js`](ecoscan-starter/modules/08-impact/impact.js) — 01 Display the local report count

