// Hearth & Ledger seed data: the Alvarez household, November 2026.
// All figures are the household's own November budget. Amounts in US dollars.
export const HOUSEHOLD = {
  name: 'The Alvarez household',
  month: 'November 2026',
  members: 'Mara & Luis Alvarez, with Sofia (9) and Ben (6)',
  income: [
    { source: 'Mara — school nurse, Riverside Clinic', amount: 3850 },
    { source: 'Luis — delivery driver, Northline Logistics', amount: 2720 },
    { source: 'Weekend market stall (jam & pickles)', amount: 280 },
  ],
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1f5c46', budget: 1650 },
  { id: 'food', label: 'Groceries & food', color: '#e8a13c', budget: 920 },
  { id: 'transport', label: 'Transport', color: '#3d6e9e', budget: 480 },
  { id: 'bills', label: 'Utilities & bills', color: '#6b5ca8', budget: 410 },
  { id: 'kids', label: 'Kids & school', color: '#a05fa8', budget: 380 },
  { id: 'health', label: 'Health', color: '#2a8a7a', budget: 260 },
  { id: 'fun', label: 'Fun & eating out', color: '#b4442f', budget: 300 },
];

export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', desc: 'Rent — 14 Maple Court', category: 'housing', amount: 1450 },
  { id: 2, date: '2026-11-02', desc: 'Weekly shop — GreenMart', category: 'food', amount: 186.40 },
  { id: 3, date: '2026-11-03', desc: 'Electricity — City Power', category: 'bills', amount: 142.75 },
  { id: 4, date: '2026-11-04', desc: 'Petrol — Northside Fuels', category: 'transport', amount: 58.20 },
  { id: 5, date: '2026-11-06', desc: 'Sofia school trip deposit', category: 'kids', amount: 65.00 },
  { id: 6, date: '2026-11-07', desc: 'Weekly shop — GreenMart', category: 'food', amount: 174.90 },
  { id: 7, date: '2026-11-08', desc: 'Family pizza night', category: 'fun', amount: 42.50 },
  { id: 8, date: '2026-11-09', desc: 'Internet & phone — ConnectTel', category: 'bills', amount: 89.00 },
  { id: 9, date: '2026-11-10', desc: 'Ben new trainers', category: 'kids', amount: 54.99 },
  { id: 10, date: '2026-11-11', desc: 'Petrol — Northside Fuels', category: 'transport', amount: 61.40 },
  { id: 11, date: '2026-11-12', desc: 'Dentist check-up — Sofia', category: 'health', amount: 85.00 },
  { id: 12, date: '2026-11-13', desc: 'Weekly shop — GreenMart', category: 'food', amount: 198.25 },
  { id: 13, date: '2026-11-14', desc: 'Cinema — Saturday matinee', category: 'fun', amount: 38.00 },
  { id: 14, date: '2026-11-16', desc: 'Water bill — City Water', category: 'bills', amount: 64.30 },
  { id: 15, date: '2026-11-17', desc: 'Bus passes — Mara & Luis', category: 'transport', amount: 96.00 },
  { id: 16, date: '2026-11-18', desc: 'Weekly shop — GreenMart', category: 'food', amount: 171.60 },
  { id: 17, date: '2026-11-19', desc: 'Pharmacy — Ben inhaler', category: 'health', amount: 32.80 },
  { id: 18, date: '2026-11-20', desc: 'School lunches — November', category: 'kids', amount: 120.00 },
  { id: 19, date: '2026-11-21', desc: 'Takeaway — Friday treat', category: 'fun', amount: 27.90 },
  { id: 20, date: '2026-11-23', desc: 'Home insurance — monthly', category: 'housing', amount: 118.00 },
  { id: 21, date: '2026-11-24', desc: 'Weekly shop — GreenMart', category: 'food', amount: 182.55 },
  { id: 22, date: '2026-11-25', desc: 'Petrol — Northside Fuels', category: 'transport', amount: 55.75 },
];

export const BILLS = [
  { id: 1, name: 'Rent — 14 Maple Court', due: '1st of the month', amount: 1450, paid: true },
  { id: 2, name: 'Electricity — City Power', due: '3rd of the month', amount: 142.75, paid: true },
  { id: 3, name: 'Internet & phone — ConnectTel', due: '9th of the month', amount: 89.00, paid: true },
  { id: 4, name: 'Water — City Water', due: '16th of the month', amount: 64.30, paid: true },
  { id: 5, name: 'Home insurance', due: '23rd of the month', amount: 118.00, paid: true },
  { id: 6, name: 'Car insurance — family wagon', due: '28th of the month', amount: 96.50, paid: false },
  { id: 7, name: 'Sofia swimming lessons', due: '28th of the month', amount: 48.00, paid: false },
  { id: 8, name: 'Streaming & music', due: '30th of the month', amount: 24.99, paid: false },
];

export const GOALS = [
  { id: 1, name: 'Emergency fund — 3 months of rent', target: 4350, saved: 2980, note: '$98 a month keeps it growing. At this pace it is full by June 2027.' },
  { id: 2, name: 'Family holiday — lakeside cabin, July', target: 1800, saved: 1240, note: 'Cabin deposit of $450 is due in March. The market stall money goes here.' },
  { id: 3, name: 'Replace the washing machine', target: 620, saved: 415, note: 'The old one leaks on spin cycle. Nearly there — one more month.' },
];

export const PLANNER_TIPS = [
  'Pay yourself first: move savings on payday, before spending starts.',
  'Groceries are the biggest flexible cost. A weekly list and one shop a week keeps it under $200.',
  'Fun money is a budget line too. $300 a month, guilt-free, and it stops the blowouts.',
  'Check the planner every Sunday night — ten minutes, with a cup of tea.',
];
