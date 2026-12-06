export function applyDiscount(total, discount) {
  let discountedTotal;

  if (discount.type === 'percent') {
    discountedTotal = total * (1 - discount.value / 100);
  } else if (discount.type === 'fixed') {
    discountedTotal = total - discount.value;
  } else {
    throw new TypeError(`Unknown discount type: ${discount.type}`);
  }

  return Math.round(Math.max(0, discountedTotal) * 100) / 100;
}
