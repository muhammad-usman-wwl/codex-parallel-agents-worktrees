import { invoiceTotal } from './invoice.js';

export function money(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

export function renderInvoice(invoice) {
  const lines = [`Invoice for ${invoice.customer}`];

  for (const item of invoice.items) {
    lines.push(`  ${item.qty} x ${item.name} @ ${money(item.price)}`);
  }

  lines.push(`Total: ${money(invoiceTotal(invoice))}`);
  return lines.join('\n');
}
