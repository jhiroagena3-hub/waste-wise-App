# 01 Dashboard

This module holds the existing workspace layout. The app still opens on Community Feed and uses the same seven menu items.

| File | Where to edit |
| --- | --- |
| `dashboard.html` | Section 02 lists the module HTML files in page order. Section 03 contains the footer text. The menu labels live separately in `shared/navigation.html`. |
| `dashboard.css` | Section 01 sets the desktop and tablet sidebar widths and maximum workspace width. Sections 02 and 03 set the main content spacing at different screen sizes. |
| `dashboard.js` | Section 01 sets the starting section ID. The default `feed` matches the Community Feed. |

After editing HTML, run `node ecoscan-starter/build.js` from the project root and refresh. Test by opening the app, switching sections, and narrowing the window until the sidebar moves above the content.
