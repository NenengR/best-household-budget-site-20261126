// charts.js: small SVG chart builders used by the dashboard and planner.
// No library, no network: every chart is drawn from the household's own figures.
export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function donutChart(slices, size = 190) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const stroke = 26;
  let offset = 25;
  const parts = slices.map((s) => {
    const frac = s.value / total;
    const dash = frac * 100;
    const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}" stroke-dasharray="${dash.toFixed(2)} ${(100 - dash).toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" pathLength="100" />`;
    offset -= dash;
    return seg;
  }).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category chart">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#efe8d6" stroke-width="${stroke}" />
    ${parts}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#25312b">${money(total)}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6d7a72">spent in November</text>
  </svg>`;
}

export function budgetBar(spent, budget) {
  const pct = Math.min(100, Math.round((spent / budget) * 100));
  const cls = spent > budget ? 'bar-fill over' : pct >= 85 ? 'bar-fill amber' : 'bar-fill';
  return `<div class="bar-track"><div class="${cls}" style="width:${pct}%"></div></div>`;
}

export function categoryLegend(slices) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  return '<ul class="legend">' + slices.map((s) =>
    `<li><span class="dot" style="background:${s.color}"></span>${s.label}<span class="amt">${money(s.value)} · ${Math.round((s.value / total) * 100)}%</span></li>`
  ).join('') + '</ul>';
}
