import { createInvoice, addItem, invoiceTotal } from './src/invoice.js';
import { applyDiscount } from './src/discounts.js';
import { addTax } from './src/tax.js';
import { money, renderInvoice } from './src/format.js';

const inv = createInvoice('Daniel Customer');
addItem(inv, { name: 'Aurora Headphones', qty: 1, price: 129.99 });
addItem(inv, { name: 'Echo Ceramic Mug', qty: 2, price: 18.75 });

console.log(renderInvoice(inv));
const subtotal = invoiceTotal(inv);
const discounted = applyDiscount(subtotal, { type: 'percent', value: 10 });
const { tax, grandTotal } = addTax(discounted, 'US-CA');
console.log('Subtotal:', money(subtotal));
console.log('After 10% discount:', money(discounted));
console.log('Tax (US-CA):', money(tax));
console.log('Grand total:', money(grandTotal));
