import { demoState } from '../demo-data/demo-storage.js';
import { demoOverview, demoRows, periodViews } from '../demo-data/demo-reports.js';
import { readPeriod } from './report-period.js';

// SECTION 01 — Shared statuses and PHP formatting
export const transactionStatuses = ['Draft', 'Pending Approval', 'Approved', 'Posted', 'Reversed'];
const currency = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });

export function formatPeso(centavos) {
  return Number.isSafeInteger(centavos) ? currency.format((centavos || 0) / 100) : '—';
}
// END SECTION 01 — Shared statuses and PHP formatting

// SECTION 02 — Read-only demo data interface
// An unavailable balance is null. A real, confirmed zero is stored as the number 0.
export function readOverview({ from = '', to = '' } = {}) {
  const { dataset } = demoState();
  if (dataset) return demoOverview(dataset, { from, to });
  return {
    period: { from, to },
    amounts: {},
    byActivity: [],
    byExpenseCategory: [],
    monthly: [],
    recent: []
  };
}

export function readRecords(key) {
  const { dataset } = demoState();
  return dataset ? demoRows(dataset, key, readPeriod()) : [];
}

export const hasDemoData = () => Boolean(demoState().dataset);
export const isPeriodView = key => periodViews.has(key);
// END SECTION 02 — Read-only demo data interface

// SECTION 03 — Browser-only filtering of displayed rows
export function filterRows(rows, columns, { query = '', status = '' } = {}) {
  const keyword = query.trim().toLowerCase();
  return rows.filter(row => {
    if (status && row.status !== status) return false;
    return !keyword || columns.some(column => String(row[column.key] ?? '').toLowerCase().includes(keyword));
  });
}
// END SECTION 03 — Browser-only filtering of displayed rows

