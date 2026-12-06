# Codex Parallel Agents with Git Worktrees — invoicekit

Source code from the Simplified Dev Code Camp tutorial "OpenAI Codex
Tutorial — Run 3 Parallel Agents with Git Worktrees".

`invoicekit/` is a small Node.js (ESM) invoicing library built by three
Codex agents working in parallel, one git worktree + branch each:

- `src/invoice.js` — the base module (written before the agents start)
- `src/discounts.js` — agent 1, branch `feat/discounts`, brief `briefs/01-discounts.md`
- `src/tax.js` — agent 2, branch `feat/tax`, brief `briefs/02-tax.md`
- `src/format.js` — agent 3, branch `feat/format`, brief `briefs/03-format.md`
- `PLAN.md` — the pattern: independent tasks + pinned interfaces
- `demo.js` — the merged result in action

Run it:

```bash
cd invoicekit
node --test   # full suite (base + all three agent modules)
node demo.js  # invoice -> 10% discount -> US-CA tax -> formatted output
```

Expected demo output:

```
Invoice for Daniel Customer
  1 x Aurora Headphones @ $129.99
  2 x Echo Ceramic Mug @ $18.75
Total: $167.49
Subtotal: $167.49
After 10% discount: $150.74
Tax (US-CA): $10.93
Grand total: $161.67
```
