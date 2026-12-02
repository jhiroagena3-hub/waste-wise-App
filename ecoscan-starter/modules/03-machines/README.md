# 03 Machine Inquiry

| File | Where to edit |
| --- | --- |
| `machines.html` | Section 02 contains the product names and descriptions. Section 03 contains the inquiry fields and machine options. If you rename a machine, update it in both sections. |
| `machines.css` | Section 01 sets the inquiry card width. Sections 02 and 03 set the catalog layout on wide and narrow screens. |
| `machines.js` | Section 01 connects the inquiry form to the shared browser-saving function in `shared/helpers.js`. |

After HTML edits, run `node ecoscan-starter/build.js` from the project root. In **Our machines**, select a machine, enter a test name, email, and question, then save. The confirmation should say that the inquiry was saved locally and the form should clear.
