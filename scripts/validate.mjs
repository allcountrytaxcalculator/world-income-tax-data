// Checks that the data files are complete and consistent. Exits with code 1 and a list of problems if not.
// Run: npm test   (also runs on every push, see .github/workflows/validate.yml)
import { countries, usStates, canadaProvinces, spainRegions, swissCantons, takeHome } from '../index.js';

const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);
const isRate = r => typeof r === 'number' && r >= 0 && r <= 1;

// [upper limit, rate] tables: limits rise, only the last one is null, rates are fractions
function pairs(where, table, rates = isRate) {
  if (!Array.isArray(table)) return fail(where, 'not a list');
  table.forEach(([limit, rate], i) => {
    if (!rates(rate)) fail(where, `band ${i + 1} has rate ${rate}`);
    const last = i === table.length - 1;
    if (limit === null && !last) fail(where, `band ${i + 1} has no top but is not the last`);
    if (limit !== null && (typeof limit !== 'number' || (i && table[i - 1][0] !== null && limit <= table[i - 1][0]))) fail(where, `band ${i + 1} limit ${limit} does not rise`);
  });
  if (table.length && table.at(-1)[0] !== null) fail(where, 'last band has a top; it should be null');
}
// {upTo, rate} or {from, rate} lists
function brackets(where, list, key) {
  list.forEach((b, i) => {
    if (!isRate(b.rate)) fail(where, `bracket ${i + 1} has rate ${b.rate}`);
    const v = b[key], prev = i ? list[i - 1][key] : null;
    if (key === 'upTo' && v === null && i !== list.length - 1) fail(where, `bracket ${i + 1} has no top but is not the last`);
    if (v !== null && prev !== null && i && v <= prev) fail(where, `bracket ${i + 1} ${key} ${v} does not rise`);
  });
}

// countries.json
const { taxYear, unitsPerUsd, countries: C } = countries;
if (!Number.isInteger(taxYear)) fail('countries.json', 'taxYear missing');
for (const [id, c] of Object.entries(C)) {
  const w = `countries.json ${id}`;
  for (const k of ['name', 'code', 'cur', 'note']) if (typeof c[k] !== 'string' || !c[k]) fail(w, `${k} missing`);
  if (!(c.cur in unitsPerUsd)) fail(w, `currency ${c.cur} has no rate in unitsPerUsd`);
  pairs(`${w} tax`, c.tax);
  if (!Array.isArray(c.soc)) fail(w, 'soc missing'); else c.soc.forEach((t, i) => pairs(`${w} soc ${i + 1}`, t));
  if (c.surtax) pairs(`${w} surtax`, c.surtax, r => typeof r === 'number' && r >= 0); // marginal relief bands can pass 100%
  if ('allow' in c && !(c.allow >= 0)) fail(w, `allow ${c.allow}`);
}
for (const [cur, v] of Object.entries(unitsPerUsd)) if (!(v > 0)) fail('countries.json unitsPerUsd', `${cur} is ${v}`);

// regional files
for (const [id, s] of Object.entries(usStates.states)) { if (!s.name || !(s.deduction >= 0)) fail(`us-states.json ${id}`, 'name or deduction missing'); brackets(`us-states.json ${id}`, s.brackets, 'from'); }
if (Object.keys(usStates.states).length !== 51) fail('us-states.json', `${Object.keys(usStates.states).length} states, expected 51`);
for (const [id, p] of Object.entries(canadaProvinces.provinces)) { if (!(p.basicPersonalAmount > 0)) fail(`canada-provinces.json ${id}`, 'basicPersonalAmount missing'); brackets(`canada-provinces.json ${id}`, p.brackets, 'upTo'); }
brackets('spain-regions.json stateScale', spainRegions.stateScale, 'upTo');
for (const [id, r] of Object.entries(spainRegions.regions)) brackets(`spain-regions.json ${id}`, r.brackets, 'upTo');
const n = swissCantons.grossSalary.length;
for (const k of ['federalTax', 'socialAndPension']) if (swissCantons[k].length !== n) fail('swiss-cantons.json', `${k} has ${swissCantons[k].length} values, grossSalary has ${n}`);
for (const [id, k] of Object.entries(swissCantons.cantons)) {
  if (k.cantonalAndCommunalTax.length !== n) fail(`swiss-cantons.json ${id}`, `${k.cantonalAndCommunalTax.length} values, expected ${n}`);
  if (k.cantonalAndCommunalTax.some((v, i) => i && v < k.cantonalAndCommunalTax[i - 1])) fail(`swiss-cantons.json ${id}`, 'tax falls as salary rises');
}

// take-home.csv
const ids = new Set(Object.keys(C));
if (takeHome.length !== ids.size) fail('take-home.csv', `${takeHome.length} rows, countries.json has ${ids.size}`);
for (const r of takeHome) {
  const w = `take-home.csv ${r.id}`;
  if (!ids.has(r.id)) fail(w, 'id not in countries.json');
  for (const s of ['30k', '60k', '120k']) {
    const g = r[`gross_${s}_usd_local`], t = r[`take_home_${s}_usd_local`], sh = r[`share_taken_${s}_usd`];
    if (!(g > 0) || !(t > 0) || t > g) fail(w, `${s}: gross ${g}, take-home ${t}`);
    if (!isRate(sh) || Math.abs(1 - t / g - sh) > 0.001) fail(w, `${s}: share_taken ${sh} does not match ${t} of ${g}`);
  }
  if ((r.trap_from_local === null) !== (r.trap_to_local === null)) fail(w, 'trap range has one end only');
  if (r.trap_from_local !== null && r.trap_to_local <= r.trap_from_local) fail(w, 'trap range does not rise');
}

if (problems.length) { console.error(`${problems.length} problem(s):\n` + problems.map(p => '  ' + p).join('\n')); process.exit(1); }
console.log(`data is valid: ${ids.size} countries, ${Object.keys(usStates.states).length} US states, ${Object.keys(canadaProvinces.provinces).length} provinces, ${Object.keys(spainRegions.regions).length} regions, ${Object.keys(swissCantons.cantons).length} cantons, ${takeHome.length} CSV rows`);
