export const FLOORS = [1, 2];

function genDaySeries() {
  // 24 points (hourly) for simple line demo
  const out = [];
  for (let h = 0; h < 24; h++) {
    out.push({
      time: `${String(h).padStart(2, "0")}:00`,
      electric: Math.round(2 + Math.random() * 5 + (h > 18 ? 3 : 0)),
      water: Math.round(1 + Math.random() * 3 + (h > 19 ? 2 : 0)),
    });
  }
  return out;
}

function genCustomers(floor) {
  const customers = [];
  for (let i = 1; i <= 30; i++) {
    customers.push({
      id: `${floor}-${i}`,
      name: `Customer ${floor}-${i}`,
      electric: +(100 + Math.random() * 900).toFixed(2),
      water: +(10 + Math.random() * 90).toFixed(2),
      series: genDaySeries(),
    });
  }
  return customers;
}

export const MOCK_DB = new Map(FLOORS.map((f) => [f, genCustomers(f)]));
