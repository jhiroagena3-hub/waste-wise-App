// SECTION 01 — Reusable outline icons
// Path coordinates are drawn in a 24 by 24 box. Icons accompany readable labels.
const paths = {
  leaf: 'M20 4c-7 0-13 2-13 9a5 5 0 0 0 5 5c7 0 9-6 8-14ZM4 20c3-4 6-7 10-9',
  menu: 'M4 6h16M4 12h16M4 18h16',
  home: 'm3 11 9-8 9 8M5 10v10h14V10m-10 10v-6h6v6',
  operations: 'M4 6h16v13H4zM8 6V4h8v2M4 11h16m-10 0v2h4v-2',
  community: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10 10v-2a4 4 0 0 0-3-4m0-10a3 3 0 0 1 0 6',
  machines: 'M4 7h16v12H4zM8 7V4h8v3M7 19v2m10-2v2M8 11h3v4H8zm7 2h2',
  inventory: 'm12 3 9 5v8l-9 5-9-5V8l9-5Zm-9 5 9 5 9-5m-9 5v8M8 5l8 5',
  finance: 'M3 6h18v13H3zM3 10h18m-5 5h2M7 15h3',
  analytics: 'M4 4v16h16M8 16v-4m4 4V8m4 8v-6m4 6V5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8v-2c0-2 3-4 7-4s7 2 7 4v2',
  verify: 'M12 3 4 6v5c0 5 3 8 8 11 5-3 8-6 8-11V6l-8-3Zm-3 9 2 2 4-4',
  roles: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
  audit: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7',
  settings: 'M4 6h16M4 12h16M4 18h16M9 4v4m6 2v4m-4 2v4',
  exit: 'M11 4H5v16h6m3-12 4 4-4 4m-5-4h10',
  calendar: 'M4 6h16v15H4zM8 3v6m8-6v6M4 11h16m-11 4h2m3 0h2',
  revenue: 'M4 18v-5m5 5v-8m5 8V7m5 11V4',
  costs: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6',
  income: 'M4 19h16M5 15l5-5 4 3 5-7m-4 0h4v4',
  search: 'M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'
};
const namespace = 'http://www.w3.org/2000/svg';

export function icon(name) {
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.classList.add('ui-icon');
  const path = document.createElementNS(namespace, 'path');
  path.setAttribute('d', paths[name] ?? paths.audit);
  svg.append(path);
  return svg;
}

export function addIcons(container) {
  container.querySelectorAll('[data-icon]').forEach(holder => {
    holder.append(icon(holder.dataset.icon));
  });
}
// END SECTION 01 — Reusable outline icons
