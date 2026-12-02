import { accounts, cashCodes } from './demo-accounts.js';
import { activities, dateOn, demoVersion, firstDay, monthPeriod, months, peso } from './demo-config.js';
import { customers, sales, suppliers } from './demo-sales.js';
import { expenseScenarios, supplierSettlements } from './demo-costs.js';
import { assetScenarios, production, stockScenarios } from './demo-assets-stock.js';
import { externalFunding, fundingAllocations, fundingUse, projects } from './demo-funding.js';

// SECTION 01 — Record IDs, ledger line format, and immutable posting history
const idFor = (label, list) => 'DEMO-' + label + '-' + String(list.length + 1).padStart(3, '0');
export const debit = (account, amount, reference = '') => ({ account, debit: amount, credit: 0, reference });
export const credit = (account, amount, reference = '') => ({ account, debit: 0, credit: amount, reference });
export const isPosted = transaction => transaction.status === 'Posted' || transaction.status === 'Reversed';
export const journalId = transaction => transaction.id.replace('-TX-', '-JE-');
// END SECTION 01 — Record IDs, ledger line format, and immutable posting history

// SECTION 02 — Create linked transactions from the editable scenarios
export function seedDemo() {
  const demo = {
    version: demoVersion, accounts: accounts.map(account => ({ ...account })),
    customers: customers.map(party => [...party]), suppliers: suppliers.map(party => [...party]),
    projects: projects.map(project => ({ ...project })),
    transactions: [], invoices: [], customerPayments: [], bills: [], supplierPayments: [],
    expenses: [], assets: [], depreciationRuns: [], stockItems: [], inventoryBatches: [],
    inventoryMoves: [], funding: [], fundingPayments: [], fundingAllocations: [], otherSources: [], cashStatement: [], audit: []
  };

  function record(date, type, description, amount, activity, segment, sourceModule, sourceType, sourceId, paymentMethod, lines, cashFlow = 'Operating', extras = {}) {
    const transaction = {
      id: idFor('TX', demo.transactions),
      date, type, description, amount, activity, segment, sourceModule, sourceType, sourceId, paymentMethod,
      status: 'Posted', demonstration: true, lines, cashFlow, ...extras
    };
    demo.transactions.push(transaction);
    return transaction;
  }

  function other(date, type, description, amount, method, lines, cashFlow = 'Operating', extras = {}) {
    const source = { id: idFor('OPS', demo.otherSources), type };
    demo.otherSources.push(source);
    return record(date, type, description, amount, 'General business operations', 'general', 'Finance', 'other', source.id, method, lines, cashFlow, extras);
  }

  function makeBill(supplierId, date, dueDate, description, amount, scenario) {
    const bill = { id: idFor('BILL', demo.bills), supplierId, date, dueDate, description, amount, scenario };
    demo.bills.push(bill);
    return bill;
  }

  function method(cashCode) {
    if (cashCode === '1040') return 'E-wallet';
    if (cashCode === '1030') return 'Bank';
    return cashCode ? 'Cash' : 'On credit';
  }

  const opening = [['1010', 12000], ['1020', 8000], ['1030', 45000], ['1040', 9000]];
  const openingTotal = peso(opening.reduce((sum, [, amount]) => sum + amount, 0));
  other('2026-08-31', 'Opening balances', 'Opening cash brought into the September demo', openingTotal, 'Opening entry', [
    ...opening.map(([code, amount]) => debit(code, peso(amount))),
    credit('3100', openingTotal)
  ], 'Financing');

  const stock = new Map();
  stockScenarios.forEach(([id, item, category, unit, account, receiptUnits, unitCost]) => {
    demo.stockItems.push({ id, item, category, unit, account, receiptUnits, unitCost: peso(unitCost) });
    stock.set(id, { units: 0, value: 0, account });
  });

  function receive(itemId, units, value) {
    const item = stock.get(itemId);
    item.units += units;
    item.value += value;
    return { itemId, account: item.account, units, value };
  }

  function issue(itemId, units) {
    const item = stock.get(itemId);
    if (units > item.units || units <= 0) throw new Error('Insufficient fictional stock for ' + itemId);
    // Round each issue once. The remaining centavos stay in stock for the next issue.
    const value = Math.round(item.value * units / item.units);
    item.units -= units;
    item.value -= value;
    return { itemId, account: item.account, units: -units, value: -value };
  }

  function addMoves(transaction, date, movements, kind) {
    movements.forEach(move => demo.inventoryMoves.push({
      ...move, id: idFor('MOVE', demo.inventoryMoves), date, transactionId: transaction.id, kind
    }));
  }

  function seedStock(month, index) {
    const date = dateOn(month, 2);
    const receipt = demo.stockItems.filter(item => item.receiptUnits).map(item => {
      // Replacement bearing prices vary to demonstrate weighted-average valuation.
      const price = item.unitCost + (item.id === 'I10' ? peso(15 * index) : 0);
      return receive(item.id, item.receiptUnits, item.receiptUnits * price);
    });
    const amount = receipt.reduce((sum, move) => sum + move.value, 0);
    const bill = makeBill('S01', date, dateOn(month, index === 2 ? 28 : 18), 'Inventory and processing supplies', amount, 'stock-' + month.slice(5));
    const purchase = record(date, 'Inventory purchase', bill.description, amount, 'Waste recovery and production', 'recovery',
      'Inventory', 'bill', bill.id, 'On credit', [
        ...receipt.map(move => debit(move.account, move.value, move.itemId)), credit('2100', amount, bill.id)
      ]);
    bill.transactionId = purchase.id;
    addMoves(purchase, date, receipt, 'Receipt');

    const batch = { id: idFor('BATCH', demo.inventoryBatches), date };
    demo.inventoryBatches.push(batch);
    const movements = production.flatMap(([input, output, units]) => {
      const consumed = issue(input, units);
      return [consumed, receive(output, units, -consumed.value)];
    });
    const value = movements.filter(move => move.value > 0).reduce((sum, move) => sum + move.value, 0);
    const transfer = record(date, 'Production receipt', 'Transfer input costs to finished stock', value, 'Waste recovery and production',
      'recovery', 'Waste Recovery', 'inventory-batch', batch.id, 'Stock conversion',
      movements.map(move => move.value > 0 ? debit(move.account, move.value, move.itemId) : credit(move.account, -move.value, move.itemId)));
    batch.transactionId = transfer.id;
    addMoves(transfer, date, movements, 'Production');
  }

  function seedSale(month, scenario) {
    const [day, customerId, activityKey, quantity, unitPrice, itemId, cashCode, terms, payments = []] = scenario;
    const [description, revenueCode, segment] = activities[activityKey];
    const date = dateOn(month, day);
    const invoice = {
      id: idFor('INV', demo.invoices), customerId, date, dueDate: terms ?? date,
      lineItems: [{ description, quantity, unitPrice: peso(unitPrice), inventoryId: itemId }]
    };
    demo.invoices.push(invoice);
    const amount = quantity * peso(unitPrice);
    const lines = [debit(cashCode ?? '1100', amount, invoice.id), credit(revenueCode, amount, invoice.id)];
    const move = itemId ? issue(itemId, quantity) : null;
    if (move) lines.push(debit('5010', -move.value, itemId), credit(move.account, -move.value, itemId));
    const transaction = record(date, cashCode ? 'Cash sale' : 'Credit sale', description, amount, description, segment,
      activityKey === 'machine' ? 'Machine Management' : activityKey === 'sponsor' ? 'Partnership Management' : 'Sales and Invoicing',
      'invoice', invoice.id, method(cashCode), lines);
    invoice.transactionId = transaction.id;
    if (move) addMoves(transaction, date, [move], 'Sale');

    const collections = cashCode ? [[date, amount / 100, cashCode, true]] : payments;
    collections.forEach(([paidOn, amountPhp, deposit, atSale = false]) => {
      const payment = { id: idFor('CP', demo.customerPayments), invoiceId: invoice.id, date: paidOn, amount: peso(amountPhp) };
      demo.customerPayments.push(payment);
      // A cash invoice and its same-day receipt share one journal to avoid recognizing sales twice.
      payment.transactionId = atSale ? transaction.id : record(paidOn, 'Customer payment', 'Collection for ' + invoice.id,
        payment.amount, description, segment, 'Customer Management', 'customer-payment', payment.id, method(deposit),
        [debit(deposit, payment.amount, payment.id), credit('1100', payment.amount, invoice.id)]).id;
    });

    if (activityKey === 'sponsor') {
      demo.funding.push({
        id: month === months[0] ? 'F07' : 'F08', date, classification: 'Commercial sponsorships',
        source: customers.find(([id]) => id === customerId)[1], projectId: 'DEMO-PROJ-OUTREACH',
        restrictions: 'Earned promotional services in this demo', received: amount,
        account: revenueCode, transactionId: transaction.id, invoiceId: invoice.id
      });
    }
  }

  function seedExpense(month, scenario) {
    const [day, description, category, account, segment, amountPhp, supplierId, settlement, inventoryIssue] = scenario;
    const date = dateOn(month, day);
    const expenseId = idFor('EX', demo.expenses);
    const move = inventoryIssue ? issue(...inventoryIssue) : null;
    const amount = move ? -move.value : peso(amountPhp);
    const bill = settlement?.includes('-') ? makeBill(supplierId, date, settlement, description, amount,
      'expense-' + month.slice(5) + '-' + day) : null;
    const expense = { id: expenseId, date, description, category, amount, supplierId, account, segment, billId: bill?.id };
    demo.expenses.push(expense);
    const transaction = record(date, move ? 'Inventory consumption' : 'Expense', description, amount, category, segment,
      'Expense Management', 'expense', expenseId, move ? 'Stock issue' : method(bill ? null : settlement), [
        debit(account, amount, move?.itemId ?? expenseId),
        credit(move ? move.account : bill ? '2100' : settlement, amount, move?.itemId ?? bill?.id ?? expenseId)
      ]);
    expense.transactionId = transaction.id;
    if (bill) bill.transactionId = transaction.id;
    if (move) addMoves(transaction, date, [move], 'Consumption');
  }

  months.forEach((month, index) => {
    seedStock(month, index);
    sales[index].forEach(row => seedSale(month, row));
    expenseScenarios[index].forEach(row => seedExpense(month, row));
  });

  assetScenarios.forEach(([id, name, date, amount, residual, usefulLife, segment, cashCode]) => {
    const cost = peso(amount);
    const bill = cashCode ? null : makeBill('S02', date, '2026-10-05', name, cost, 'equipment');
    const asset = { id, name, date, cost, residualValue: peso(residual), usefulLife, segment, status: 'In service', method: 'Straight-line' };
    demo.assets.push(asset);
    const transaction = record(date, 'Asset acquisition', name, cost, 'Operational equipment', segment, 'Asset Management', 'asset',
      id, method(cashCode), [debit('1500', cost, id), credit(cashCode ?? '2100', cost, bill?.id ?? id)], 'Investing');
    asset.transactionId = transaction.id;
    if (bill) bill.transactionId = transaction.id;
  });

  months.forEach(month => {
    const date = monthPeriod(month).to;
    const run = { id: idFor('DEP', demo.depreciationRuns), date, charges: [] };
    demo.depreciationRuns.push(run);
    const lines = [];
    demo.assets.filter(asset => asset.date <= date).forEach(asset => {
      const prior = demo.depreciationRuns.flatMap(batch => batch.charges).filter(charge => charge.assetId === asset.id)
        .reduce((sum, charge) => sum + charge.amount, 0);
      const depreciable = asset.cost - asset.residualValue;
      const amount = Math.min(depreciable - prior, Math.round(depreciable / asset.usefulLife));
      run.charges.push({ assetId: asset.id, amount });
      lines.push({ ...debit('6090', amount, asset.id), segment: asset.segment }, credit('1590', amount, asset.id));
    });
    const amount = run.charges.reduce((sum, charge) => sum + charge.amount, 0);
    const transaction = record(date, 'Depreciation', 'Monthly straight-line depreciation', amount, 'Asset depreciation',
      'general', 'Asset Management', 'depreciation', run.id, 'Non-cash', lines);
    run.transactionId = transaction.id;
  });

  demo.bills.forEach(bill => (supplierSettlements[bill.scenario] ?? []).forEach(([date, amountPhp, deposit]) => {
    const payment = { id: idFor('SP', demo.supplierPayments), billId: bill.id, date, amount: peso(amountPhp) };
    demo.supplierPayments.push(payment);
    payment.transactionId = record(date, 'Supplier payment', 'Settlement for ' + bill.id, payment.amount,
      bill.description, 'general', 'Supplier Management', 'supplier-payment', payment.id, method(deposit), [
        debit('2100', payment.amount, bill.id), credit(deposit, payment.amount, payment.id)
      ], bill.scenario === 'equipment' ? 'Investing' : 'Operating').id;
  }));

  externalFunding.forEach(([id, date, source, classification, amountPhp, projectId, restrictions, account, cashFlow]) => {
    const received = peso(amountPhp);
    const fund = { id, date, source, classification, received, projectId, restrictions, account };
    demo.funding.push(fund);
    fund.transactionId = record(date, 'Funding receipt', classification, received, 'Funding', 'general',
      'Funding and Sponsorships', 'funding', id, 'Bank', [
        debit('1030', received, id), credit(account, received, id)
      ], cashFlow).id;
  });

  fundingUse.forEach(([fundingId, date, amountPhp]) => {
    const payment = { id: idFor('FP', demo.fundingPayments), fundingId, date, amount: peso(amountPhp) };
    demo.fundingPayments.push(payment);
    payment.transactionId = record(date, 'Restricted fund payout', 'Eligible payout from ' + fundingId, payment.amount, 'Funding',
      'general', 'Funding and Sponsorships', 'funding-payment', payment.id, 'Bank', [
        debit('2200', payment.amount, fundingId), credit('1030', payment.amount, payment.id)
      ]).id;
  });

  fundingAllocations.forEach(([fundingId, collection, reference, amountPhp]) => {
    const source = demo[collection].find(record => collection === 'assets' ? record.id === reference : record.description === reference);
    demo.fundingAllocations.push({
      id: idFor('ALLOC', demo.fundingAllocations), fundingId, date: source.date, amount: peso(amountPhp),
      transactionId: source.transactionId
    });
  });

  [
    ['2026-09-10', '1030', '1020', 9000], ['2026-10-16', '1040', '1030', 6500], ['2026-11-06', '1030', '1020', 4500]
  ].forEach(([date, from, to, value]) => other(date, 'Internal transfer', 'Transfer between fictional cash accounts', peso(value), 'Internal',
    [debit(to, peso(value)), credit(from, peso(value))]));
  ['2026-10-28', '2026-11-28'].forEach(date => other(date, 'Loan repayment', 'Monthly principal repayment for F02', peso(15000),
    'Bank', [debit('2300', peso(15000), 'F02'), credit('1030', peso(15000))], 'Financing', { relatedFundingId: 'F02' }));

  const error = other('2026-11-11', 'Expense correction', 'Fictional duplicate office charge', peso(2400), 'Bank',
    [debit('6070', peso(2400)), credit('1030', peso(2400))], 'Operating', { status: 'Reversed' });
  other('2026-11-13', 'Authorized reversal', 'Reverse duplicate office charge', error.amount, 'Bank',
    error.lines.map(line => ({ ...line, debit: line.credit, credit: line.debit })), 'Operating', { reversalOf: error.id });

  ['Draft', 'Pending Approval', 'Approved'].forEach((status, index) => {
    const amount = peso(1400 + 300 * index);
    other('2026-11-' + (27 + index), 'Proposed expense', 'Fictional workshop supply proposal', amount, 'Bank', [],
      'Operating', { status, proposedAccounts: ['6070', '1030'] });
  });
  // END SECTION 02 — Create linked transactions from the editable scenarios

  // SECTION 03 — Fictional cash statement and audit trail
  const dayOrder = (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
  demo.transactions.sort(dayOrder);
  demo.transactions.filter(isPosted).forEach(transaction => {
    transaction.lines.forEach((line, index) => {
      if (!cashCodes.includes(line.account)) return;
      demo.cashStatement.push({
        id: idFor('ST', demo.cashStatement), date: transaction.date, account: line.account,
        transactionId: transaction.id, lineNumber: index + 1, movement: line.debit - line.credit
      });
    });
  });

  function audit(date, action, recordId, before, after, reason, actor = 'Demo finance team', hour = '09:00:00') {
    demo.audit.push({
      id: idFor('AUD', demo.audit), date: date + 'T' + hour + '+08:00', actor,
      action, recordId, before, after, reason
    });
  }

  audit(firstDay, 'Dataset initialized', 'DEMO-DATASET-V1', '—', 'Demo initialized', 'Deterministic fictional dataset V1', 'Demo administrator', '08:00:00');
  const specialActions = {
    'Customer payment': 'Customer payment', 'Supplier payment': 'Supplier settlement',
    'Production receipt': 'Inventory adjustment', 'Asset acquisition': 'Asset registration', 'Authorized reversal': 'Reversal'
  };
  demo.transactions.forEach(transaction => {
    audit(transaction.date, 'Transaction created', transaction.id, '—', 'Draft', transaction.description, 'Demo accountant');
    if (isPosted(transaction) || transaction.status === 'Approved') {
      audit(transaction.date, 'Approved', transaction.id, 'Pending Approval', 'Approved', 'Fictional finance review', 'Demo finance manager', '10:00:00');
    }
    if (transaction.status === 'Draft') {
      audit(transaction.date, 'Draft modified', transaction.id, 'Draft', 'Draft', 'Refined the fictional supply description');
    } else if (transaction.status === 'Pending Approval') {
      audit(transaction.date, 'Submitted for approval', transaction.id, 'Draft', 'Pending Approval', 'Fictional draft sent for review');
    }
    if (isPosted(transaction)) {
      audit(transaction.date, 'Posted', transaction.id, 'Approved', 'Posted', 'Posted journal ' + journalId(transaction), 'Demo accountant', '11:00:00');
      const special = specialActions[transaction.type];
      if (special) audit(transaction.date, special, transaction.reversalOf ?? transaction.sourceId,
        transaction.reversalOf ? 'Posted' : 'Recorded', transaction.reversalOf ? 'Reversed' : 'Linked',
        journalId(transaction) + ' · ' + transaction.description, 'Demo accountant', '11:15:00');
    }
  });
  demo.audit.sort(dayOrder).reverse();
  return demo;
  // END SECTION 03 — Fictional cash statement and audit trail
}
