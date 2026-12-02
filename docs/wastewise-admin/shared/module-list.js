// SECTION 01 — Finance labels, folder names, and sidebar groups
// Keep IDs stable so existing bookmarks and links still open the same modules.
export const financeGroups = [
  { title: 'Finance overview', modules: [['fin-01', 'overview', 'Financial Overview']] },
  { title: 'Daily operations', modules: [
    ['fin-02', 'transactions', 'Transactions'],
    ['fin-03', 'sales-invoicing', 'Sales and Invoicing'],
    ['fin-04', 'expenses', 'Expense Management']
  ] },
  { title: 'Balances', modules: [
    ['fin-05', 'cash-bank', 'Cash and Bank Accounts'],
    ['fin-06', 'receivables', 'Accounts Receivable'],
    ['fin-07', 'payables', 'Accounts Payable']
  ] },
  { title: 'Resources and funding', modules: [
    ['fin-08', 'assets', 'Asset Management'],
    ['fin-09', 'inventory', 'Inventory Valuation'],
    ['fin-10', 'funding', 'Funding and Sponsorships']
  ] },
  { title: 'Reporting', modules: [
    ['fin-11', 'profitability', 'Operational Profitability'],
    ['fin-14', 'statements', 'Financial Statements']
  ] },
  { title: 'Accounting and controls', modules: [
    ['fin-12', 'chart-of-accounts', 'Chart of Accounts'],
    ['fin-13', 'journal', 'Journal Entries'],
    ['fin-15', 'audit', 'Financial Audit']
  ] }
];
export const financeModules = new Map(financeGroups.flatMap(group => group.modules.map(([id, slug, title]) => [
  id, { id, directory: id + '-' + slug, title, group: group.title }
])));
// END SECTION 01 — Finance labels, folder names, and sidebar groups

// SECTION 02 — Portal destinations awaiting implementation
export const workspaceGroups = [
  { title: 'Workspace', links: [
    ['overview', 'Overview', 'home'],
    ['operations', 'Operations', 'operations'],
    ['community', 'Community', 'community'],
    ['machines', 'Machines', 'machines'],
    ['inventory', 'Inventory', 'inventory'],
    ['finance', 'Finance', 'finance'],
    ['analytics', 'Analytics', 'analytics']
  ] },
  { title: 'Administration', links: [
    ['accounts', 'Accounts', 'user'],
    ['organization-verification', 'Organization Verification', 'verify'],
    ['roles-and-permissions', 'Roles and Permissions', 'roles'],
    ['audit-logs', 'Audit Logs', 'audit'],
    ['settings', 'Settings', 'settings']
  ] }
];
export const portalRoutes = new Map(workspaceGroups.flatMap(group => group.links.map(([id, title, icon]) =>
  [id, { id, title, icon, group: group.title }]
)));
// END SECTION 02 — Portal destinations awaiting implementation
