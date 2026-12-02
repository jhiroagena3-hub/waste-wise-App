import { cashCodes } from './demo-accounts.js';
import { lastDay, segments } from './demo-config.js';
import { isPosted, journalId } from './demo-seeder.js';

// SECTION 01 — Amounts and reporting periods
export const sum = (rows, amount) => rows.reduce((total, row) => total + amount(row), 0);
export const signed = line => line.debit - line.credit;
export const inPeriod = (date, { from = '', to = '' } = {}) => (!from || date >= from) && (!to || date <= to);
export const posted = demo => demo.transactions.filter(isPosted);
export const linesFor = (demo, period) => posted(demo).filter(tx => inPeriod(tx.date, period))
  .flatMap(tx => tx.lines.map(line => ({ ...line, tx })));

export function accountNet(lines, account) {
  return sum(lines.filter(line => line.account === account), signed);
}

export function lineClass(line) {
  return line.account[0];
}
// END SECTION 01 — Amounts and reporting periods

// SECTION 02 — Operating results and segment reporting
export function operatingResults(lines) {
  const total = number => sum(lines.filter(line => lineClass(line) === number), signed);
  const revenue = sum(lines.filter(line => lineClass(line) === '4'), line => line.credit - line.debit);
  const costOfSales = total('5');
  const operatingExpenses = total('6');
  const grossProfit = revenue - costOfSales;
  const operatingProfit = grossProfit - operatingExpenses;
  return { revenue, costOfSales, grossProfit, operatingExpenses, operatingProfit, netIncome: operatingProfit - total('7') };
}

export function segmentResults(demo, period) {
  const lines = linesFor(demo, period);
  return Object.entries(segments).map(([key, activity]) => {
    const totals = operatingResults(lines.filter(line => (line.segment ?? line.tx.segment) === key));
    return {
      ...totals, activity, directCosts: totals.costOfSales,
      date: periodLabel(period),
      margin: totals.revenue ? (totals.operatingProfit / totals.revenue * 100).toFixed(1) + '%' : '—'
    };
  });
}

function periodLabel({ from, to }) {
  return (from || 'Opening') + ' to ' + (to || lastDay);
}

export function revenueActivities(demo, period) {
  return groupLines(linesFor(demo, period).filter(line => lineClass(line) === '4'),
    line => line.tx.activity, (label, items) => ({
      label, category: label, activity: segments[items[0].tx.segment], date: periodLabel(period),
      revenue: -sum(items, signed), amount: -sum(items, signed)
    }));
}

function groupLines(lines, readKey, makeRow) {
  const groups = new Map();
  lines.forEach(line => {
    const key = readKey(line);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(line);
  });
  return Array.from(groups, ([key, items]) => makeRow(key, items));
}

export function expenseCategories(demo, period) {
  const expenses = new Map(demo.expenses.map(expense => [expense.id, expense.category]));
  const accounts = new Map(demo.accounts.map(account => [account.code, account.name]));
  const sourceLines = linesFor(demo, period).filter(line => ['5','6'].includes(lineClass(line)));
  return groupLines(sourceLines, line => {
    const category = expenses.get(line.tx.sourceId) ?? accounts.get(line.account);
    return [category, segments[line.segment ?? line.tx.segment], lineClass(line)].join('|');
  }, (key, items) => {
    const [category, activity, accountClass] = key.split('|');
    return { label: category, category, activity, amount: sum(items, signed), costClass: accountClass === '5' ? 'Cost of sales' : 'Operating expenses' };
  }).filter(row => row.amount);
}
// END SECTION 02 — Operating results and segment reporting

// SECTION 03 — Statements from the same posted journal
export function balanceSheet(demo, to = lastDay) {
  const lines = linesFor(demo, { to });
  const rows = demo.accounts.filter(account => !account.heading && ['1','2','3'].includes(account.code[0]))
    .map(account => ({ account: account.name, date: to, amount: accountNet(lines, account.code) * (account.code[0] === '1' ? 1 : -1), group: account.code[0] }));
  rows.push({ account: 'Cumulative demonstration earnings', date: to, amount: operatingResults(lines).netIncome, group: '3' });
  const assets = sum(rows.filter(row => row.group === '1'), row => row.amount);
  const liabilities = sum(rows.filter(row => row.group === '2'), row => row.amount);
  const equity = sum(rows.filter(row => row.group === '3'), row => row.amount);
  return {
    assets, liabilities, equity,
    rows: [...rows, { account: 'Total assets', date: to, amount: assets },
      { account: 'Total liabilities and equity', date: to, amount: liabilities + equity }]
  };
}

export function cashAccounts(demo, { from = '', to = lastDay } = {}) {
  const entries = linesFor(demo, { to });
  return demo.accounts.filter(account => account.cash).map(account => {
    const lines = entries.filter(line => line.account === account.code);
    const opening = from ? sum(lines.filter(line => line.tx.date < from), signed) : 0;
    const movements = lines.filter(line => !from || line.tx.date >= from);
    return {
      id: account.code, name: account.name, type: account.name, opening,
      receipts: sum(movements, line => line.debit), disbursements: sum(movements, line => line.credit),
      balance: sum(lines, signed), date: to
    };
  });
}

export function cashFlow(demo, period) {
  const within = linesFor(demo, period).filter(line => cashCodes.includes(line.account));
  const opening = period.from ? sum(linesFor(demo, { to: period.from })
    .filter(line => line.tx.date < period.from && cashCodes.includes(line.account)), signed) : 0;
  const closing = sum(cashAccounts(demo, { to: period.to || lastDay }), row => row.balance);
  const movements = ['Operating', 'Investing', 'Financing'].map(section => ({
    section, line: 'Net ' + section.toLowerCase() + ' cash movement', period: periodLabel(period),
    amount: sum(within.filter(line => line.tx.cashFlow === section), signed)
  }));
  return {
    opening, movements, closing,
    rows: [
      { section: 'Opening', line: 'Opening cash', period: periodLabel(period), amount: opening },
      ...movements,
      { section: 'Closing', line: 'Closing cash', period: periodLabel(period), amount: closing }
    ]
  };
}

export function incomeStatement(demo, period) {
  const totals = operatingResults(linesFor(demo, period));
  return [
    ['Revenue', 'revenue'], ['Cost of sales', 'costOfSales'], ['Gross profit', 'grossProfit'],
    ['Operating expenses', 'operatingExpenses'], ['Operating profit', 'operatingProfit'], ['Net income', 'netIncome']
  ].map(([line, key]) => ({ line, period: periodLabel(period), amount: totals[key] }));
}

export function trialBalance(demo, to) {
  const lines = linesFor(demo, { to });
  const rows = demo.accounts.filter(account => !account.heading).map(account => {
    const net = accountNet(lines, account.code);
    return { code: account.code, account: account.name, debit: Math.max(0, net), credit: Math.max(0, -net) };
  });
  return [...rows, { code: 'Total', account: 'Total balances', debit: sum(rows, row => row.debit), credit: sum(rows, row => row.credit) }];
}

export function generalLedger(demo, period) {
  const openings = new Map();
  const names = new Map(demo.accounts.map(account => [account.code, account.name]));
  const entries = linesFor(demo, { to: period.to });
  return entries.flatMap(line => {
    const balance = (openings.get(line.account) ?? 0) + signed(line);
    openings.set(line.account, balance);
    if (period.from && line.tx.date < period.from) return [];
    return [{
      date: line.tx.date, account: names.get(line.account), journalId: journalId(line.tx),
      debit: line.debit, credit: line.credit, balance
    }];
  });
}
// END SECTION 03 — Statements from the same posted journal
