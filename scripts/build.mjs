// Writes everything in this repo that is made from data/: the tables inside README.md, the charts, docs/ and datapackage.json.
// Run after changing anything in data/:  npm run build
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { countries, usStates, canadaProvinces, spainRegions, swissCantons, takeHome } from '../index.js';

const root = new URL('../', import.meta.url);
const write = (path, text) => { const url = new URL(path, root); mkdirSync(new URL('.', url), { recursive: true }); writeFileSync(url, text); };
const SITE = 'https://allcountrytaxcalculator.com';
const C = countries.countries, rows = takeHome;
const pct = (x, d = 1) => (x * 100).toFixed(d) + '%';
const num = x => Math.round(x).toLocaleString('en-US');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const nations = Object.values(C).filter(c => !c.part).length; // Scotland is part of the UK
const kept60 = r => 1 - r.share_taken_60k_usd;

// ---------- charts: one horizontal bar per row, a light and a dark copy for GitHub's two themes ----------
const THEME = { light: { bar: '#4263e6', text: '#1a1c21', muted: '#555c69', grid: '#d5d9e1' }, dark: { bar: '#7b97f2', text: '#e6e8ec', muted: '#a3aab6', grid: '#33373f' } };
function barChart(file, title, sub, items, max, label) {
  const W = 760, left = 200, right = 70, top = 74, row = 17, plot = W - left - right, H = top + items.length * row + 40;
  for (const [mode, t] of Object.entries(THEME)) {
    const grid = [0, .25, .5, .75, 1].map(f => { const x = left + f * plot;
      return `<line x1="${x}" y1="${top - 6}" x2="${x}" y2="${top + items.length * row}" stroke="${t.grid}"/><text x="${x}" y="${top + items.length * row + 16}" text-anchor="middle" fill="${t.muted}" font-size="11">${f ? label(f * max) : "0%"}</text>`; }).join('');
    const bars = items.map(([name, v], i) => { const y = top + i * row, w = Math.max(0, v / max * plot);
      return `<text x="${left - 8}" y="${y + 11}" text-anchor="end" fill="${t.text}" font-size="12">${esc(name)}</text>` +
        (w ? `<rect x="${left}" y="${y + 3}" width="${w.toFixed(1)}" height="${row - 6}" rx="3" fill="${t.bar}"/>` : '') +
        `<text x="${left + w + 6}" y="${y + 11}" fill="${t.muted}" font-size="11">${label(v)}</text>`; }).join('');
    write(`charts/${file}-${mode}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="-apple-system, Segoe UI, Arial, sans-serif" role="img" aria-label="${esc(title)}">
<text x="0" y="22" fill="${t.text}" font-size="16" font-weight="700">${esc(title)}</text>
<text x="0" y="42" fill="${t.muted}" font-size="12">${esc(sub)}</text>
${grid}${bars}</svg>
`);
  }
}
barChart('take-home-60k', `Share of a USD 60,000 salary kept, ${countries.taxYear}`, `After income tax and employee contributions. Single employee, ${nations} countries and Scotland. Source: ${SITE.slice(8)}`,
  [...rows].sort((a, b) => kept60(b) - kept60(a)).map(r => [r.country, kept60(r)]), 1, v => pct(v, 0));
const stateTop = Object.values(usStates.states).map(s => [s.name, s.brackets.length ? s.brackets.at(-1).rate : 0]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
barChart('us-state-top-rate', `Top state income tax rate, ${usStates.taxYear}`, `Single filer, state tax only (federal tax is the same everywhere). Source: ${SITE.slice(8)}`,
  stateTop, Math.ceil(stateTop[0][1] * 100) / 100, v => v ? pct(v) : 'None');

// ---------- docs/countries.md ----------
const topRate = c => c.tax.at(-1)[1];
const byId = Object.fromEntries(rows.map(r => [r.id, r]));
write('docs/countries.md', `# Countries

Every country in \`data/countries.json\`, ${countries.taxYear}. "Top rate" is the highest income tax band in our model, so where the model folds a local tax into the bands (marked in the note) it includes it. "Kept" is the share of a salary worth USD 60,000 that a single employee keeps after income tax and employee contributions, from \`data/take-home.csv\`.

Made by \`npm run build\` from the data files. Do not edit by hand.

| Country | Currency | Tax-free allowance | Bands | Top rate | Kept of USD 60k | Note |
|---|---|--:|--:|--:|--:|---|
${Object.entries(C).sort(([, a], [, b]) => a.name.localeCompare(b.name)).map(([id, c]) =>
  `| ${c.name}${c.part ? ' (part of the UK)' : ''} | ${c.cur} | ${c.allow ? num(c.allow) : 'None'} | ${c.tax.length} | ${pct(topRate(c))} | ${byId[id] ? pct(kept60(byId[id])) : ''} | ${c.note.replace(/\|/g, '/')} |`).join('\n')}

Exchange rates used for "USD 60k": \`unitsPerUsd\` in the same file. They are fixed round figures, not live rates.
`);

// ---------- docs/regions.md ----------
const cantonAt = 6; // CHF 100,000 in grossSalary
const chGross = swissCantons.grossSalary[cantonAt];
const spainTop = spainRegions.stateScale.at(-1).rate;
write('docs/regions.md', `# US states, Canadian provinces, Spanish regions and Swiss cantons

Made by \`npm run build\` from the data files. Do not edit by hand.

## US states (${usStates.taxYear}, single filer)

State income tax only. Federal income tax, Social Security and Medicare are the \`us\` record in \`countries.json\`.

| State | Standard deduction | Brackets | Top rate |
|---|--:|--:|--:|
${Object.values(usStates.states).map(s => `| ${s.name} | ${s.deduction ? num(s.deduction) : 'None'} | ${s.brackets.length} | ${s.brackets.length ? pct(s.brackets.at(-1).rate, 2) : 'No tax on wages'} |`).join('\n')}

## Canadian provinces and territories (${canadaProvinces.taxYear})

Provincial tax only. The basic credit is the lowest rate times the basic personal amount. Ontario's surtax is not in the file.

| Province or territory | Basic personal amount | Brackets | Top rate |
|---|--:|--:|--:|
${Object.values(canadaProvinces.provinces).map(p => `| ${p.name} | ${num(p.basicPersonalAmount)} | ${p.brackets.length} | ${pct(p.brackets.at(-1).rate, 2)} |`).join('\n')}

## Spanish regions (income year ${spainRegions.incomeYear})

Spanish income tax adds the state scale (top rate ${pct(spainTop, 2)}) to the scale of the region. The Basque Country and Navarre are not covered.

| Region | Top regional rate | Top combined rate |
|---|--:|--:|
${Object.values(spainRegions.regions).map(r => `| ${r.name} | ${pct(r.brackets.at(-1).rate, 2)} | ${pct(r.brackets.at(-1).rate + spainTop, 2)} |`).join('\n')}

## Swiss cantons (${swissCantons.taxYear}, capital of each canton)

Results from the Swiss Federal Tax Administration's calculator at a gross salary of CHF ${num(chGross)}. Federal tax CHF ${num(swissCantons.federalTax[cantonAt])} and social insurance with pension CHF ${num(swissCantons.socialAndPension[cantonAt])} are the same in every canton.

| Canton | Capital | Cantonal and communal tax | Total deductions | Kept |
|---|---|--:|--:|--:|
${Object.values(swissCantons.cantons).map(k => { const local = k.cantonalAndCommunalTax[cantonAt], total = local + swissCantons.federalTax[cantonAt] + swissCantons.socialAndPension[cantonAt];
  return [k, local, total]; }).sort((a, b) => a[2] - b[2]).map(([k, local, total]) => `| ${k.name} | ${k.capital} | ${num(local)} | ${num(total)} | ${pct(1 - total / chGross)} |`).join('\n')}
`);

// ---------- README.md: the parts between <!-- BEGIN:x --> and <!-- END:x --> ----------
const regionCount = Object.keys(usStates.states).length + Object.keys(canadaProvinces.provinces).length + Object.keys(spainRegions.regions).length + Object.keys(swissCantons.cantons).length;
const traps = rows.filter(r => r.trap_from_local !== null);
const sorted = [...rows].sort((a, b) => kept60(b) - kept60(a));
const line = r => `| ${r.country} | ${r.currency} | ${num(r.gross_60k_usd_local)} | ${num(r.take_home_60k_usd_local)} | ${pct(kept60(r))} |`;
const HEAD = '| Country | Currency | Salary (USD 60k) | Take-home | Kept |\n|---|---|--:|--:|--:|';
const blocks = {
  badges: [ // HTML, not markdown: GitHub does not read markdown inside the centred <p>
    ['Validate', 'https://github.com/allcountrytaxcalculator/world-income-tax-data/actions/workflows/validate.yml/badge.svg', 'https://github.com/allcountrytaxcalculator/world-income-tax-data/actions/workflows/validate.yml'],
    ['Data license: CC BY 4.0', 'https://img.shields.io/badge/data-CC%20BY%204.0-2f6feb', 'LICENSE'],
    [`Tax year ${countries.taxYear}`, `https://img.shields.io/badge/tax%20year-${countries.taxYear}-2f6feb`],
    [`${nations} countries`, `https://img.shields.io/badge/countries-${nations}-1f883d`, 'docs/countries.md'],
    [`${regionCount} states, provinces, regions and cantons`, `https://img.shields.io/badge/states%2C%20provinces%2C%20regions%2C%20cantons-${regionCount}-1f883d`, 'docs/regions.md'],
    ['Formats: JSON and CSV', 'https://img.shields.io/badge/format-JSON%20%7C%20CSV-6e7781']]
    .map(([alt, img, href]) => href ? `<a href="${href}"><img src="${img}" alt="${alt}"></a>` : `<img src="${img}" alt="${alt}">`).join('\n'),
  coverage: `| File | Covers | Records | Year |
|---|---|--:|---|
| [\`countries.json\`](data/countries.json) | National income tax bands, allowances, credits and employee social contributions | ${Object.keys(C).length} | ${countries.taxYear} |
| [\`us-states.json\`](data/us-states.json) | State income tax brackets and standard deduction, single filer | ${Object.keys(usStates.states).length} | ${usStates.taxYear} |
| [\`canada-provinces.json\`](data/canada-provinces.json) | Provincial brackets and basic personal amount | ${Object.keys(canadaProvinces.provinces).length} | ${canadaProvinces.taxYear} |
| [\`spain-regions.json\`](data/spain-regions.json) | State scale and regional scales | ${Object.keys(spainRegions.regions).length} | income year ${spainRegions.incomeYear} |
| [\`swiss-cantons.json\`](data/swiss-cantons.json) | Federal, cantonal and communal tax at ${swissCantons.grossSalary.length} salaries | ${Object.keys(swissCantons.cantons).length} | ${swissCantons.taxYear} |
| [\`take-home.csv\`](data/take-home.csv) | Take-home pay at USD 30k, 60k and 120k, and tax trap ranges | ${rows.length} | ${countries.taxYear} |`,
  most: `${HEAD}\n${sorted.slice(0, 10).map(line).join('\n')}`,
  least: `${HEAD}\n${sorted.slice(-10).reverse().map(line).join('\n')}`,
  traps: `${traps.length} countries have a salary range where a raise loses more than it does at about USD 1,000,000. An empty rate in the CSV marks a step, where a small raise lowers take-home pay.

| Country | Currency | Range | Share of a raise lost |
|---|---|---|--:|
${[...traps].sort((a, b) => (b.trap_rate_on_raise ?? 9) - (a.trap_rate_on_raise ?? 9)).map(r => `| ${r.country} | ${r.currency} | ${num(r.trap_from_local)} to ${num(r.trap_to_local)} | ${r.trap_rate_on_raise === null ? 'Step: take-home falls' : pct(r.trap_rate_on_raise)} |`).join('\n')}`,
};
let readme = readFileSync(new URL('README.md', root), 'utf8');
for (const [name, text] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- BEGIN:${name} -->)[\\s\\S]*?(<!-- END:${name} -->)`);
  if (!re.test(readme)) throw new Error(`README.md has no <!-- BEGIN:${name} --> block`);
  readme = readme.replace(re, (m, a, b) => `${a}\n${text}\n${b}`);
}
write('README.md', readme);

// ---------- datapackage.json (Frictionless Data), so data portals can read the files ----------
const csvType = c => ['id', 'country', 'currency'].includes(c) ? 'string' : 'number';
write('datapackage.json', JSON.stringify({
  name: 'world-income-tax-data', title: `World income tax data ${countries.taxYear}`, version: JSON.parse(readFileSync(new URL('package.json', root), 'utf8')).version,
  description: `Income tax bands, allowances and employee social contributions for ${nations} countries, with US states, Canadian provinces, Spanish regions and Swiss cantons, and take-home pay results.`,
  homepage: `${SITE}/api/`, licenses: [{ name: 'CC-BY-4.0', path: 'https://creativecommons.org/licenses/by/4.0/', title: 'Creative Commons Attribution 4.0' }],
  sources: [{ title: 'AllCountryTaxCalculator', path: SITE }],
  resources: [
    ...['countries', 'us-states', 'canada-provinces', 'spain-regions', 'swiss-cantons'].map(n => ({ name: n, path: `data/${n}.json`, format: 'json', mediatype: 'application/json' })),
    { name: 'take-home', path: 'data/take-home.csv', format: 'csv', mediatype: 'text/csv', schema: { fields: Object.keys(rows[0]).map(c => ({ name: c, type: csvType(c) })) } }],
}, null, 2) + '\n');

console.log(`built: README blocks ${Object.keys(blocks).length}, charts 4, docs 2, datapackage.json (${nations} countries, ${regionCount} regions, ${traps.length} traps)`);
