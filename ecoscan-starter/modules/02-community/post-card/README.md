# Shared Community Feed post card

The feed makes a copy of `post-card.html` for each visible post. `post-card.css` controls how those copies look. `post-card.js` fills them with data and connects the controls. Use the same section number across the three files to find related code.

| Section | What to edit |
| --- | --- |
| 01 — Author Information | Update the author row or Public wording in HTML, and its spacing in CSS. The script uses the saved author and display date. Public describes the intended feed audience. This demo keeps posts in the current browser. The three-dot menu container is reserved for future actions. |
| 02 — Content Identification | Edit post type labels in JavaScript and status badge colors in CSS. Keep the saved type values from `community-post-types.js`. Waste reports pass their existing status into the optional badge. |
| 03 — Main Content | Edit the title, description, or photo placement in HTML. Change the photo height limit in CSS. The script reads legacy `photo` and also accepts an optional `photos` array. Empty titles and attachments are hidden. |
| 04 — Content-Specific Information | Edit `waste-report-card.js`, Section 02, for waste category, place label, and the **View Location** action. A future content type can pass its own `fillDetails` function to add details in the same slot. |
| 05 — Engagement Statistics | Edit count wording in JavaScript and spacing in CSS. Support and comment counts come from the current record. A share count appears only if the record supplies a valid `shareCount` value. Using Share copies text and leaves the count unchanged. |
| 06 — Post Interactions | Change button labels in HTML or edit the existing Support, Comments, and Share handlers in JavaScript. The `data-post-bookmark` button connects to the local Saved Posts module. |
| 07 — Comments | Edit the prompt or Send button in HTML and comment styling in CSS. JavaScript displays and appends the existing plain-text comments. The current feed has one comment level. |

`waste-report-card.js`, Section 01, connects waste reports to the shared card and sets the report's share text. The demo poll uses the same card with its own poll panel. Other approved types can use the common fields. Section 08 in the JavaScript supplies shared labels and compact links for personal lists.

Keep the `data-post-…` attributes in place when changing the labels or layout. They tell JavaScript where each value belongs. Insert author, title, description, location, and comment text using `textContent` so the browser displays it as text. Existing report IDs, waste categories, status, photos, coordinates, reactions, comments, and the `ecoscan-starter-posts` key use the same format.

## Preview and test

1. After changing HTML, run `node ecoscan-starter/build.js` from the project root. For CSS or JavaScript changes, save and refresh.
2. Open `ecoscan-starter/index.html` through VS Code Live Server. Check a report with a photo and one without. A report with saved coordinates should open its Leaflet map with OpenStreetMap credit when you select **View Location**.
3. Toggle Support and check the count. Open Comments, send a test comment, and reload to check that the change persists. Click Share and confirm it copies the report description, location label, and status or offers a copy prompt.
4. In **Nearby**, choose a radius and then click the location button. Only reports within that distance and with saved coordinates should appear when the filter is active. On a narrow screen, check that the card fits and its buttons are reachable.
