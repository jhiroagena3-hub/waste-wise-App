# ECOScan by Wastewise

## Development rules

- The project owner rates their programming knowledge 2/10. Explain technical terms in plain language.
- Keep the source code beginner-friendly and easy to edit.
- Use simple HTML, CSS, and JavaScript.
- Organize features into clearly named files that are easy to find and understand.
- Add clear comments to important sections. Explain why the code works that way when it helps a beginner.
- Preserve existing features unless the project owner instructs otherwise.
- Before major changes, explain what you propose, which files would change, and why. Get approval before making major structural changes.
- Avoid unnecessary dependencies and frameworks.
- After implementation, explain all changes in plain language, including which files changed and why.
- Provide step-by-step testing instructions and describe the expected results.
- Get permission before deleting any existing data or files.

## Modular source standards

- Keep `ecoscan-starter/index.html` as the entry point. Edit source HTML in `shared/` or `modules/` and run `node ecoscan-starter/build.js` from the project root to regenerate it.
- Give each module its own HTML, CSS, JavaScript, and README. Keep reusable header, sidebar, navigation, styles, and functions in `shared/`. Put shared images and icons in `assets/`.
- Number the sections in each HTML, CSS, and JavaScript file. Use a descriptive title and matching opening and closing comments. Use descriptive names for CSS classes, variables, and functions.
- Put frequently edited settings near the top of the file that owns them. Explain what theme values, layout dimensions, labels, and sample data control.
- Scope each module's CSS to its own section. Keep module logic separate and connect modules through the entry script when needed.
- Preserve the visual design, features, browser storage keys, and stored data during restructuring. Create a backup before major structural changes and update all affected references.
- Test the affected workflows through the main entry point. After cross-module changes, test navigation, forms, posting, reactions, comments, persistence, and responsive layouts.
- Keep the master README and each affected module README current. Include where to edit, how to preview, and what to expect when testing.

## Waste report camera evidence

- Require an accepted photo from the shared in-app camera, a description, a waste category, and a confirmed location before publishing a new waste report. Keep gallery access, external file uploads, image paste, and file drops out of the reporting form.
- Request camera access only on an explicit user action, request video only for the live preview, and stop tracks on capture or dismissal. Keep GPS permission separate and retain the distinction between confirmed GPS and manually selected locations.
- Preserve all existing posts, uploaded images, and legacy reports. Treat camera evidence as browser-local evidence and keep the report status separate from verification.
