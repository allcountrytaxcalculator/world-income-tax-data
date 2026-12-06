// Ranks countries by how much of a USD 60,000 salary an employee keeps, and lists the tax traps.
// Run from the repo root: node examples/take-home.mjs   (Node 18 or later, no packages)
import { readFileSync } from 'node:fs';

const [head, ...lines] = readFileSync(new URL('../data/take-home.csv', import.meta.url), 'utf8').trim().split('\n');
const cols = head.split(',');
const rows = lines.map(line => Object.fromEntries(line.split(',').map((v, i) => [cols[i], v])));

const kept = r => 1 - Number(r.share_taken_60k_usd);
const pct = x => (x * 100).toFixed(1) + '%';

console.log('Share of a USD 60,000 salary kept after income tax and employee contributions\n');
for (const r of [...rows].sort((a, b) => kept(b) - kept(a)).slice(0, 10)) console.log(pct(kept(r)).padStart(6), r.country);

console.log('\nTax traps: salary ranges where a raise is taxed far harder than the pay before it\n');
for (const r of rows.filter(r => r.trap_from_local))
  console.log(`${r.country}: ${r.currency} ${Number(r.trap_from_local).toLocaleString('en')} to ${Number(r.trap_to_local).toLocaleString('en')}, ` +
    (r.trap_rate_on_raise ? `${pct(Number(r.trap_rate_on_raise))} of a raise goes` : 'a step: a small raise can lower take-home pay')); // an empty rate marks a step, not a band
