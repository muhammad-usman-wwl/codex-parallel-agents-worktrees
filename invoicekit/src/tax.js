const rates = {
  'US-CA': 0.0725,
  'US-NY': 0.08875,
  'EU-DE': 0.19,
  'EU-FR': 0.20,
};

export function taxRate(region) {
  return rates[region] ?? 0;
}

export function addTax(total, region) {
  const tax = Math.round(total * taxRate(region) * 100) / 100;
  const grandTotal = Math.round((total + tax) * 100) / 100;
  return { tax, grandTotal };
}
