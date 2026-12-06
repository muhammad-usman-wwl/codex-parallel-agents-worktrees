import test from 'node:test';
import assert from 'node:assert/strict';
import { applyDiscount } from '../src/discounts.js';

test('applies a percent discount', () => {
  assert.equal(applyDiscount(100, { type: 'percent', value: 10 }), 90);
});

test('applies a fixed discount', () => {
  assert.equal(applyDiscount(100, { type: 'fixed', value: 25 }), 75);
});

test('floors a fixed discount at zero when it exceeds the total', () => {
  assert.equal(applyDiscount(20, { type: 'fixed', value: 25 }), 0);
});

test('rounds the discounted total to two decimals', () => {
  assert.equal(applyDiscount(10, { type: 'percent', value: 15 }), 8.5);
});

test('throws a TypeError for an unknown discount type', () => {
  assert.throws(() => applyDiscount(100, { type: 'other', value: 10 }), TypeError);
});
