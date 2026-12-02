import { lastDay, months, timeZone } from './demo-config.js';
import { isPosted, journalId } from './demo-seeder.js';
import { accountNet, balanceSheet, cashAccounts, cashFlow, expenseCategories, generalLedger, incomeStatement,
  inPeriod, linesFor, operatingResults, posted, revenueActivities, segmentResults, sum, trialBalance } from './demo-ledger.js';
import { agingRows, assetRows, billRows, depreciationRows, fundingRows, inventoryRows, invoiceRows, partyName } from './demo-subledgers.js';

// SECTION 01 — Dashboard amounts and breakdowns
export function demoOverview(demo, { from = '', to = '' } = {}) {
  const period = { from, to };
  const through = to || lastDay;
  const entries = linesFor(demo, { to: through });
  const monthly = months.filter(month => (!from || month >= from.slice(0, 7)) && (!to || month <= to.slice(0, 7)))
    .map(month => ({ period: month, ...operatingResults(linesFor(demo, period).filter(line => line.tx.date.startsWith(month))) }));
  const byExpenseCategory = new Map();
  expenseCategories(demo, period).forEach(row => {
    byExpenseCategory.set(row.category, (byExpenseCategory.get(row.category) ?? 0) + row.amount);
  });
  return {
    period,
    amounts: {
      ...operatingResults(linesFor(demo, period)),
      cash: sum(cashAccounts(demo, { to: through }), row => row.balance),
      receivable: accountNet(entries, '1100'),
      payable: -accountNet(entries, '2100')
    },
    byActivity: revenueActivities(demo, period).sort((a, b) => b.amount - a.amount),
    byExpenseCategory: Array.from(byExpenseCategory, ([label, amount]) => ({ label, amount })).sort((a, b) => b.amount - a.amount),
    monthly,
    recent: posted(demo).filter(tx => inPeriod(tx.date, period)).slice(-8).reverse()
  };
}
// END SECTION 01 — Dashboard amounts and breakdowns

// SECTION 02 — Adapt the records to the existing module tables
const timeLabel = new Intl.DateTimeFormat('en-PH', {
  dateStyle: 'medium', timeStyle: 'short', timeZone
});
const newest = (a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id);

export const periodViews = new Set([
  'cash-bank', 'reconciliations', 'receivables', 'receivables-aging', 'payables', 'payables-aging',
  'depreciation', 'assets', 'inventory-valuation', 'inventory-movements', 'fund-utilization', 'funding-use-details', 'expense-breakdown',
  'activity-profitability', 'activity-revenue', 'income-statement', 'balance-sheet', 'cash-flow',
  'trial-balance', 'general-ledger'
]);

export function demoRows(demo, key, period) {
  const to = period.to || lastDay;
  const names = new Map(demo.accounts.map(account => [account.code, account.name]));
  const transactions = new Map(demo.transactions.map(transaction => [transaction.id, transaction]));
  const documents = records => new Map(records.map(record => [record.id, record]));
  const withProject = row => ({ ...row, project: demo.projects.find(item => item.id === row.projectId)?.name });
  const views = {
    transactions: () => demo.transactions.map(tx => ({
      ...tx, source: tx.sourceModule + ' · ' + tx.sourceId, demo: 'Demo',
      accounts: [...new Set([...tx.lines.map(line => line.account), ...(tx.proposedAccounts ?? [])])].join(', ')
    })).sort(newest),
    invoices: () => invoiceRows(demo).sort(newest),
    'invoice-lines': () => invoiceRows(demo).flatMap(row => row.lineItems.map(line => ({
      ...line, invoiceId: row.id, customer: row.customer, amount: line.quantity * line.unitPrice
    }))),
    'customer-payments': () => {
      const invoices = documents(demo.invoices);
      return demo.customerPayments.map(payment => ({
        ...payment, customer: partyName(demo.customers, invoices.get(payment.invoiceId).customerId),
        paymentMethod: transactions.get(payment.transactionId).paymentMethod
      })).sort(newest);
    },
    expenses: () => demo.expenses.map(expense => ({
      ...expense, supplier: partyName(demo.suppliers, expense.supplierId), status: transactions.get(expense.transactionId).status,
      costClass: expense.account.startsWith('5') ? 'Direct production or service cost' : 'Operating expenses'
    })).sort(newest),
    'expense-breakdown': () => expenseCategories(demo, period),
    'cash-bank': () => cashAccounts(demo, { ...period, to }),
    reconciliations: () => demo.cashStatement.filter(row => inPeriod(row.date, period)).map(row => {
      const tx = transactions.get(row.transactionId);
      const line = tx?.lines[row.lineNumber - 1];
      const matching = line?.account === row.account;
      return {
        ...row, accountId: row.account, statementId: row.id,
        matchedEntryId: matching ? journalId(tx) : '—',
        difference: matching ? row.movement - (line.debit - line.credit) : null,
        reviewer: 'Demo finance team'
      };
    }).sort(newest),
    receivables: () => invoiceRows(demo, to).filter(row => row.outstanding > 0).sort(newest),
    'receivables-aging': () => agingRows(invoiceRows(demo, to), 'customer'),
    payables: () => billRows(demo, to).filter(row => row.outstanding > 0).sort(newest),
    'payables-aging': () => agingRows(billRows(demo, to), 'supplier'),
    'supplier-payments': () => {
      const bills = documents(demo.bills);
      return demo.supplierPayments.map(payment => ({
        ...payment, supplier: partyName(demo.suppliers, bills.get(payment.billId).supplierId),
        paymentMethod: transactions.get(payment.transactionId).paymentMethod
      })).sort(newest);
    },
    assets: () => assetRows(demo, to),
    depreciation: () => depreciationRows(demo, period),
    'inventory-valuation': () => inventoryRows(demo, { ...period, to }),
    'inventory-movements': () => demo.inventoryMoves.filter(move => inPeriod(move.date, period)).map(move => ({
      ...move, item: demo.stockItems.find(item => item.id === move.itemId).item
    })).sort(newest),
    funding: () => fundingRows(demo).map(withProject).sort(newest),
    'fund-utilization': () => fundingRows(demo, to).filter(row => row.remaining !== null).map(withProject),
    'funding-use-details': () => [
      ...demo.fundingPayments.map(row => ({ ...row, kind: 'Restricted payout' })),
      ...demo.fundingAllocations.map(row => ({ ...row, kind: 'Unrestricted allocation' }))
    ].filter(row => inPeriod(row.date, period)).sort(newest),
    'activity-profitability': () => segmentResults(demo, period),
    'activity-revenue': () => revenueActivities(demo, period),
    'chart-of-accounts': () => demo.accounts,
    journals: () => demo.transactions.filter(isPosted).map(tx => ({
      id: journalId(tx), date: tx.date, periodId: tx.date.slice(0, 7),
      debits: sum(tx.lines, line => line.debit), credits: sum(tx.lines, line => line.credit),
      reversalOf: tx.reversalOf ? journalId(transactions.get(tx.reversalOf)) : null, status: tx.status, transactionId: tx.id
    })).sort(newest),
    'journal-lines': () => posted(demo).flatMap(tx => tx.lines.map((line, index) => ({
      journalId: journalId(tx), lineId: journalId(tx) + '-' + (index + 1), account: line.account + ' · ' + names.get(line.account),
      debit: line.debit, credit: line.credit, source: line.reference || tx.sourceId
    }))),
    'income-statement': () => incomeStatement(demo, period),
    'balance-sheet': () => balanceSheet(demo, to).rows,
    'cash-flow': () => cashFlow(demo, period).rows,
    'trial-balance': () => trialBalance(demo, to),
    'general-ledger': () => generalLedger(demo, period),
    audit: () => demo.audit.map(row => ({ ...row, date: timeLabel.format(new Date(row.date)) }))
  };
  return Object.hasOwn(views, key) ? views[key]() : [];
}
// END SECTION 02 — Adapt the records to the existing module tables
