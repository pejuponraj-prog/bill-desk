// Licensed under the Apache License, Version 2.0. See LICENSE.
// Three made-up builders' bills. The calculation lines are as the builder sent them.
export const BILLS = [
  {
    id: "WX-02",
    builder: "Northfold Construction",
    job: "Warehouse extension, payment 2",
    calculation: `Slab length = 22.50 # m
Slab width = 14.40 # m
Slab thickness = 0.175 # m
Concrete price = £182.00 # per m3
Finish price = £21.40 # per m2
Slab area = Slab length * Slab width -> 324.00 # m2
Slab concrete = Slab area * Slab thickness -> 65.70 # m3
Floor slab = Slab concrete * Concrete price + Slab area * Finish price -> £18,891.00
Foundations = £8,430.22
Work done = Floor slab * 50% + Foundations -> £17,875.72
Kept back = Work done * 5% -> £893.79
Before VAT = Work done - Kept back -> £16,981.93
VAT = Before VAT * 20% -> £3,396.39
To pay = Before VAT + VAT -> £20,378.32`,
  },
  {
    id: "RF-11",
    builder: "Harrow Lane Roofing",
    job: "Roof repair, final bill",
    calculation: `Roof area = 86.0 # m2
Tile price = £34.50 # per m2
Tiles = Roof area * Tile price -> £2,967.00
Scaffold weeks = 3
Scaffold per week = £265.00
Scaffold = Scaffold weeks * Scaffold per week -> £795.00
Labour days = 9
Day rate = £240.00
Labour = Labour days * Day rate -> £2,160.00
Before VAT = Tiles + Scaffold + Labour -> £5,922.00
VAT = Before VAT * 20% -> £1,184.40
To pay = Before VAT + VAT -> £7,106.40`,
  },
  {
    id: "DR-04",
    builder: "Castle Drains",
    job: "New drain run, payment 1",
    calculation: `Pipe length = 48.0 # m
Pipe price = £27.80 # per m
Pipes = Pipe length * Pipe price -> £1,334.40
Manholes = 4
Manhole price = £685.00
Manhole cost = Manholes * Manhole price -> £2,740.00
Digging = £1,920.00
Work done = Pipes + Manhole cost + Digging -> £5,994.40
Kept back = Work done * 5% -> £299.72
Before VAT = Work done - Kept back -> £5,694.68
VAT = Before VAT * 20% -> £1,138.94
To pay = Before VAT + VAT -> £6,883.62`,
  },
];
