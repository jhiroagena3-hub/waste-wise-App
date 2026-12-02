# 08 Impact Monitoring

| File | Where to edit |
| --- | --- |
| `impact.html` | Section 02 contains the sample waste totals. Section 03 contains the recovery percentage and bar width. Update the displayed percentage and bar width together. |
| `impact.css` | Sections 01–04 control the recovery card width, figures, progress bar, and phone layout. |
| `impact.js` | Section 01 displays the count of locally saved Guest reports. The startup script connects it to the Community Feed. |

After HTML edits, run `node ecoscan-starter/build.js` from the project root. Publish a new report and open **Our impact**. **Your local reports** should increase by one. The sample waste totals stay fixed.
