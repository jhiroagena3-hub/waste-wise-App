import { cashCodes } from './demo-accounts.js';
import { demoVersion, lastDay, monthPeriod, months } from './demo-config.js';
import { isPosted } from './demo-seeder.js';
import { accountNet, balanceSheet, cashAccounts, cashFlow, expenseCategories, linesFor, operatingResults,
  posted, revenueActivities, segmentResults, signed, sum, trialBalance } from './demo-ledger.js';
import { assetRows, billRows, fundingRows, inventoryRows, invoiceRows, invoiceTotal } from './demo-subledgers.js';

// SECTION 01 — Small checks used throughout
const money = value => Number.isSafeInteger(value) && value >= 0;
const positive = value => money(value) && value > 0;
const unique = keys => keys.length === new Set(keys).size;
const net = (transaction, code) => accountNet(transaction.lines, code);
const sourceCollections = {
  invoice: 'invoices', 'customer-payment': 'customerPayments', bill: 'bills', 'supplier-payment': 'supplierPayments',
  expense: 'expenses', asset: 'assets', depreciation: 'depreciationRuns', 'inventory-batch': 'inventoryBatches',
  funding: 'funding', 'funding-payment': 'fundingPayments', other: 'otherSources'
};
const recordLists = [
  'transactions', ...new Set(Object.values(sourceCollections)), 'stockItems', 'inventoryMoves',
  'cashStatement', 'audit', 'projects', 'fundingAllocations'
];
const fundingAccounts = {
  'Commercial sponsorships': '4080', Donations: '2200', Grants: '2200',
  'Restricted campaign funding': '2200', 'Owner capital contributions': '3010', 'Business loans': '2300'
};
// END SECTION 01 — Small checks used throughout

// SECTION 02 — Validate journals, cash, invoices, bills, and stock
export function validateDemo(demo) {
  const checks = [];
  function check(label, run) {
    // If a damaged browser record cannot be read, its check fails instead of reporting a pass.
    try { checks.push({ label, passed: Boolean(run()) }); }
    catch { checks.push({ label, passed: false }); }
  }

  check('Demo version and record arrays', () => demo.version === demoVersion &&
    ['accounts','customers','suppliers', ...recordLists].every(key => Array.isArray(demo[key]) && demo[key].length));
  check('Unique transaction, account, and document IDs', () =>
    unique(demo.accounts.map(account => account.code)) && unique(demo.customers.map(row => row[0])) &&
    unique(demo.suppliers.map(row => row[0])) && unique(recordLists.flatMap(key => demo[key].map(record => record.id))));

  const transaction = id => demo.transactions.find(tx => tx.id === id);
  check('Balanced posted journal entries and valid centavo amounts', () => {
    const validAccounts = new Set(demo.accounts.filter(account => !account.heading).map(account => account.code));
    const entries = linesFor(demo);
    return demo.transactions.every(tx => tx.demonstration && positive(tx.amount) &&
      (isPosted(tx)
        ? tx.lines.length >= 2 && sum(tx.lines, signed) === 0 && tx.lines.every(line =>
          validAccounts.has(line.account) && money(line.debit) && money(line.credit) && Boolean(line.debit) !== Boolean(line.credit))
        : ['Draft','Pending Approval','Approved'].includes(tx.status) && !tx.lines.length &&
          tx.proposedAccounts.length >= 2 && tx.proposedAccounts.every(code => validAccounts.has(code)))) &&
      entries.length > 0 && sum(entries, signed) === 0;
  });

  check('Linked reversals fully offset the original postings', () => {
    const reversals = posted(demo).filter(tx => tx.reversalOf);
    return unique(reversals.map(tx => tx.reversalOf)) && reversals.length === demo.transactions.filter(tx => tx.status === 'Reversed').length &&
      reversals.every(reverse => {
        const original = transaction(reverse.reversalOf);
        return original?.status === 'Reversed' && reverse.date >= original.date && original.amount === reverse.amount &&
          JSON.stringify(original.lines.map(line => ({ ...line, debit: line.credit, credit: line.debit }))) === JSON.stringify(reverse.lines);
      });
  });

  check('Assets equal liabilities plus equity and trial balance totals agree', () => months.every(month => {
    const { to } = monthPeriod(month);
    const balance = balanceSheet(demo, to);
    const trial = trialBalance(demo, to).at(-1);
    return balance.assets === balance.liabilities + balance.equity && trial.debit === trial.credit;
  }));

  check('Cash statement, account movements, and cash flow reconcile', () => {
    const key = row => row.transactionId + '/' + row.lineNumber;
    const matches = new Map(demo.cashStatement.map(row => [key(row), row]));
    const cash = posted(demo).flatMap(tx => tx.lines.map((line, index) => ({ tx, line, number: index + 1 }))
      .filter(entry => cashCodes.includes(entry.line.account)));
    return matches.size === demo.cashStatement.length && matches.size === cash.length &&
      cash.every(({ tx, line, number }) => {
        const row = matches.get(tx.id + '/' + number);
        return row?.account === line.account && row.date === tx.date && row.movement === signed(line);
      }) && months.every(month => {
        const period = monthPeriod(month);
        const flow = cashFlow(demo, period);
        return flow.opening + sum(flow.movements, row => row.amount) === flow.closing &&
          cashAccounts(demo, period).every(row =>
            row.opening + row.receipts - row.disbursements === row.balance &&
            row.balance === sum(demo.cashStatement.filter(entry => entry.account === row.id && entry.date <= period.to), entry => entry.movement));
      });
  });

  check('Receivables reconcile to invoices and collections without double-counted revenue', () =>
    demo.invoices.every(invoice => {
      const tx = transaction(invoice.transactionId);
      const billed = invoiceTotal(invoice);
      const cash = sum(tx.lines.filter(line => cashCodes.includes(line.account)), signed);
      return isPosted(tx) && tx.sourceId === invoice.id && tx.date === invoice.date && billed === cash + net(tx, '1100') &&
        billed === -sum(tx.lines.filter(line => line.account.startsWith('4')), signed);
    }) && demo.customerPayments.every(payment => {
      const tx = transaction(payment.transactionId);
      const invoice = demo.invoices.find(row => row.id === payment.invoiceId);
      const cash = sum(tx.lines.filter(line => cashCodes.includes(line.account)), signed);
      return isPosted(tx) && tx.date === payment.date && payment.date >= invoice.date && positive(payment.amount) && cash === payment.amount &&
        (tx.id === invoice.transactionId ? net(tx, '1100') === 0 :
          net(tx, '1100') === -payment.amount && !tx.lines.some(line => line.account.startsWith('4')));
    }) && months.every(month => {
      const { to } = monthPeriod(month);
      const rows = invoiceRows(demo, to);
      return rows.every(row => row.outstanding >= 0) && sum(rows, row => row.outstanding) === accountNet(linesFor(demo, { to }), '1100');
    }));

  check('Payables reconcile to bills and supplier settlements', () =>
    demo.bills.every(bill => {
      const tx = transaction(bill.transactionId);
      return isPosted(tx) && tx.date === bill.date && net(tx, '2100') === -bill.amount;
    }) && demo.supplierPayments.every(payment => {
      const bill = demo.bills.find(row => row.id === payment.billId);
      const tx = transaction(payment.transactionId);
      return isPosted(tx) && tx.date === payment.date && payment.date >= bill.date && positive(payment.amount) &&
        net(tx, '2100') === payment.amount && sum(tx.lines.filter(line => cashCodes.includes(line.account)), signed) === -payment.amount;
    }) && months.every(month => {
      const { to } = monthPeriod(month);
      const rows = billRows(demo, to);
      return rows.every(row => row.outstanding >= 0) && sum(rows, row => row.outstanding) === -accountNet(linesFor(demo, { to }), '2100');
    }));

  check('Inventory quantities and weighted-average values reconcile', () => {
    const stock = new Map(demo.stockItems.map(item => [item.id, { units: 0, value: 0, account: item.account }]));
    const moves = demo.inventoryMoves.slice().sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
    const validMoves = moves.every(move => {
      const item = stock.get(move.itemId);
      const tx = transaction(move.transactionId);
      if (tx.date !== move.date || !isPosted(tx) || item.account !== move.account || !Number.isSafeInteger(move.units) ||
          !Number.isSafeInteger(move.value) || !move.units || Math.sign(move.units) !== Math.sign(move.value)) return false;
      if (move.units < 0 && (item.units < -move.units ||
        Math.round(item.value * -move.units / item.units) !== -move.value)) return false;
      item.units += move.units;
      item.value += move.value;
      return item.units >= 0 && item.value >= 0 && (item.units || item.value === 0);
    });
    return validMoves && posted(demo).every(tx => ['1200','1210'].every(code =>
      sum(moves.filter(move => move.transactionId === tx.id && move.account === code), move => move.value) === net(tx, code))) &&
      demo.invoices.every(invoice => {
        const tx = transaction(invoice.transactionId);
        const saleMoves = moves.filter(move => move.transactionId === tx.id);
        const stockIds = new Set([
          ...invoice.lineItems.filter(line => line.inventoryId).map(line => line.inventoryId),
          ...saleMoves.map(move => move.itemId)
        ]);
        return saleMoves.every(move => move.kind === 'Sale' && move.units < 0) &&
          Array.from(stockIds).every(id =>
            sum(invoice.lineItems.filter(line => line.inventoryId === id), line => line.quantity) ===
              -sum(saleMoves.filter(move => move.itemId === id), move => move.units)) &&
          net(tx, '5010') === -sum(saleMoves, move => move.value);
      }) &&
      months.every(month => {
        const period = monthPeriod(month);
        const rows = inventoryRows(demo, period);
        const entries = linesFor(demo, { to: period.to });
        return rows.every(row => row.openingQuantity + row.receipts - row.issues === row.quantity && row.quantity >= 0) &&
          ['1200','1210'].every(code => sum(rows.filter(row => row.account === code), row => row.value) === accountNet(entries, code));
      });
  });

  check('Acquisitions and straight-line depreciation reconcile', () => demo.assets.every(asset => {
    const tx = transaction(asset.transactionId);
    return asset.date === tx.date && isPosted(tx) && net(tx, '1500') === asset.cost && asset.cost >= asset.residualValue && positive(asset.usefulLife);
  }) && demo.depreciationRuns.every(run => {
    const tx = transaction(run.transactionId);
    const total = sum(run.charges, charge => charge.amount);
    return isPosted(tx) && tx.date === run.date && net(tx, '6090') === total && net(tx, '1590') === -total &&
      run.charges.length === demo.assets.filter(asset => asset.date <= run.date).length &&
      unique(run.charges.map(charge => charge.assetId)) && run.charges.every(charge => {
        const asset = demo.assets.find(row => row.id === charge.assetId);
        const prior = sum(demo.depreciationRuns.filter(batch => batch.date < run.date).flatMap(batch => batch.charges)
          .filter(item => item.assetId === asset.id), item => item.amount);
        return asset.date <= run.date && charge.amount === Math.min(asset.cost - asset.residualValue - prior,
          Math.round((asset.cost - asset.residualValue) / asset.usefulLife)) &&
          tx.lines.some(line => line.account === '6090' && line.reference === asset.id && line.debit === charge.amount) &&
          tx.lines.some(line => line.account === '1590' && line.reference === asset.id && line.credit === charge.amount);
      });
  }) && months.every(month => {
    const { to } = monthPeriod(month);
    const rows = assetRows(demo, to);
    const entries = linesFor(demo, { to });
    return sum(rows, row => row.cost) === accountNet(entries, '1500') &&
      sum(rows, row => row.accumulated) === -accountNet(entries, '1590') &&
      rows.every(row => row.bookValue >= row.residualValue);
  }));
  // END SECTION 02 — Validate journals, cash, invoices, bills, and stock

  // SECTION 03 — Check reports and cross-module relationships
  check('Revenue and expense breakdowns tie to posted journals', () => months.every(month => {
    const period = monthPeriod(month);
    const totals = operatingResults(linesFor(demo, period));
    const expenses = expenseCategories(demo, period);
    return sum(revenueActivities(demo, period), row => row.revenue) === totals.revenue &&
      sum(expenses.filter(row => row.costClass === 'Cost of sales'), row => row.amount) === totals.costOfSales &&
      sum(expenses.filter(row => row.costClass === 'Operating expenses'), row => row.amount) === totals.operatingExpenses;
  }));
  check('Segment profitability ties to the consolidated income statement', () => months.every(month => {
    const period = monthPeriod(month);
    const consolidated = operatingResults(linesFor(demo, period));
    const bySegment = segmentResults(demo, period);
    return Object.keys(consolidated).every(key => sum(bySegment, row => row[key]) === consolidated[key]);
  }));
  check('Internal transfers, loan principal, and capital do not enter revenue', () => posted(demo).every(tx => {
    if (tx.type === 'Internal transfer') {
      return tx.lines.every(line => cashCodes.includes(line.account)) && sum(tx.lines, signed) === 0;
    }
    if (tx.type === 'Loan repayment' || tx.lines.some(line => ['2300','3010'].includes(line.account))) {
      return tx.lines.every(line => cashCodes.includes(line.account) || ['2300','3010'].includes(line.account));
    }
    return true;
  }));
  check('Funding classifications and restricted balances reconcile', () => fundingRows(demo).every(row => {
    const tx = transaction(row.transactionId);
    return isPosted(tx) && tx.date === row.date && fundingAccounts[row.classification] === row.account &&
      net(tx, row.account) === -row.received && row.utilized >= 0 && row.utilized <= row.received;
  }) && demo.fundingPayments.every(payment => {
    const source = demo.funding.find(row => row.id === payment.fundingId);
    const tx = transaction(payment.transactionId);
    return source.account === '2200' && source.date <= payment.date && tx.date === payment.date && isPosted(tx) &&
      net(tx, '2200') === payment.amount && !tx.lines.some(line => line.account.startsWith('4'));
  }) && demo.fundingAllocations.every(allocation => {
    const source = demo.funding.find(row => row.id === allocation.fundingId);
    const tx = transaction(allocation.transactionId);
    const spent = -sum(tx.lines.filter(line => cashCodes.includes(line.account)), signed);
    const assigned = sum(demo.fundingAllocations.filter(row => row.transactionId === tx.id), row => row.amount);
    return source.account !== '2200' && source.date <= allocation.date && tx.date === allocation.date &&
      isPosted(tx) && positive(allocation.amount) && assigned <= spent;
  }) && sum(fundingRows(demo), row => row.remaining ?? 0) === -accountNet(linesFor(demo, { to: lastDay }), '2200'));
  check('Source documents, parties, inventory, and audit references exist', () => {
    const ids = new Set(['DEMO-DATASET-V1', ...recordLists.flatMap(key => demo[key].map(row => row.id))]);
    return demo.transactions.every(tx => {
      const source = demo[sourceCollections[tx.sourceType]].find(row => row.id === tx.sourceId);
      return Boolean(source) && (!tx.relatedFundingId || demo.funding.some(row => row.id === tx.relatedFundingId)) &&
        tx.lines.every(line => !line.reference || ids.has(line.reference));
    }) &&
      Object.values(sourceCollections).filter(key => key !== 'otherSources').every(key =>
        demo[key].every(row => Boolean(transaction(row.transactionId)))) &&
      demo.invoices.every(invoice => demo.customers.some(customer => customer[0] === invoice.customerId) &&
        invoice.lineItems.every(line => positive(line.quantity) && positive(line.unitPrice) &&
          (!line.inventoryId || demo.stockItems.some(item => item.id === line.inventoryId)))) &&
      [...demo.bills, ...demo.expenses].every(row => (!row.supplierId || demo.suppliers.some(party => party[0] === row.supplierId)) &&
        (!row.billId || demo.bills.some(bill => bill.id === row.billId))) &&
      demo.funding.every(row => (!row.projectId || demo.projects.some(project => project.id === row.projectId)) &&
        (!row.invoiceId || demo.invoices.some(invoice => invoice.id === row.invoiceId && invoice.transactionId === row.transactionId))) &&
      demo.audit.every(row => ids.has(row.recordId));
  });

  return { passed: checks.every(item => item.passed), checks };
  // END SECTION 03 — Check reports and cross-module relationships
}
