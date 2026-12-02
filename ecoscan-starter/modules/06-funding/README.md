# 06 Donations and Funding

| File | Where to edit |
| --- | --- |
| `funding.html` | Section 02 contains the example campaign, support types, amount in PHP, and pledge form. |
| `funding.css` | Section 01 sets the maximum width of the campaign card. |
| `funding.js` | Section 01 connects the pledge form to the browser-saving function in `shared/helpers.js`. |

After HTML edits, run `node ecoscan-starter/build.js` from the project root. In **Support a project**, enter a sample name and an amount of 0, then try to save. The form should reject it. Try 25.50 PHP and check for the local confirmation. This form collects demo pledges only.
