# Brief 01 — Discounts module (branch: feat/discounts)

Create `src/discounts.js` (ES module) exporting exactly:

```js
export function applyDiscount(total, discount)
```

- `discount` is `{ type: 'percent', value: 10 }` (10% off) or
  `{ type: 'fixed', value: 25 }` (25 currency units off).
- Returns the new total, rounded to 2 decimals.
- The result never goes below 0.
- Throws a TypeError for an unknown discount type.

Also create `test/discounts.test.js` using `node:test` and
`node:assert/strict` with at least three tests: a percent discount, a
fixed discount, and a fixed discount larger than the total (floors at 0).

Do not modify any existing file. Run `node --test` and make sure the
whole suite passes when you are done.
