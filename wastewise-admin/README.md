# Wastewise Admin finance workspace

This separate local preview provides the interface for 15 operating finance modules. Use it with demonstration data only. The first launch loads the September–November 2026 fictional ledger. Use **Demo Workspace** to review validation, reload, reset, or clear it. The separate category preview switches reset on refresh.

## Preview

1. Open the project folder in VS Code. Right-click `wastewise-admin/index.html` and select **Open with Live Server**. The app opens on **Financial Overview**.
2. Apply a date range and try reversing its dates to see validation. A dash is an unavailable value. Loading the demo calculates the values from fictional posted journal entries.
3. Open **Sales and Invoicing → Revenue categories** or **Expense Management → Expense categories**. Search for a category, activate it, and select **Active** in the status filter. Refresh and reopen the view to see the presets reset.
4. Try **Transactions** to review the five proposed statuses. Open **Financial Statements** and follow a link under **Operating reports**.
5. Shrink the preview to phone width. Open **Modules**, choose a page, and swipe a wide table sideways inside its panel. The header stays visible while the workspace scrolls.

With Python 3, you can also serve the project root and open `http://127.0.0.1:8001/ecoscan-starter/index.html`.

```sh
python3 -m http.server 8001 --bind 127.0.0.1
```

## Edit the workspace

| File | Purpose |
| --- | --- |
| `index.html` | Header, sidebar, one permanent preview notice, and the scrollable workspace. |
| `shared/workspace.css` | Theme, header height, sidebar width, shared tables and forms, and phone layout. |
| `shared/workspace.js` | Loads the selected module using the address after `#`. Also opens and closes mobile navigation. |
| `shared/module-list.js` | Module labels, IDs, groupings, and folder names. |
| `shared/table.html` and `shared/tables.js` | Shared search, status options, subviews, table cells, and empty states. |
| `shared/finance-data.js` | Philippine peso formatter, transaction statuses, record filter, and read-only demo interface. |
| `modules/fin-XX-…/` | Each module’s `module.html`, `module.css`, `module.js`, and editing guide. |

After an edit, save and refresh the local admin page. The public ECOScan builder is separate. Run each app from its own directory when previewing only that app.

The [operational finance scope](../FINANCIAL-DEVELOPMENT-SCOPE.md) records the proposed data model and the implementation boundary. The [admin scope](../ADMIN-DEVELOPMENT-SCOPE.md) records the planned access controls and operational integrations.

See the [Demo Data Guide](../DEMO-DATA-GUIDE.md) to edit scenarios, run integrity checks, or remove the demo before a production release.

See the [Admin UI Guide](../ADMIN-UI-GUIDE.md) for the design tokens, navigation groups, dashboard charts, and table controls.
