# Wastewise Admin UI Guide

Open the full project folder in VS Code. Right-click `ecoscan-starter/index.html`, choose **Open with Live Server**, and select **Wastewise Admin**. You can also open `wastewise-admin/index.html` with Live Server. Save an Admin source edit and refresh the Admin tab to see it.

## Design system and layout

Edit **Section 02** of `wastewise-admin/shared/workspace.css` for the colors, type, and shared sizes. The background is `#F5F6F8`, the sidebar and cards are white, the accent is `#235F43`, text is `#182920`, secondary text is `#68756D`, and borders are `#E2E6E3`. The corner radius is 8 px. The font uses locally available Inter and then the system sans-serif. Monetary values use equal-width digits to keep columns aligned.

| What you want to change | File and section |
| --- | --- |
| Header height or sidebar width | `shared/workspace.css`, Section 02. Edit `--header-height` or `--sidebar-width`. |
| Header, brand, Demo Workspace, or profile labels | `index.html`, Section 02. Menu appearance is in `shared/workspace.css`, Section 04. |
| Button, input, or panel appearance | `shared/workspace.css`, Sections 02–03. |
| Sidebar labels, order, or icons | `shared/module-list.js`, Sections 01–02. Keep route IDs such as `fin-01` to preserve links. The icon outlines live in `shared/icons.js`. |
| Drawer, breadcrumbs, and navigation behavior | `shared/admin-navigation.js`, Sections 01–03. The sidebar and workspace layout are in `shared/shell.css`. |
| Adding content to a finance module | Open its `modules/fin-XX-…/` folder. Edit its `module.html`, `module.css`, or `module.js`. Use its README to find the appropriate section. |
| Route loading and deep links | `shared/workspace.js`, Section 02. A URL like `#fin-06/receivables-aging` opens a specific table inside its module. |
| Demo data controls and validation results | `shared/demo-controls.js`. See the [Demo Data Guide](DEMO-DATA-GUIDE.md) for the underlying records. |

The header occupies the first row of the page. The sidebar and main workspace scroll independently below it. At **1020 px wide or less**, the sidebar becomes a drawer. If you change this cutoff, update both `shared/shell.css` and `shared/admin-navigation.js` so the JavaScript and styling agree. Dashboard metrics and panels adjust at smaller cutoffs in `modules/fin-01-overview/module.css`, Section 04.

## Financial Overview

- `modules/fin-01-overview/module.html` sets the order of the period selector, four main metrics, performance chart, details, breakdowns, and recent transactions.
- `module.js`, Section 01, lists the four metrics, the six detail and balance fields, and the recent transaction columns. The current-month shortcut uses the demo reporting month of **November 2026**. Previous month uses October and **All dates** includes the full demo.
- `charts.js`, Section 01, defines the chart series. The performance bars and tooltips come from the selected report. Section 03 controls how many breakdown categories appear before **Show more**.
- `module.css`, Section 03, sets the series colors. Edit `--series-revenue`, `--series-cost`, or `--series-income`. Chart axes use abbreviated pesos and tooltips show exact amounts. A dash means the source is unavailable. A genuine zero displays as ₱0.00.
- `shared/report-period.js` holds the selected date range for the overview and finance reports. Custom dates update those views together.

## Financial tables

- `shared/table.html` defines the filters, tab controls, and pagination. Change the row options there. If you change the default size, update the default-footer behavior in `shared/tables.js`.
- `shared/table.css` controls sticky headings, row spacing, status colors, and pagination. The individual module's `module.css` sets the minimum table width. Wide tables scroll inside the panel.
- `shared/tables.js`, Section 02, resets the current page when a filter changes, displays the count, and slices the visible rows. The underlying list and original column definitions remain intact.

## Try the redesigned workflows

1. Open **Financial Overview**. A first launch loads the existing demo. Expect November revenue of ₱185,000 and net income of ₱40,500. Hover or focus a chart bar for the exact figure. Choose **Previous month** or **All dates** and check that the bars and results change.
2. Open **Transactions**. Select **Next** and confirm the record range changes. Choose **Reversed** in the status filter to find the fictional duplicate office charge. Search for a term that has no matches and confirm an empty message appears.
3. Shrink the browser window to phone width. Open the navigation drawer and choose **Financial Statements**. Swipe a table horizontally inside its panel. The page itself should fit the viewport.
4. Open **Demo Workspace → View Validation Results**. The current fixtures should pass all 15 checks. Cancel a clear request once, then confirm a clear. The view should stay empty after refresh. Select **Load Demo Data** to restore the records. To return to the public app, open the local preview profile and choose **Back to ECOScan**.
