export const C = {
  rollNo: "2500321540067", util: 0.7, min: 1, days: 30,
  vm: { price: 4, cap: 100 }, // Small: same price per req/s as others, finer steps
  large: { cap: 400 }, reservedOff: 0.4,
  paas: { price: 6, cap: 150 }, saasPerUser: 150,
  onprem: { capex: 240000, months: 36, upkeep: 3000 },
  storage: 2, transfer: 5,
};
export const TEMPLATES = {
  "College ERP": [10,10,10,10,10,20,40,80,200,350,420,380,250,220,300,320,260,180,140,160,200,150,80,30],
  "Food delivery": [30,20,10,10,10,15,30,60,100,120,160,300,450,400,200,140,150,220,350,500,480,300,150,70],
};
