import { filterRows, formatPeso, hasDemoData, isPeriodView, readRecords } from './finance-data.js';
import { connectPeriod } from './report-period.js';

// SECTION 01 — Readable table cells and status indicators
export function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function drawTable(region, title, columns, rows, empty, onToggle) {
  region.replaceChildren();
  const table = element('table');
  const caption = element('caption', title, 'sr-only');
  table.append(caption);
  const header = table.createTHead().insertRow();
  columns.forEach(([, label, type]) => {
    const cell = element('th', label, type === 'peso' ? 'amount' : '');
    cell.scope = 'col';
    header.append(cell);
  });
  const body = table.createTBody();
  rows.forEach(row => {
    const tr = body.insertRow();
    columns.forEach(([key, , type]) => {
      const cell = tr.insertCell();
      if (type === 'status') {
        const status = element('span', row[key], 'status');
        status.dataset.status = String(row[key] ?? '').toLowerCase().replaceAll(' ', '-');
        cell.append(status);
      } else if (type === 'toggle') {
        const button = element('button', row.status === 'Active' ? 'Deactivate' : 'Activate', 'button table-action');
        button.type = 'button';
        button.setAttribute('aria-label', button.textContent + ' ' + row.name);
        button.addEventListener('click', () => onToggle(row));
        cell.append(button);
      } else if (type === 'peso') {
        cell.className = 'amount';
        cell.textContent = formatPeso(row[key]);
      } else {
        cell.textContent = row[key] ?? '—';
      }
    });
  });
  region.append(table);
  if (!rows.length) {
    const message = element('p', empty, 'empty-state');
    message.setAttribute('role', 'status');
    region.append(message);
  }
}
// END SECTION 01 — Readable table cells and status indicators

// SECTION 02 — Filter, paginate, and display records
export function connectModuleTable(page, views, initialViewKey) {
  const form = page.querySelector('[data-table-filters]');
  const search = form.elements.search;
  const status = form.elements.status;
  const get = name => page.querySelector('[data-' + name + ']');
  const switcher = get('view-switcher');
  const tableRegion = get('table-region');
  const periodForm = get('table-period');
  const pagination = get('pagination');
  const pageSize = get('page-size');
  const previous = get('page-previous');
  const next = get('page-next');
  let currentPage = 1;
  let view = views[0];

  function render() {
    const records = view.rows ?? readRecords(view.key);
    const columns = view.columns.map(([key]) => ({ key }));
    const filters = { query: search.value, status: status.value };
    const rows = filterRows(records, columns, filters);
    const filtering = Boolean(search.value.trim() || status.value);
    const size = Number(pageSize.value);
    const pages = Math.max(1, Math.ceil(rows.length / size));
    currentPage = Math.min(currentPage, pages);
    const start = (currentPage - 1) * size;
    const visible = rows.slice(start, start + size);
    const empty = records.length || filtering ? 'No records match the current filters.' : view.empty;

    drawTable(tableRegion, view.title, view.columns, visible, empty, row => {
      row.status = row.status === 'Active' ? 'Inactive' : 'Active';
      render();
      const updated = Array.from(tableRegion.querySelectorAll('button'))
        .find(candidate => candidate.getAttribute('aria-label').endsWith(' ' + row.name));
      (updated ?? search).focus();
    });
    tableRegion.scrollTop = 0;
    get('table-feedback').textContent = view.rows
      ? rows.length + ' demo categories · changes reset on refresh'
      : (hasDemoData() || filtering ? rows.length + ' demo records' : 'Load Demo Data to see fictional records');
    pagination.hidden = rows.length <= 10 && pageSize.value === '10';
    get('page-info').textContent = rows.length
      ? (start + 1) + '–' + (start + visible.length) + ' of ' + rows.length + ' · Page ' + currentPage + ' of ' + pages
      : 'No records to display';
    previous.disabled = currentPage <= 1;
    next.disabled = currentPage >= pages;
  }

  function resetPage() {
    currentPage = 1;
    render();
  }

  function selectView(newView) {
    view = newView;
    get('view-title').textContent = view.title;
    periodForm.hidden = !isPeriodView(view.key);
    status.replaceChildren(new Option('All statuses', ''));
    (view.statuses ?? []).forEach(label => status.add(new Option(label, label)));
    status.parentElement.hidden = !view.statuses?.length;
    switcher.querySelectorAll('button').forEach((button, index) => {
      button.setAttribute('aria-pressed', String(views[index] === view));
    });
    resetPage();
  }

  switcher.hidden = views.length < 2;
  views.forEach(option => {
    const button = element('button', option.title, 'button');
    button.type = 'button';
    button.addEventListener('click', () => selectView(option));
    switcher.append(button);
  });
  form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', resetPage);
  status.addEventListener('change', resetPage);
  pageSize.addEventListener('change', resetPage);
  previous.addEventListener('click', () => { currentPage--; render(); });
  next.addEventListener('click', () => { currentPage++; render(); });
  form.querySelector('[data-clear]').addEventListener('click', () => {
    form.reset();
    resetPage();
    search.focus();
  });
  selectView(views.find(option => option.key === initialViewKey) ?? views[0]);
  connectPeriod(periodForm, resetPage);
}
// END SECTION 02 — Filter, paginate, and display records
