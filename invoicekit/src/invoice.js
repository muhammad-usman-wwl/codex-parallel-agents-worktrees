// invoicekit — core invoice model.
// An invoice is a plain object: { customer, items: [{name, qty, price}] }.

export function createInvoice(customer) {
  return { customer, items: [] };
}

export function addItem(invoice, item) {
  invoice.items.push({ name: item.name, qty: item.qty, price: item.price });
  return invoice;
}

export function invoiceTotal(invoice) {
  const sum = invoice.items.reduce((acc, it) => acc + it.qty * it.price, 0);
  return Math.round(sum * 100) / 100;
}
