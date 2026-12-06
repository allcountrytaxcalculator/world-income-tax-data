// The data files as JavaScript objects, plus the band function every table in them uses.
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL(`./data/${file}`, import.meta.url), 'utf8');
const json = file => JSON.parse(read(file));

export const countries = json('countries.json');
export const usStates = json('us-states.json');
export const canadaProvinces = json('canada-provinces.json');
export const spainRegions = json('spain-regions.json');
export const swissCantons = json('swiss-cantons.json');

const [head, ...lines] = read('take-home.csv').trim().split('\n');
const cols = head.split(',');
/** One row per country from take-home.csv. Empty cells are null, numbers are numbers. */
export const takeHome = lines.map(line => Object.fromEntries(line.split(',').map((v, i) => [cols[i], v === '' ? null : Number.isNaN(Number(v)) ? v : Number(v)])));

/**
 * Tax on `amount` from a table of [upper limit, rate] pairs, as used by `tax`, `soc` and `surtax` in countries.json.
 * A limit of null means the band has no top. Example: bands(27430, countries.countries.uk.tax) === 5486
 */
export function bands(amount, table) {
  let tax = 0, floor = 0;
  for (const [limit, rate] of table) {
    const top = limit === null ? amount : Math.min(amount, limit);
    if (top > floor) tax += (top - floor) * rate;
    if (limit === null || amount <= limit) break;
    floor = limit;
  }
  return tax;
}
