// SECTION 01 — Fictional acquired assets
// ID, name, acquired date, cost PHP, residual PHP, life in months, segment, cash account.
export const assetScenarios = [
  ['A01','Demo ECOScan BioRecover','2026-09-02',120000,12000,60,'recovery',null],
  ['A02','Demo ECOScan BioDecomp','2026-09-08',96000,6000,60,'recovery','1030'],
  ['A03','Demo waste collection equipment','2026-09-18',24000,0,48,'collection','1030'],
  ['A04','Demo weighing scale','2026-10-04',12000,0,48,'recovery','1030'],
  ['A05','Demo storage equipment','2026-10-11',18000,0,60,'general','1030'],
  ['A06','Demo processing tools','2026-10-15',15000,0,60,'recovery','1030'],
  ['A07','Demo office computer','2026-11-07',24000,0,48,'general','1030'],
  ['A08','Demo business smartphone','2026-11-09',14400,0,36,'general','1030']
];
// END SECTION 01 — Fictional acquired assets

// SECTION 02 — Stock item defaults and monthly supply
// ID, item, classification, unit, stock account, receipt units per month, unit cost in PHP.
// Zero receipt units are used for finished items produced from the raw input below.
export const stockScenarios = [
  ['I01','BioRecover sale unit','Finished machinery','unit','1210',0,0],
  ['I02','Organic soil product','Recovered organics','pack','1210',0,0],
  ['I03','Filtered recovered oil','Recovered oil','L','1210',0,0],
  ['I04','Sorted recyclable plastics','Recyclable plastics','kg','1210',55,50],
  ['I05','Sorted recovered metals','Recovered metals','kg','1210',42,100],
  ['I06','Machine assembly kit','Machine components','set','1200',1,30000],
  ['I07','Organic processing feedstock','Processing supplies','batch unit','1200',115,100],
  ['I08','Oil feedstock','Processing supplies','L','1200',42,200],
  ['I09','Paper and liner packaging','Packaging materials','pack','1200',100,50],
  ['I10','Replacement bearings','Replacement parts','unit','1200',8,450],
  ['I11','Replacement drive belts','Replacement parts','unit','1200',4,520],
  ['I12','Machine filters','Replacement parts','unit','1200',8,310],
  ['I13','Fastener assortment','Machine components','set','1200',5,240],
  ['I14','Temperature sensor','Machine components','unit','1200',4,620],
  ['I15','Work gloves','Protective equipment','pair','1200',7,130],
  ['I16','Processing cloth','Processing supplies','roll','1200',8,185],
  ['I17','Cleaning concentrate','Processing supplies','L','1200',7,230],
  ['I18','Oil containers','Packaging materials','unit','1200',20,65],
  ['I19','Organic packaging labels','Packaging materials','pack','1200',9,120],
  ['I20','Storage bins','Processing supplies','unit','1200',4,790]
];

// These transformations transfer cost between stock items. Quantities are fictional scenario inputs.
export const production = [['I06','I01',1],['I07','I02',100],['I08','I03',40]];
// END SECTION 02 — Stock item defaults and monthly supply
