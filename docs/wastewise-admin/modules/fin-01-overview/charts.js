import { formatPeso } from '../../shared/finance-data.js';
import { element } from '../../shared/tables.js';

// SECTION 01 — Series labels, chart axis format, and SVG helper
export const series = [
  { key: 'revenue', label: 'Revenue', style: 'revenue', amount: row => row.revenue },
  { key: 'cost', label: 'Total costs and expenses', style: 'cost', amount: row => row.costOfSales + row.operatingExpenses },
  { key: 'netIncome', label: 'Net income', style: 'income', amount: row => row.netIncome }
];
const months = new Intl.DateTimeFormat('en-PH', { month: 'short', year: 'numeric', timeZone: 'Asia/Manila' });
const shortPeso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', notation: 'compact', maximumFractionDigits: 1 });
const namespace = 'http://www.w3.org/2000/svg';

function svgElement(name, attributes, value) {
  const node = document.createElementNS(namespace, name);
  Object.entries(attributes).forEach(([key, setting]) => node.setAttribute(key, setting));
  if (value !== undefined) node.textContent = value;
  return node;
}

function scale(values) {
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  const rough = (high - low) / 4 || 100;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map(factor => magnitude * factor).find(value => value >= rough);
  return { step, minimum: Math.floor(low / step) * step, maximum: Math.ceil(high / step) * step || step };
}
// END SECTION 01 — Series labels, chart axis format, and SVG helper

// SECTION 02 — Build a responsive, interactive chart from reported monthly rows
export function drawPerformance(figure, rows) {
  figure.replaceChildren();
  if (!rows.length) {
    figure.append(element('p', 'No performance figures are available for this period.', 'empty-state'));
    return;
  }

  const width = Math.max(230, Math.round(figure.clientWidth));
  const height = Number.parseFloat(getComputedStyle(figure).getPropertyValue('--chart-height')) || 224;
  const left = 59;
  const right = width - 12;
  const bottom = height - 25;
  const top = 19;
  const axis = scale(rows.flatMap(row => series.map(item => item.amount(row))));
  const y = amount => bottom - (amount - axis.minimum) * (bottom - top) / (axis.maximum - axis.minimum);
  const chart = svgElement('svg', { viewBox: '0 0 ' + width + ' ' + height, role: 'group', 'aria-label': 'Revenue, total costs and expenses, and net income in Philippine pesos' });
  const tooltip = element('span', '', 'chart-tooltip');
  tooltip.hidden = true;
  tooltip.setAttribute('aria-hidden', 'true');

  for (let amount = axis.minimum; amount <= axis.maximum; amount += axis.step) {
    const yTick = y(amount);
    chart.append(svgElement('line', {
      x1: left, x2: right, y1: yTick, y2: yTick, class: amount ? 'chart-grid' : 'chart-grid chart-zero'
    }), svgElement('text', {
      x: left - 8, y: yTick + 4, 'text-anchor': 'end', class: 'chart-tick'
    }, shortPeso.format(amount / 100)));
  }

  const groupWidth = (right - left) / rows.length;
  const barWidth = Math.min(44, Math.max(11, groupWidth / 5));
  const gap = Math.min(7, groupWidth / 22);
  rows.forEach((row, index) => {
    const center = left + groupWidth * (index + .5);
    const month = months.format(new Date(row.period + '-01T00:00:00+08:00'));
    chart.append(svgElement('text', { x: center, y: height - 5, 'text-anchor': 'middle', class: 'chart-tick' }, month));
    series.forEach((item, seriesIndex) => {
      const value = item.amount(row);
      const label = month + ' · ' + item.label + ' · ' + formatPeso(value);
      const bar = svgElement('rect', {
        x: center - barWidth / 2 + (seriesIndex - 1) * (barWidth + gap),
        y: Math.min(y(0), y(value)), width: barWidth, height: Math.max(2, Math.abs(y(0) - y(value))),
        rx: 2, class: 'chart-bar series-' + item.style, tabindex: 0, role: 'img', 'aria-label': label,
        'data-series': item.key, 'data-amount': value
      });
      const show = () => { tooltip.textContent = label; tooltip.hidden = false; };
      const hide = () => { tooltip.hidden = true; };
      bar.addEventListener('pointerenter', show);
      bar.addEventListener('pointerleave', () => { if (document.activeElement !== bar) hide(); });
      bar.addEventListener('focus', show);
      bar.addEventListener('blur', hide);
      chart.append(bar);
    });
  });
  figure.append(chart, tooltip);
}
// END SECTION 02 — Build a responsive, interactive chart from reported monthly rows

// SECTION 03 — Horizontal breakdown bars and exact amounts
export function drawBreakdown(container, rows) {
  container.replaceChildren();
  if (!rows.length) {
    container.append(element('p', 'No entries for this period.', 'empty-state'));
    return;
  }

  const maximum = Math.max(1, ...rows.map(row => Math.abs(row.amount)));
  function list(items) {
    const result = element('ul', '', 'breakdown-list');
    items.forEach(row => {
      const item = element('li');
      const line = element('div', '', 'breakdown-label');
      line.append(element('span', row.label), element('span', formatPeso(row.amount)));
      const track = element('div', '', 'breakdown-track');
      track.setAttribute('aria-hidden', 'true');
      const fill = element('span', '', 'breakdown-fill');
      fill.style.width = Math.abs(row.amount) / maximum * 100 + '%';
      track.append(fill);
      item.append(line, track);
      result.append(item);
    });
    return result;
  }

  const displayed = 5;
  container.append(list(rows.slice(0, displayed)));
  if (rows.length > displayed) {
    const details = element('details', '', 'breakdown-more');
    details.append(element('summary', 'Show ' + (rows.length - displayed) + ' more categories'), list(rows.slice(displayed)));
    container.append(details);
  }
}
// END SECTION 03 — Horizontal breakdown bars and exact amounts
