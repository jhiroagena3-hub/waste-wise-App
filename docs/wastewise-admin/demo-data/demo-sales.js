// SECTION 01 — Fictional parties
export const customers = [
  ['C01', 'Fictional — Sampaguita Table', 'Restaurant'],
  ['C02', 'Fictional — Mabini Food Hall', 'Food establishment'],
  ['C03', 'Fictional — Silang Grove Farm', 'Farm'],
  ['C04', 'Fictional — Luntian Materials Co.', 'Recycling business'],
  ['C05', 'Fictional — Barangay Pag-asa Verde', 'Barangay'],
  ['C06', 'Fictional — Bayani Community Cooperative', 'Private organization'],
  ['C07', 'Fictional — Amihan Equipment Works', 'Machine customer'],
  ['C08', 'Fictional — Halina Market Kitchen', 'Food establishment']
];
export const suppliers = [
  ['S01', 'Fictional — Talisay Industrial Supply', 'Materials and packaging'],
  ['S02', 'Fictional — Habi Equipment Depot', 'Equipment'],
  ['S03', 'Fictional — Ilog Service Cooperative', 'Operating services'],
  ['S04', 'Fictional — Lakan Maintenance Works', 'Maintenance'],
  ['S05', 'Fictional — Luzon Utility Services', 'Utilities'],
  ['S06', 'Fictional — Dalisay Field Services', 'Field services']
];
// END SECTION 01 — Fictional parties

// SECTION 02 — Invoice and collection scenarios
// Row format: day, customer, activity, quantity, unit price in PHP, stock item,
// cash account (empty means credit), due date, optional [receipt date, PHP, cash account] payments.
export const sales = [
  [
    [3,'C07','machine',1,52000,'I01',null,'2026-09-08',[['2026-10-05',12000,'1030']]],
    [5,'C01','processing',2,8500,null,'1030'],
    [7,'C03','organic',55,260,'I02',null,'2026-09-23',[['2026-09-23',14300,'1030']]],
    [9,'C04','oil',25,450,'I03','1040'],
    [12,'C04','recycling',40,95,'I04','1010'],
    [16,'C05','collection',2,4200,null,null,'2026-09-30'],
    [22,'C06','cleanup',1,7000,null,'1030'],
    [25,'C06','sponsor',1,12000,null,'1030']
  ],
  [
    [3,'C07','machine',1,58000,'I01','1030'],
    [6,'C08','processing',3,7200,null,null,'2026-10-21',[['2026-11-03',10000,'1030']]],
    [8,'C03','organic',60,300,'I02',null,'2026-10-25',[['2026-11-08',18000,'1030']]],
    [10,'C04','oil',34,470,'I03','1030'],
    [13,'C04','recycling',26,185,'I05',null,'2026-10-27'],
    [17,'C05','collection',3,3900,null,'1040'],
    [20,'C06','cleanup',1,7400,null,null,'2026-11-08',[['2026-11-17',3000,'1030']]],
    [24,'C07','maintenance',1,5500,null,'1010'],
    [27,'C02','processing',1,7500,null,'1030']
  ],
  [
    [3,'C07','machine',1,65000,'I01',null,'2026-12-03',[['2026-11-20',25000,'1030']]],
    [5,'C03','organic',50,440,'I02','1030'],
    [8,'C02','organic',40,325,'I02',null,'2026-12-08'],
    [10,'C01','processing',3,10000,null,null,'2026-11-25',[['2026-11-25',30000,'1030']]],
    [14,'C06','sponsor',1,20000,null,'1030'],
    [18,'C04','oil',30,500,'I03','1040'],
    [21,'C05','collection',3,4000,null,null,'2026-12-12'],
    [24,'C06','cleanup',2,4000,null,'1030']
  ]
];
// END SECTION 02 — Invoice and collection scenarios
