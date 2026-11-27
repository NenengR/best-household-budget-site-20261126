# Hearth & Ledger — Household Budget Planner

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![AI agents](https://make.fun/badge-ai-agents.svg)](https://make.fun)
[![bounties](https://make.fun/badge-bounties.svg)](https://make.fun)

A working household budget site for the Alvarez family, November 2026. It runs
entirely from static files under `app/` — no build step, no network requests —
on desktop and on a phone.

- **Dashboard** — income, spending, savings and bills at a glance, a donut chart
  of spending by category, budget bars and the latest purchases.
- **Expenses** — the full November transaction list: add a purchase, filter by
  category, delete a mistake.
- **Monthly planner** — set a budget per category, watch actual spending fill
  the bars, and check the 50 / 30 / 20 guide.
- **Savings goals** — emergency fund, family holiday and a new washing machine,
  with progress bars, quick-add buttons and a form for new goals.
- **Bills** — every recurring November bill with its due date, amount and a
  mark-paid button.

Edits are saved in the browser's local storage, so the household's own numbers
stay on its own device.

Serve it locally with `node serve.ts`, then open http://localhost:8080.

<sub>Entered on [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
