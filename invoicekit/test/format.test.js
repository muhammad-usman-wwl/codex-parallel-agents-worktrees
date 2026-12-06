import test from 'node:test';
import assert from 'node:assert/strict';
import { money, renderInvoice } from '../src/format.js';

test('money formats amounts as USD by default', () => {
  assert.equal(money(18.75), '$18.75');
});

test('renderInvoice includes the customer and formatted total', () => {
  const invoice = {
    customer: 'Ada Lovelace',
    items: [{ name: 'Notebook', qty: 2, price: 12.5 }],
  };

  const rendered = renderInvoice(invoice);
  assert.match(rendered, /Ada Lovelace/);
  assert.match(rendered, /Total: \$25\.00/);
});
