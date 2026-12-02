// SECTION 01 — Incurred operating and direct production costs
// Row format: day, description, category, account, segment, PHP, supplier, cash account.
// Use an optional due date in place of a cash account for a credit bill.
// For inventory consumption, add [stock item ID, units] at the end. The stock cost replaces the listed PHP amount.
export const expenseScenarios = [
  [
    [4,'Fuel for collection routes','Transportation','6080','collection',3600,'S06','1010'],
    [8,'Collection crew labor','Direct labor','5030','collection',7200,'S06','1030'],
    [10,'Processing line labor','Direct labor','5020','recovery',10500,'S06','1030'],
    [13,'Processing and storage electricity','Utilities','6010','general',4100,'S05','1030'],
    [15,'Site water charges','Utilities','6010','general',1650,'S05','1020'],
    [18,'Safety check and replacement parts','Machine maintenance','6020','machine',4300,'S04','1030'],
    [21,'Office supplies','Administrative expenses','6070','general',2400,'S03','1020'],
    [27,'Workshop rent','Rent','6050','general',11500,'S03','1030']
  ],
  [
    [4,'Processing line labor','Direct labor','5020','recovery',11400,'S06','1030'],
    [6,'Collection crew labor','Direct labor','5030','collection',8400,'S06','1030'],
    [9,'Protective equipment and cleanup supplies','Cleanup costs','5040','cleanup',4300,'S06','1010'],
    [12,'Residual material disposal','Waste disposal','5060','recovery',3800,'S06','1030'],
    [15,'Hosting and software subscription','Technology expenses','6030','general',5400,'S03','2026-10-29'],
    [18,'Workshop electricity','Utilities','6010','general',4500,'S05','1030'],
    [22,'Office administration salaries','Salaries','6040','general',18500,'S03','1030'],
    [24,'Print and outreach materials','Marketing','6060','general',3000,'S03','1040'],
    [27,'Workshop rent','Rent','6050','general',12000,'S03','1030']
  ],
  [
    [4,'Collection crew labor','Direct labor','5030','collection',9500,'S06','1030'],
    [6,'Processing line labor','Direct labor','5020','recovery',12500,'S06','1030'],
    [9,'Paid cleanup supplies and field labor','Cleanup costs','5040','cleanup',6500,'S06','1030'],
    [12,'Residual waste disposal','Waste disposal','5060','recovery',4500,'S06','1030'],
    [15,'Packaging consumed by recovery operations','Direct materials','5050','recovery',0,null,null,['I09',80]],
    [16,'Administrative salaries','Salaries','6040','general',21000,'S03','1030'],
    [17,'Facility rent','Rent','6050','general',12000,'S03','1030'],
    [19,'Workshop electricity','Utilities','6010','general',4500,'S05','1030'],
    [20,'Site water charges','Utilities','6010','general',2000,'S05','1020'],
    [22,'Replacement parts and machine service','Machine maintenance','6020','machine',5500,'S04','2026-12-12'],
    [23,'Outreach and marketing','Marketing','6060','general',5000,'S03','1040'],
    [26,'Internet, hosting and software','Technology expenses','6030','general',3000,'S03','1030'],
    [27,'Fuel and local transportation','Transportation','6080','collection',4000,'S06','1010']
  ]
];
// END SECTION 01 — Incurred operating and direct production costs

// SECTION 02 — Partial supplier settlements
// Reference the bill source or the originating month and expense day.
export const supplierSettlements = {
  'stock-09': [['2026-09-22',23000,'1030'],['2026-10-12',10000,'1030']],
  'stock-10': [['2026-10-26',17500,'1030']],
  'stock-11': [['2026-11-25',12000,'1030']],
  'equipment': [['2026-10-09',30000,'1030']],
  'expense-10-15': [['2026-11-09',2000,'1030']]
};
// END SECTION 02 — Partial supplier settlements
