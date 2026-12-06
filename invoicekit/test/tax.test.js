import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTax, taxRate } from '../src/tax.js';

test('adds US-CA tax to a total', () => {
  assert.deepEqual(addTax(100, 'US-CA'), { tax: 7.25, grandTotal: 107.25 });
});

test('adds EU-DE tax to a total', () => {
  assert.deepEqual(addTax(100, 'EU-DE'), { tax: 19, grandTotal: 119 });
});

test('unknown regions have no tax', () => {
  assert.equal(taxRate('XX-XX'), 0);
  assert.deepEqual(addTax(42.35, 'XX-XX'), { tax: 0, grandTotal: 42.35 });
});
