// SECTION 01 — Demo funding and related projects
export const projects = [
  { id: 'DEMO-PROJ-COLLECTION', name: 'Fictional — Collection supplies project' },
  { id: 'DEMO-PROJ-RECOVERY', name: 'Fictional — Recovery pilot' },
  { id: 'DEMO-PROJ-OUTREACH', name: 'Fictional — Outreach promotion' },
  { id: 'DEMO-CAMP-RIVER', name: 'Fictional — River cleanup campaign' },
  { id: 'DEMO-CAMP-SORT', name: 'Fictional — Sorting campaign' }
];
// Earned sponsorships use the two sponsor invoices in demo-sales.js.
export const externalFunding = [
  ['F01','2026-09-01','Fictional — Demo founder group','Owner capital contributions',480000,null,'Equity contribution','3010','Financing'],
  ['F02','2026-09-02','Fictional — Agos Business Lender','Business loans',160000,null,'Repay principal under demo loan terms','2300','Financing'],
  ['F03','2026-09-17','Fictional — Kawayan Neighbours Fund','Donations',15000,'DEMO-PROJ-COLLECTION','Collection supplies only','2200','Operating'],
  ['F04','2026-10-08','Fictional — Islang Verde Foundation','Grants',28000,'DEMO-PROJ-RECOVERY','Processing pilot supplies only','2200','Operating'],
  ['F05','2026-10-14','Fictional — Malinis Community Circle','Restricted campaign funding',18000,'DEMO-CAMP-RIVER','Eligible river cleanup payouts','2200','Operating'],
  ['F06','2026-11-12','Fictional — Ugnayan Community Trust','Restricted campaign funding',23000,'DEMO-CAMP-SORT','Eligible sorting event payouts','2200','Operating']
];
export const fundingUse = [
  ['F03','2026-09-24',4000],['F04','2026-10-24',8500],['F05','2026-10-26',6000],['F06','2026-11-23',9000]
];

// Assign part of an existing cash expense or acquisition to an unrestricted source.
// These are analytical links. They never create another journal entry.
export const fundingAllocations = [
  ['F01','assets','A02',96000],
  ['F02','assets','A03',24000],
  ['F02','assets','A04',12000],
  ['F07','expenses','Print and outreach materials',3000],
  ['F08','expenses','Outreach and marketing',5000]
];
// END SECTION 01 — Demo funding and related projects
