import { execFileSync } from 'node:child_process';
import { lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { financeModules } from './wastewise-admin/shared/module-list.js';

// SECTION 01 — Publishing locations and approved demo assets
const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'docs');
const publicEntry = 'ecoscan-starter/index.html';
const adminEntry = 'wastewise-admin/index.html';
const demoImages = [
  'demo-content/clean-walkway.jpg',
  'demo-content/smartsort-concept.jpg',
  'demo-reports/food-waste.jpg',
  'demo-reports/mixed-waste.jpg',
  'demo-reports/recyclables.jpg'
];
// END SECTION 01 — Publishing locations and approved demo assets

// SECTION 02 — Collect the published app files
const files = new Map();

function include(path) {
  if (files.has(path)) return;
  const source = join(root, path);
  if (!lstatSync(source).isFile()) throw new Error('Expected a regular source file: ' + path);
  files.set(path, readFileSync(source));
}

function includePublicFile(path) {
  if (files.has(path)) return;
  include(path);
  const extension = posix.extname(path);
  const text = files.get(path).toString('utf8');
  // The generated page lists its runtime scripts and stylesheet. CSS imports are relative to their own file.
  const references = extension === '.html'
    ? text.matchAll(/<(?:script|link|img)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/gi)
    : text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/gi);
  for (const [, reference] of references) {
    if (reference.startsWith('https:') || reference.startsWith('data:')) continue;
    const target = posix.normalize(posix.join(posix.dirname(path), reference));
    if (reference.startsWith('/') || !target.startsWith('ecoscan-starter/')) {
      throw new Error('Expected a relative public asset path: ' + reference);
    }
    if (/\.(html|css)$/.test(target)) includePublicFile(target);
    else include(target);
  }
}

execFileSync(process.execPath, ['ecoscan-starter/build.js'], { cwd: root, stdio: 'inherit' });
includePublicFile(publicEntry);
demoImages.forEach(image => include('ecoscan-starter/assets/' + image));

include(adminEntry);
const adminRuntime = {
  shared: [
    'admin-navigation.js', 'demo-controls.js', 'finance-data.js', 'icons.js', 'module-list.js',
    'report-period.js', 'shell.css', 'table.css', 'table.html', 'tables.js', 'workspace.css', 'workspace.js'
  ],
  'demo-data': [
    'demo-accounts.js', 'demo-assets-stock.js', 'demo-config.js', 'demo-costs.js', 'demo-funding.js',
    'demo-ledger.js', 'demo-reports.js', 'demo-sales.js', 'demo-seeder.js', 'demo-storage.js',
    'demo-subledgers.js', 'demo-validator.js'
  ]
};
for (const [folder, names] of Object.entries(adminRuntime)) {
  names.forEach(name => include('wastewise-admin/' + folder + '/' + name));
}
for (const { directory } of financeModules.values()) {
  ['module.html', 'module.css', 'module.js'].forEach(name => include('wastewise-admin/modules/' + directory + '/' + name));
}
include('wastewise-admin/modules/fin-01-overview/charts.js');
// END SECTION 02 — Collect the published app files

// SECTION 03 — Add the site entry and the public demo notice
const marker = '      <nav class="breadcrumb" aria-label="Breadcrumb"><ol data-breadcrumb></ol></nav>';
const notice = '      <p class="filter-feedback" style="margin-bottom: 10px"><strong>Unsecured demonstration environment.</strong> Use fictional data only.</p>';
const adminHtml = files.get(adminEntry).toString('utf8');
if (!adminHtml.includes(marker)) throw new Error('The Admin notice placement changed. Update prepare-pages.mjs.');
files.set(adminEntry, adminHtml.replace(marker, marker + '\n' + notice));

files.set('index.html', `<!doctype html>
<html lang="en">
<head>
  <!-- SECTION 01 — Open public ECOScan from the site root -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="refresh" content="0; url=./ecoscan-starter/index.html">
  <title>ECOScan by Wastewise</title>
  <!-- END SECTION 01 — Open public ECOScan from the site root -->
</head>
<body>
  <!-- SECTION 02 — Link for browsers that skip automatic redirects -->
  <p><a href="./ecoscan-starter/index.html">Open ECOScan by Wastewise</a></p>
  <!-- END SECTION 02 — Link for browsers that skip automatic redirects -->
</body>
</html>
`);
files.set('.nojekyll', '');
// END SECTION 03 — Add the site entry and the public demo notice

// SECTION 04 — Refresh the deployment folder without removing other files
// If a file was added manually or a runtime file was retired, stop so the owner can review it.
function checkOutput(directory, prefix = '') {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    if (entry.isDirectory() && Array.from(files.keys()).some(path => path.startsWith(relative + '/'))) {
      checkOutput(join(directory, entry.name), relative + '/');
    } else if (!entry.isFile() || !files.has(relative)) {
      throw new Error('Unexpected deployment file or folder. Move it outside docs/ before rebuilding: ' + relative);
    }
  }
}

mkdirSync(output, { recursive: true });
if (!lstatSync(output).isDirectory()) throw new Error('docs/ must be a regular directory.');
checkOutput(output);
for (const [path, contents] of files) {
  const destination = join(output, path);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, contents);
}
console.log('Prepared ' + files.size + ' files in docs/.');
// END SECTION 04 — Refresh the deployment folder without removing other files
