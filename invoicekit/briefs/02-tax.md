# Brief 02 — Tax module (branch: feat/tax)

Create `src/tax.js` (ES module) exporting exactly:

```js
export function taxRate(region)
export function addTax(total, region)
```

- Rates: `'US-CA'` → 0.0725, `'US-NY'` → 0.08875, `'EU-DE'` → 0.19,
  `'EU-FR'` → 0.20. Any other region → 0.
- `addTax(total, region)` returns `{ tax, grandTotal }`, both rounded
  to 2 decimals, where `tax = total * taxRate(region)`.

Also create `test/tax.test.js` using `node:test` and
`node:assert/strict` with at least three tests: a US-CA total, an
EU-DE total, and an unknown region (no tax).

Do not modify any existing file. Run `node --test` and make sure the
whole suite passes when you are done.
