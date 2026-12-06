import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInvoice, addItem, invoiceTotal } from '../src/invoice.js';

test('a new invoice is empty and totals zero', () => {
  const inv = createInvoice('Daniel Customer');
  assert.equal(inv.items.length, 0);
  assert.equal(invoiceTotal(inv), 0);
});

test('items add up to the invoice total', () => {
  const inv = createInvoice('Daniel Customer');
  addItem(inv, { name: 'Aurora Headphones', qty: 1, price: 129.99 });
  addItem(inv, { name: 'Echo Ceramic Mug', qty: 2, price: 18.75 });
  assert.equal(invoiceTotal(inv), 167.49);
});
