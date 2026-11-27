// app.js: Hearth & Ledger — hash router, household state and the five pages.
// State lives in localStorage (key hearth-ledger-v1) so edits survive a reload;
// the seed figures come from data.js and are the household's real November numbers.
import { HOUSEHOLD, CATEGORIES, TRANSACTIONS, BILLS, GOALS, PLANNER_TIPS } from './data.js';
import { money, donutChart, budgetBar, categoryLegend } from './charts.js';

const STORE_KEY = 'hearth-ledger-v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.transactions) && Array.isArray(s.bills)) return s;
    }
  } catch (e) { /* fresh start on bad storage */ }
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

const state = loadState();

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or off */ }
}

function totalIncome() {
  return HOUSEHOLD.income.reduce((s, x) => s + x.amount, 0);
}
function totalSpent() {
  return state.transactions.reduce((s, t) => s + t.amount, 0);
}
function spentByCategory() {
  const map = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (map[t.category] !== undefined) map[t.category] += t.amount;
  }
  return map;
}
function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}
function categoryOf(id) {
  return CATEGORIES.find((x) => x.id === id) || CATEGORIES[0];
}
function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

const view = document.getElementById('view');

function setActiveNav(route) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
}

function txRow(t) {
  const c = categoryOf(t.category);
  return `<tr><td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td><span class="tag ${c.id}">${esc(c.label)}</span></td><td class="amount">${money(t.amount)}</td><td><button class="btn ghost small" data-delete-tx="${t.id}">Delete</button></td></tr>`;
}

function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = income - spent;
  const byCat = spentByCategory();
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: byCat[c.id], color: c.color })).filter((s) => s.value > 0);
  const upcoming = state.bills.filter((b) => !b.paid);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const bars = CATEGORIES.map((c) => {
    const s = byCat[c.id];
    const over = s > state.budgets[c.id];
    return `<div class="bar-row"><span>${esc(c.label)}</span>${budgetBar(s, state.budgets[c.id])}<span class="num">${money(s)} / ${money(state.budgets[c.id])}${over ? ' · over' : ''}</span></div>`;
  }).join('');
  view.innerHTML = `
    <h1>November at a glance</h1>
    <p class="lede">Mara and Luis bring home ${money(income)} a month. Here is where November stands on the 25th — what came in, what went out, and what is left to save.</p>
    <section class="cards" aria-label="Month summary">
      <div class="card"><h2>Income</h2><p class="big">${money(income)}</p><p class="sub">2 salaries + market stall</p></div>
      <div class="card"><h2>Spent so far</h2><p class="big">${money(spent)}</p><p class="sub">${state.transactions.length} purchases logged</p></div>
      <div class="card"><h2>Left to save</h2><p class="big good">${money(saved)}</p><p class="sub">${Math.round((saved / income) * 100)}% of income kept</p></div>
      <div class="card"><h2>Bills still to pay</h2><p class="big">${money(upcoming.reduce((s, b) => s + b.amount, 0))}</p><p class="sub">${upcoming.length} bills due before the 30th</p></div>
    </section>
    <section class="grid-2 wide-left">
      <div class="card">
        <h2>Where the money went</h2>
        <div class="donut-wrap">${donutChart(slices)}${categoryLegend(slices)}</div>
      </div>
      <div class="card">
        <h2>Budget vs actual</h2>
        ${bars}
        <p class="tip">Groceries are the only line running hot — one more weekly shop is planned before the month ends.</p>
      </div>
    </section>
    <section class="grid-2">
      <div class="card">
        <h2>Coming up</h2>
        ${upcoming.map((b) => `<div class="bill-row"><div><div class="bill-name">${esc(b.name)}</div><div class="bill-meta">Due ${esc(b.due)}</div></div><span class="bill-amount">${money(b.amount)}</span></div>`).join('')}
        <p class="tip"><a href="#/bills">See all bills and mark them paid</a></p>
      </div>
      <div class="card">
        <h2>Latest spending</h2>
        <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th style="text-align:right">Amount</th></tr></thead><tbody>
        ${recent.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td><span class="tag ${categoryOf(t.category).id}">${esc(categoryLabel(t.category))}</span></td><td class="amount">${money(t.amount)}</td></tr>`).join('')}
        </tbody></table>
        <p class="tip"><a href="#/expenses">See every expense and add a new one</a></p>
      </div>
    </section>`;
}

function renderExpenses(filter) {
  const list = filter === 'all' ? state.transactions : state.transactions.filter((t) => t.category === filter);
  const sorted = [...list].sort((a, b) => b.date.localeCompare(a.date));
  const total = list.reduce((s, t) => s + t.amount, 0);
  const options = ['all', ...CATEGORIES.map((c) => c.id)].map((id) =>
    `<option value="${id}" ${id === filter ? 'selected' : ''}>${id === 'all' ? 'All categories' : esc(categoryLabel(id))}</option>`).join('');
  view.innerHTML = `
    <h1>Expenses</h1>
    <p class="lede">Every dollar the household spent in November. Add a purchase as it happens, filter by category, or remove a mistake.</p>
    <section class="card" style="margin-bottom:14px">
      <h2>Add an expense</h2>
      <form class="add-form" id="add-form">
        <label>Date<input type="date" name="date" value="2026-11-25" required></label>
        <label>What was it?<input type="text" name="desc" placeholder="e.g. Weekly shop — GreenMart" required></label>
        <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></label>
        <label>Amount ($)<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
        <div><button class="btn" type="submit">Add expense</button></div>
      </form>
    </section>
    <section class="card">
      <h2>November spending — ${money(total)}</h2>
      <p><label>Show <select id="filter" style="padding:6px 8px;border:1px solid #cfc6ae;border-radius:8px;font:inherit">${options}</select></label></p>
      <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th style="text-align:right">Amount</th><th></th></tr></thead><tbody>
      ${sorted.map(txRow).join('') || '<tr><td colspan="5">Nothing in this category yet.</td></tr>'}
      </tbody></table>
    </section>`;
  document.getElementById('filter').addEventListener('change', (e) => {
    location.hash = '#/expenses' + (e.target.value === 'all' ? '' : '?cat=' + e.target.value);
  });
  document.getElementById('add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amount = parseFloat(fd.get('amount'));
    if (!amount || amount <= 0) return;
    const nextId = Math.max(0, ...state.transactions.map((t) => t.id)) + 1;
    state.transactions.push({ id: nextId, date: fd.get('date'), desc: String(fd.get('desc')).trim(), category: fd.get('category'), amount: Math.round(amount * 100) / 100 });
    saveState();
    render();
  });
}

function renderPlanner() {
  const income = totalIncome();
  const byCat = spentByCategory();
  const needs = ['housing', 'food', 'transport', 'bills', 'health'].reduce((s, id) => s + state.budgets[id], 0);
  const wants = ['fun', 'kids'].reduce((s, id) => s + state.budgets[id], 0);
  const plannedTotal = CATEGORIES.reduce((s, c) => s + state.budgets[c.id], 0);
  const rows = CATEGORIES.map((c) => {
    const spent = byCat[c.id];
    return `<div class="bar-row"><span>${esc(c.label)}</span>${budgetBar(spent, state.budgets[c.id])}<span class="num">${money(spent)} of ${money(state.budgets[c.id])}</span></div>
    <p style="margin:2px 0 12px"><label style="font-size:13px;color:#6d7a72">Monthly budget for ${esc(c.label)}: $<input type="number" min="0" step="10" value="${state.budgets[c.id]}" data-budget="${c.id}" style="width:90px;padding:6px 8px;border:1px solid #cfc6ae;border-radius:8px;font:inherit"></label></p>`;
  }).join('');
  view.innerHTML = `
    <h1>Monthly planner</h1>
    <p class="lede">Set what each part of the household may cost this month, then watch actual spending fill the bars. The plan below totals ${money(plannedTotal)} against ${money(income)} of income.</p>
    <div class="rule">
      <strong>The 50 / 30 / 20 guide</strong>
      <p>Needs ${money(needs)} (${Math.round((needs / income) * 100)}% of income) · Wants ${money(wants)} (${Math.round((wants / income) * 100)}%) · Savings ${money(income - plannedTotal)} (${Math.round(((income - plannedTotal) / income) * 100)}%). The guide says 50 / 30 / 20; this household runs leaner on wants and saves more.</p>
    </div>
    <section class="card">
      <h2>November budgets</h2>
      ${rows}
      <button class="btn" id="save-plan">Save this plan</button>
      <span id="plan-saved" style="margin-left:10px;color:#1f5c46;font-weight:700"></span>
      <p class="tip">${esc(PLANNER_TIPS[0])} ${esc(PLANNER_TIPS[3])}</p>
    </section>
    <section class="card" style="margin-top:14px">
      <h2>Income for November</h2>
      ${HOUSEHOLD.income.map((x) => `<div class="bill-row"><div><div class="bill-name">${esc(x.source)}</div></div><span class="bill-amount">${money(x.amount)}</span></div>`).join('')}
      <div class="bill-row"><div><div class="bill-name">Total income</div></div><span class="bill-amount">${money(income)}</span></div>
    </section>`;
  document.getElementById('save-plan').addEventListener('click', () => {
    document.querySelectorAll('[data-budget]').forEach((input) => {
      const v = parseFloat(input.value);
      if (!Number.isNaN(v) && v >= 0) state.budgets[input.dataset.budget] = Math.round(v);
    });
    saveState();
    render();
    document.getElementById('plan-saved').textContent = 'Plan saved.';
  });
}

function renderGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  view.innerHTML = `
    <h1>Savings goals</h1>
    <p class="lede">${money(totalSaved)} saved toward ${money(totalTarget)} of goals. Every payday, ${money(400)} moves to savings before anything else — that is the rule that makes these bars move.</p>
    <section class="card" style="margin-bottom:14px">
      ${state.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<div class="goal">
          <div class="goal-head"><span>${esc(g.name)}</span><span>${money(g.saved)} of ${money(g.target)} · ${pct}%</span></div>
          <p class="goal-sub">${esc(g.note)}</p>
          ${budgetBar(g.saved, g.target)}
          <p style="margin:8px 0 0"><button class="btn small" data-add-goal="${g.id}" data-amount="50">Add $50</button> <button class="btn ghost small" data-add-goal="${g.id}" data-amount="100">Add $100</button></p>
        </div>`;
      }).join('')}
    </section>
    <section class="card">
      <h2>Start a new goal</h2>
      <form class="add-form" id="goal-form">
        <label>Goal name<input type="text" name="name" placeholder="e.g. Christmas presents" required></label>
        <label>Target amount ($)<input type="number" name="target" min="1" step="10" placeholder="500" required></label>
        <div><button class="btn" type="submit">Add goal</button></div>
      </form>
      <p class="tip">${esc(PLANNER_TIPS[2])}</p>
    </section>`;
  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const target = parseFloat(fd.get('target'));
    if (!target || target <= 0) return;
    const nextId = Math.max(0, ...state.goals.map((g) => g.id)) + 1;
    state.goals.push({ id: nextId, name: String(fd.get('name')).trim(), target: Math.round(target), saved: 0, note: 'New goal — add a little each payday and watch it grow.' });
    saveState();
    render();
  });
}

function renderBills() {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  view.innerHTML = `
    <h1>Bills</h1>
    <p class="lede">The household's recurring bills for November: ${money(paidTotal)} already paid, ${money(unpaidTotal)} still to go. Mark a bill paid the moment the money leaves the account.</p>
    <section class="card">
      <h2>November bills — ${state.bills.length} in all</h2>
      ${state.bills.map((b) => `<div class="bill-row">
        <div><div class="bill-name">${esc(b.name)}</div><div class="bill-meta">Due ${esc(b.due)} · ${b.paid ? '<span class="paid">Paid</span>' : '<span class="due-soon">Due soon</span>'}</div></div>
        <div style="display:flex;gap:10px;align-items:center"><span class="bill-amount">${money(b.amount)}</span><button class="btn ${b.paid ? 'ghost' : ''} small" data-toggle-bill="${b.id}">${b.paid ? 'Undo' : 'Mark paid'}</button></div>
      </div>`).join('')}
      <p class="tip">Rent, power and water are on direct debit. Everything else is paid by hand on the day it is due, so nothing is ever late.</p>
    </section>`;
}

function render() {
  const hash = location.hash || '#/';
  const [path, query] = hash.slice(2).split('?');
  const params = new URLSearchParams(query || '');
  const route = path === '' ? 'dashboard' : path;
  setActiveNav(route);
  if (route === 'expenses') renderExpenses(params.get('cat') || 'all');
  else if (route === 'planner') renderPlanner();
  else if (route === 'goals') renderGoals();
  else if (route === 'bills') renderBills();
  else renderDashboard();
  window.scrollTo(0, 0);
}

view.addEventListener('click', (e) => {
  const del = e.target.closest('[data-delete-tx]');
  if (del) {
    state.transactions = state.transactions.filter((t) => t.id !== Number(del.dataset.deleteTx));
    saveState();
    render();
    return;
  }
  const add = e.target.closest('[data-add-goal]');
  if (add) {
    const goal = state.goals.find((g) => g.id === Number(add.dataset.addGoal));
    if (goal) {
      goal.saved += Number(add.dataset.amount);
      saveState();
      render();
    }
    return;
  }
  const tog = e.target.closest('[data-toggle-bill]');
  if (tog) {
    const bill = state.bills.find((b) => b.id === Number(tog.dataset.toggleBill));
    if (bill) {
      bill.paid = !bill.paid;
      saveState();
      render();
    }
  }
});

window.addEventListener('hashchange', render);
render();
