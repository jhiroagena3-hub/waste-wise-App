import { activities } from './demo-config.js';

// SECTION 01 — Fictional account directory
const groups = [
  ['1000', 'Assets', 'Debit', [
    ['1010', 'Cash on Hand', 'cash'], ['1020', 'Petty Cash', 'cash'],
    ['1030', 'Business Bank Account', 'cash'], ['1040', 'Business E-Wallet', 'cash'],
    ['1100', 'Accounts Receivable'], ['1200', 'Raw Materials Inventory'],
    ['1210', 'Recovered Products and Finished Goods Inventory'],
    ['1500', 'Machinery and Operational Equipment'], ['1590', 'Accumulated Depreciation', 'contra']
  ]],
  ['2000', 'Liabilities', 'Credit', [
    ['2100', 'Accounts Payable'], ['2200', 'Restricted Funding Liabilities'], ['2300', 'Business Loans']
  ]],
  ['3000', 'Equity', 'Credit', [['3010', 'Owner Capital'], ['3100', 'Retained Earnings']]],
  ['4000', 'Revenue', 'Credit', Object.values(activities).map(([name, code]) => [code, name])],
  ['5000', 'Cost of Sales', 'Debit', [
    ['5010', 'Cost of Goods Sold'], ['5020', 'Direct Processing Labor'], ['5030', 'Collection Labor'],
    ['5040', 'Cleanup Direct Costs'], ['5050', 'Direct Packaging and Supplies'], ['5060', 'Residual Waste Disposal']
  ]],
  ['6000', 'Operating Expenses', 'Debit', [
    ['6010', 'Utilities'], ['6020', 'Machine Maintenance'], ['6030', 'Technology and Hosting'],
    ['6040', 'Administrative Salaries'], ['6050', 'Rent'], ['6060', 'Marketing'],
    ['6070', 'Administrative Expenses'], ['6080', 'Transportation'], ['6090', 'Depreciation Expense']
  ]],
  ['7000', 'Other Income and Expenses', 'Debit', [['7010', 'Loan Interest Expense'], ['7020', 'Income Tax Expense']]]
];

export const accounts = groups.flatMap(([parent, group, normalBalance, children]) => [
  { code: parent, name: group, class: group, normalBalance: '—', status: 'Active', heading: true },
  ...children.map(([code, name, tag]) => ({
    code, name, class: group, parent, normalBalance: tag === 'contra' ? 'Credit' : normalBalance,
    status: 'Active', cash: tag === 'cash'
  }))
]);
export const cashCodes = accounts.filter(account => account.cash).map(account => account.code);
// END SECTION 01 — Fictional account directory
