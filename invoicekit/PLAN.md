# invoicekit — one repo, three agents, zero conflicts

## The problem with one agent
One AI agent works on one thing at a time. Give it three features and
it does them one after another — and if you run three copies in the
SAME folder, they overwrite each other's files.

## The pattern in this video
1. **One git repo** — invoicekit, a tiny invoicing library.
2. **Three independent features**, each with a written brief and a
   pinned interface (file path, exported names, exact signatures):
   - `feat/discounts` — src/discounts.js
   - `feat/tax` — src/tax.js
   - `feat/format` — src/format.js
3. **One git worktree per feature** — each agent gets its own working
   directory on its own branch, all sharing one repository.
4. **Three Codex agents run in parallel**, one per worktree.
5. **Merge the three branches**, run the full test suite, ship it.

## The two rules that make it work
- Tasks must be **independent**: no two agents edit the same file.
- Interfaces are **pinned in the brief** before anyone starts, so the
  pieces fit together at merge time.
