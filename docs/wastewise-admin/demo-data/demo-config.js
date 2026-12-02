// SECTION 01 — Demo time, currency, and business segments
export const demoKey = 'wastewise-admin:finance-demo:v1';
export const demoVersion = 1;
export const timeZone = 'Asia/Manila';
export const months = ['2026-09', '2026-10', '2026-11'];
export const firstDay = '2026-09-01';
export const lastDay = '2026-11-30';
export const defaultPeriod = { from: '2026-11-01', to: lastDay };
export const peso = amount => Math.round(amount * 100);
export const dateOn = (month, day) => month + '-' + String(day).padStart(2, '0');
export function monthPeriod(month) {
  const [year, number] = month.split('-').map(Number);
  const days = new Date(Date.UTC(year, number, 0)).getUTCDate();
  return { from: dateOn(month, 1), to: dateOn(month, days) };
}

export const segments = {
  machine: 'Machine Sales and Manufacturing',
  recovery: 'Waste Recovery and Processing',
  collection: 'Collection Services',
  cleanup: 'Cleanup and Campaign Services',
  general: 'General Business Operations'
};

// Each scenario maps a revenue category to the account and segment it belongs to.
export const activities = {
  machine: ['Machine sales', '4010', 'machine'],
  oil: ['Recovered oil sales', '4020', 'recovery'],
  organic: ['Organic product sales', '4030', 'recovery'],
  recycling: ['Recyclable material sales', '4040', 'recovery'],
  collection: ['Waste collection services', '4050', 'collection'],
  processing: ['Waste processing services', '4060', 'recovery'],
  cleanup: ['Paid cleanup services', '4070', 'cleanup'],
  sponsor: ['Commercial sponsorships', '4080', 'cleanup'],
  maintenance: ['Machine maintenance services', '4090', 'machine']
};
// END SECTION 01 — Demo time, currency, and business segments
