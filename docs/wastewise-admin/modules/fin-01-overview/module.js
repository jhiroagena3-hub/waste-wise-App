import { defaultPeriod, monthPeriod } from '../../demo-data/demo-config.js';
import { formatPeso, readOverview } from '../../shared/finance-data.js';
import { icon } from '../../shared/icons.js';
import { connectPeriod } from '../../shared/report-period.js';
import { drawTable, element } from '../../shared/tables.js';
import { drawBreakdown, drawPerformance, series } from './charts.js';

// SECTION 01 — Dashboard labels and demo date shortcuts
const primary = [
  ['revenue', 'Revenue', 'revenue'], ['totalCosts', 'Total costs and expenses', 'costs'],
  ['netIncome', 'Net income', 'income'], ['cash', 'Available cash', 'finance']
];
const detailed = [
  ['costOfSales', 'Cost of sales'], ['grossProfit', 'Gross profit'],
  ['operatingExpenses', 'Operating expenses'], ['operatingProfit', 'Operating profit']
];
const balances = [
  ['receivable', 'Accounts receivable', '#fin-06'], ['payable', 'Accounts payable', '#fin-07']
];
const recent = [
  ['date', 'Date'], ['description', 'Description'], ['type', 'Transaction type'],
  ['amount', 'Amount', 'peso'], ['status', 'Status', 'status']
];
const anchor = new Date(defaultPeriod.from + 'T00:00:00Z');
anchor.setUTCMonth(anchor.getUTCMonth() - 1);
const presets = { current: defaultPeriod, previous: monthPeriod(anchor.toISOString().slice(0, 7)), all: { from: '', to: '' } };
const monthLabel = new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric', timeZone: 'Asia/Manila' });
// END SECTION 01 — Dashboard labels and demo date shortcuts

// SECTION 02 — Render cards, breakdowns, and recent posted records
export function connect(page) {
  const get = name => page.querySelector('[data-' + name + ']');
  const periodMenu = get('period-menu');
  const form = get('period-filter');
  const figure = get('monthly');
  let chartRows = [];
  let lastWidth = 0;

  get('performance-legend').replaceChildren(...series.map(item => {
    const label = element('li', '', 'series-' + item.style);
    label.append(element('span'), document.createTextNode(item.label));
    return label;
  }));

  function drawMetrics(amounts) {
    get('performance').replaceChildren(...primary.map(([key, label, iconName]) => {
      const card = element('article', '', 'metric');
      const copy = element('div');
      const marker = element('span', '', 'metric-icon');
      const amount = amounts[key];
      const value = element('strong', formatPeso(amount), 'metric-value');
      if (!Number.isSafeInteger(amount)) value.setAttribute('aria-label', 'Unavailable');
      if (amount < 0) value.classList.add('is-negative');
      if (key === 'netIncome' && amount > 0) value.classList.add('is-positive');
      copy.append(element('p', label, 'metric-label'), value);
      marker.append(icon(iconName));
      card.append(copy, marker);
      return card;
    }));
  }

  function render(period) {
    const report = readOverview(period);
    const { costOfSales, operatingExpenses } = report.amounts;
    const totalCosts = Number.isSafeInteger(costOfSales) && Number.isSafeInteger(operatingExpenses)
      ? costOfSales + operatingExpenses : null;
    drawMetrics({ ...report.amounts, totalCosts });
    get('detail').replaceChildren(...detailed.map(([key, label]) => {
      const row = element('div');
      row.append(element('dt', label), element('dd', formatPeso(report.amounts[key])));
      return row;
    }));
    get('balances').replaceChildren(...balances.map(([key, label, href]) => {
      const row = element('div', '', 'balance-row');
      const link = element('a', label, 'text-link');
      link.href = href;
      row.append(link, element('strong', formatPeso(report.amounts[key])));
      return row;
    }));

    get('revenue-total').textContent = formatPeso(report.amounts.revenue);
    get('expense-total').textContent = formatPeso(totalCosts);
    drawBreakdown(get('activity'), report.byActivity);
    drawBreakdown(get('expenses'), report.byExpenseCategory);
    chartRows = report.monthly;
    lastWidth = figure.clientWidth;
    drawPerformance(figure, chartRows);
    drawTable(get('recent'), 'Recent posted transactions', recent, report.recent, 'No posted transactions for this period.');
    const matchingMonth = [presets.current, presets.previous].find(preset => preset.from === period.from && preset.to === period.to);
    get('active-period').textContent = matchingMonth
      ? monthLabel.format(new Date(period.from + 'T00:00:00+08:00'))
      : get('period-feedback').textContent;
  }
  // END SECTION 02 — Render cards, breakdowns, and recent posted records

  // SECTION 03 — Compact date menu and responsive chart updates
  const periodControl = connectPeriod(form, render);
  const custom = get('custom-period');
  [['current', 'Current month'], ['previous', 'Previous month']].forEach(([key, label]) => {
    const month = monthLabel.format(new Date(presets[key].from + 'T00:00:00+08:00'));
    periodMenu.querySelector('[data-preset="' + key + '"]').textContent = label + ' · ' + month;
  });
  function closeMenu() {
    periodMenu.open = false;
    periodMenu.querySelector('summary').focus();
  }
  periodMenu.querySelectorAll('[data-preset]').forEach(button => button.addEventListener('click', () => {
    periodControl.apply(presets[button.dataset.preset]);
    closeMenu();
  }));
  custom.addEventListener('click', () => {
    form.hidden = !form.hidden;
    custom.setAttribute('aria-expanded', String(!form.hidden));
    if (!form.hidden) form.elements.startDate.focus();
  });
  form.addEventListener('submit', () => {
    if (!get('period-feedback').classList.contains('is-error')) closeMenu();
  });
  periodMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && periodMenu.open) closeMenu();
  });
  periodMenu.addEventListener('focusout', event => {
    if (event.relatedTarget && !periodMenu.contains(event.relatedTarget)) periodMenu.open = false;
  });
  const observer = new ResizeObserver(() => {
    if (figure.clientWidth === lastWidth) return;
    lastWidth = figure.clientWidth;
    drawPerformance(figure, chartRows);
  });
  observer.observe(figure);
  return () => observer.disconnect();
  // END SECTION 03 — Compact date menu and responsive chart updates
}
