# Brief 03 — Formatting module (branch: feat/format)

Create `src/format.js` (ES module) exporting exactly:

```js
export function money(amount, currency = 'USD')
export function renderInvoice(invoice)
```

- `money` formats with `Intl.NumberFormat('en-US', { style: 'currency', currency })`,
  e.g. `money(129.99)` → `"$129.99"`.
- `renderInvoice(invoice)` imports `invoiceTotal` from `./invoice.js`
  and returns a plain-text invoice: a first line `Invoice for <customer>`,
  one line per item `  <qty> x <name> @ <money(price)>`, and a last line
  `Total: <money(total)>`.

Also create `test/format.test.js` using `node:test` and
`node:assert/strict` with at least two tests: `money(18.75)` is
`"$18.75"`, and a rendered invoice contains the customer name and the
formatted total.

Do not modify any existing file. Run `node --test` and make sure the
whole suite passes when you are done.
