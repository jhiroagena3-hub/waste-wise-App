import { inPeriod, sum } from './demo-ledger.js';
import { lastDay, segments } from './demo-config.js';

// SECTION 01 — Invoices, allocations, and aging
export const invoiceTotal = invoice => sum(invoice.lineItems, line => line.quantity * line.unitPrice);
export const partyName = (parties, id) => parties.find(party => party[0] === id)?.[1] ?? '—';

export function ageBucket(dueDate, to) {
  // The dates are Philippine business dates. Compare whole days without converting time of day.
  const overdue = (Date.parse(to) - Date.parse(dueDate)) / 86400000;
  if (overdue <= 0) return 'current';
  if (overdue <= 30) return 'age30';
  if (overdue <= 60) return 'age60';
  if (overdue <= 90) return 'age90';
  return 'over90';
}

const labels = { current: 'Current', age30: '1–30 days overdue', age60: '31–60 days overdue', age90: '61–90 days overdue', over90: 'Over 90 days overdue' };

export function invoiceRows(demo, to = lastDay) {
  return demo.invoices.filter(row => row.date <= to).map(invoice => {
    const amount = invoiceTotal(invoice);
    const paid = sum(demo.customerPayments.filter(payment => payment.invoiceId === invoice.id && payment.date <= to), payment => payment.amount);
    const outstanding = amount - paid;
    const bucket = ageBucket(invoice.dueDate, to);
    return {
      ...invoice, invoiceId: invoice.id, customer: partyName(demo.customers, invoice.customerId),
      customerType: demo.customers.find(party => party[0] === invoice.customerId)?.[2],
      items: invoice.lineItems.map(line => line.quantity + ' × ' + line.description).join(', '),
      activity: invoice.lineItems.map(line => line.description).join(', '),
      amount, paid, outstanding, bucket, aging: outstanding ? labels[bucket] : 'Paid',
      status: !outstanding ? 'Paid' : bucket !== 'current' ? (paid ? 'Overdue · partially paid' : 'Overdue') : paid ? 'Partially paid' : 'Unpaid'
    };
  });
}

export function billRows(demo, to = lastDay) {
  return demo.bills.filter(row => row.date <= to).map(bill => {
    const paid = sum(demo.supplierPayments.filter(payment => payment.billId === bill.id && payment.date <= to), payment => payment.amount);
    const outstanding = bill.amount - paid;
    const bucket = ageBucket(bill.dueDate, to);
    return {
      ...bill, supplier: partyName(demo.suppliers, bill.supplierId), paid, outstanding, bucket,
      aging: outstanding ? labels[bucket] : 'Paid',
      status: !outstanding ? 'Paid' : paid ? 'Partially paid' : 'Unpaid'
    };
  });
}

export function agingRows(records, partyKey) {
  const groups = new Map();
  records.filter(record => record.outstanding > 0).forEach(record => {
    const party = record[partyKey];
    if (!groups.has(party)) groups.set(party, { [partyKey]: party, current: 0, age30: 0, age60: 0, age90: 0, over90: 0 });
    groups.get(party)[record.bucket] += record.outstanding;
  });
  return Array.from(groups.values());
}
// END SECTION 01 — Invoices, allocations, and aging

// SECTION 02 — Inventory and acquired assets
export function inventoryRows(demo, { from = '', to = lastDay } = {}) {
  return demo.stockItems.map(item => {
    const moves = demo.inventoryMoves.filter(move => move.itemId === item.id && move.date <= to);
    const openingQuantity = from ? sum(moves.filter(move => move.date < from), move => move.units) : 0;
    const periodMoves = moves.filter(move => !from || move.date >= from);
    const receipts = sum(periodMoves.filter(move => move.units > 0), move => move.units);
    const issues = -sum(periodMoves.filter(move => move.units < 0), move => move.units);
    const quantity = sum(moves, move => move.units);
    const value = sum(moves, move => move.value);
    return {
      ...item, inventoryId: item.id, date: to, openingQuantity, receipts, issues, quantity, value,
      unitCost: quantity ? Math.round(value / quantity) : 0
    };
  });
}

export function assetRows(demo, to = lastDay) {
  const charges = demo.depreciationRuns.filter(run => run.date <= to).flatMap(run => run.charges);
  return demo.assets.filter(asset => asset.date <= to).map(asset => {
    const accumulated = sum(charges.filter(charge => charge.assetId === asset.id), charge => charge.amount);
    return { ...asset, activity: segments[asset.segment], accumulated, bookValue: asset.cost - accumulated };
  });
}

export function depreciationRows(demo, period) {
  return demo.depreciationRuns.filter(run => inPeriod(run.date, period)).flatMap(run =>
    run.charges.map(charge => {
      const asset = assetRows(demo, run.date).find(row => row.id === charge.assetId);
      return {
        assetId: charge.assetId, date: run.date, method: asset.method, charge: charge.amount,
        accumulated: asset.accumulated, bookValue: asset.bookValue, transactionId: run.transactionId
      };
    }));
}
// END SECTION 02 — Inventory and acquired assets

// SECTION 03 — Funding receipts and utilization
export function fundingRows(demo, to = lastDay) {
  return demo.funding.filter(record => record.date <= to).map(record => {
    const restricted = record.account === '2200';
    const use = restricted ? demo.fundingPayments : demo.fundingAllocations;
    const utilized = sum(use.filter(payment => payment.fundingId === record.id && payment.date <= to), payment => payment.amount);
    return {
      ...record, utilized, remaining: restricted ? record.received - utilized : null,
      campaignId: record.projectId?.startsWith('DEMO-CAMP-') ? record.projectId : null
    };
  });
}
// END SECTION 03 — Funding receipts and utilization
