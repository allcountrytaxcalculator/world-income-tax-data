<p align="center">
  <a href="https://allcountrytaxcalculator.com/"><img src="assets/logo.svg" width="88" height="88" alt="AllCountryTaxCalculator logo"></a>
</p>

<h1 align="center">World income tax data 2026</h1>

<p align="center">Income tax brackets, allowances and employee social contributions for 76 countries, every US state, Canadian province, Spanish region and Swiss canton. Open JSON and CSV, free to use with credit.</p>

<p align="center">
<!-- BEGIN:badges -->
<a href="https://github.com/allcountrytaxcalculator/world-income-tax-data/actions/workflows/validate.yml"><img src="https://github.com/allcountrytaxcalculator/world-income-tax-data/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/data-CC%20BY%204.0-2f6feb" alt="Data license: CC BY 4.0"></a>
<img src="https://img.shields.io/badge/tax%20year-2026-2f6feb" alt="Tax year 2026">
<a href="docs/countries.md"><img src="https://img.shields.io/badge/countries-76-1f883d" alt="76 countries"></a>
<a href="docs/regions.md"><img src="https://img.shields.io/badge/states%2C%20provinces%2C%20regions%2C%20cantons-105-1f883d" alt="105 states, provinces, regions and cantons"></a>
<img src="https://img.shields.io/badge/format-JSON%20%7C%20CSV-6e7781" alt="Formats: JSON and CSV">
<!-- END:badges -->
</p>

<p align="center">
  <a href="#whats-inside">What's inside</a> ·
  <a href="#use-it">Use it</a> ·
  <a href="#a-look-at-the-data">A look at the data</a> ·
  <a href="docs/schema.md">Field reference</a> ·
  <a href="#sources-and-limits">Sources and limits</a> ·
  <a href="#license-and-credit">License</a>
</p>

---

These are the tables behind the calculators on [AllCountryTaxCalculator](https://allcountrytaxcalculator.com/): one record per country with its tax bands, allowance, credits and contribution rates, the brackets of every US state, Canadian province and Spanish region, Swiss cantonal tax at 16 salaries, and a CSV with take-home pay already worked out. Amounts are yearly and in local currency, rates are fractions (`0.2` is 20%), and a band limit of `null` has no top.

## What's inside

<!-- BEGIN:coverage -->
| File | Covers | Records | Year |
|---|---|--:|---|
| [`countries.json`](data/countries.json) | National income tax bands, allowances, credits and employee social contributions | 77 | 2026 |
| [`us-states.json`](data/us-states.json) | State income tax brackets and standard deduction, single filer | 51 | 2026 |
| [`canada-provinces.json`](data/canada-provinces.json) | Provincial brackets and basic personal amount | 13 | 2026 |
| [`spain-regions.json`](data/spain-regions.json) | State scale and regional scales | 15 | income year 2025 |
| [`swiss-cantons.json`](data/swiss-cantons.json) | Federal, cantonal and communal tax at 16 salaries | 26 | 2026 |
| [`take-home.csv`](data/take-home.csv) | Take-home pay at USD 30k, 60k and 120k, and tax trap ranges | 77 | 2026 |
<!-- END:coverage -->

Every record, as a readable table: [all countries](docs/countries.md) · [US states, provinces, regions and cantons](docs/regions.md).

## Use it

**No install.** Each file has a stable address, served with CORS by jsDelivr:

```
https://cdn.jsdelivr.net/gh/allcountrytaxcalculator/world-income-tax-data@main/data/countries.json
```

The same files are also on the site: `https://allcountrytaxcalculator.com/api/countries.json`.

**JavaScript** (Node 18 or later):

```
npm install github:allcountrytaxcalculator/world-income-tax-data
```

```js
import { countries, bands } from 'world-income-tax-data';

const uk = countries.countries.uk;
const salary = 40000;
const incomeTax = bands(Math.max(0, salary - uk.allow), uk.tax);          // 5486
const insurance = uk.soc.reduce((sum, t) => sum + bands(salary, t), 0);   // 2194.40
console.log(salary - incomeTax - insurance);                              // 32319.60
```

That is the full method for the UK. Other countries add credits, deductions or surtaxes; [the field reference](docs/schema.md) gives the order to apply them. For results without the sums, read `take-home.csv`.

**Python:**

```python
import csv, json
rows = list(csv.DictReader(open("data/take-home.csv", encoding="utf-8")))
best = max(rows, key=lambda r: 1 - float(r["share_taken_60k_usd"]))
print(best["country"], best["take_home_60k_usd_local"], best["currency"])

states = json.load(open("data/us-states.json"))["states"]
print(states["ca"]["brackets"][-1])   # California's top bracket
```

**Spreadsheet:** open `data/take-home.csv` in Excel, Google Sheets or Numbers. One row per country.

**Example script:** `node examples/take-home.mjs` prints the ten countries that keep the most of USD 60,000 and every tax trap.

## A look at the data

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="charts/take-home-60k-dark.svg">
  <img src="charts/take-home-60k-light.svg" alt="Bar chart: share of a USD 60,000 salary kept after income tax and employee contributions, in every country">
</picture>

### Where an employee keeps the most of USD 60,000

<!-- BEGIN:most -->
| Country | Currency | Salary (USD 60k) | Take-home | Kept |
|---|---|--:|--:|--:|
| United Arab Emirates | AED | 220,000 | 220,000 | 100.0% |
| Saudi Arabia | SAR | 230,000 | 230,000 | 100.0% |
| Qatar | QAR | 220,000 | 220,000 | 100.0% |
| Kuwait | KWD | 18,000 | 18,000 | 100.0% |
| Oman | OMR | 23,000 | 23,000 | 100.0% |
| Bahrain | BHD | 23,000 | 22,770 | 99.0% |
| Taiwan | TWD | 1,900,000 | 1,699,400 | 89.4% |
| Hong Kong | HKD | 470,000 | 414,750 | 88.2% |
| Monaco | EUR | 53,000 | 45,734 | 86.3% |
| Switzerland | CHF | 48,000 | 40,635 | 84.7% |
<!-- END:most -->

### Where an employee keeps the least

<!-- BEGIN:least -->
| Country | Currency | Salary (USD 60k) | Take-home | Kept |
|---|---|--:|--:|--:|
| Tunisia | TND | 190,000 | 110,192 | 58.0% |
| Ethiopia | ETB | 9,300,000 | 5,418,600 | 58.3% |
| Romania | RON | 270,000 | 157,950 | 58.5% |
| Uganda | UGX | 250,000,000 | 150,841,000 | 60.3% |
| Lithuania | EUR | 53,000 | 32,065 | 60.5% |
| Slovenia | EUR | 53,000 | 32,113 | 60.6% |
| Germany | EUR | 53,000 | 32,625 | 61.6% |
| Sri Lanka | LKR | 18,000,000 | 11,208,000 | 62.3% |
| Poland | PLN | 230,000 | 144,710 | 62.9% |
| Denmark | DKK | 390,000 | 245,878 | 63.1% |
<!-- END:least -->

### Tax traps: where a raise is taxed hardest

<!-- BEGIN:traps -->
25 countries have a salary range where a raise loses more than it does at about USD 1,000,000. An empty rate in the CSV marks a step, where a small raise lowers take-home pay.

| Country | Currency | Range | Share of a raise lost |
|---|---|---|--:|
| El Salvador | USD | 6,599 to 6,601 | Step: take-home falls |
| India | INR | 1,274,939 to 1,345,561 | 104.0% |
| South Korea | KRW | 119,999,165 to 120,599,835 | 95.8% |
| Scotland | GBP | 99,999 to 125,141 | 69.5% |
| United Kingdom | GBP | 100,000 to 125,141 | 62.0% |
| Netherlands | EUR | 78,426 to 132,920 | 56.0% |
| Brazil | BRL | 59,994 to 101,706 | 54.8% |
| Germany | EUR | 92,530 to 101,400 | 52.6% |
| Greece | EUR | 46,173 to 93,143 | 51.5% |
| Luxembourg | EUR | 60,538 to 166,280 | 50.2% |
| Poland | PLN | 139,061 to 282,600 | 49.1% |
| Uruguay | UYU | 1,235,498 to 3,465,833 | 44.6% |
| Lithuania | EUR | 83,237 to 138,729 | 44.5% |
| Slovakia | EUR | 77,472 to 201,168 | 44.4% |
| Croatia | EUR | 9,000 to 143,496 | 44.0% |
| Cyprus | EUR | 47,430 to 68,904 | 38.0% |
| Czech Republic | CZK | 1,762,805 to 2,350,415 | 34.6% |
| Dominican Republic | DOP | 867,025 to 5,573,486 | 30.9% |
| Serbia | RSD | 0 to 8,793,835 | 29.9% |
| Egypt | EGP | 101,117 to 200,304 | 28.8% |
| Montenegro | EUR | 8,400 to 75,453 | 27.5% |
| Singapore | SGD | 51,250 to 95,999 | 25.6% |
| Bulgaria | EUR | 0 to 26,282 | 22.4% |
| Hong Kong | HKD | 294,998 to 359,998 | 22.0% |
| Monaco | EUR | 0 to 390,432 | 19.0% |
<!-- END:traps -->

### US states

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="charts/us-state-top-rate-dark.svg">
  <img src="charts/us-state-top-rate-light.svg" alt="Bar chart: top state income tax rate in every US state">
</picture>

## Sources and limits

The figures come from each country's tax authority, PwC Worldwide Tax Summaries, the Tax Foundation (US states), the CRA and Revenu Québec (Canada), the Agencia Tributaria (Spain) and the Swiss Federal Tax Administration. They were checked in December 2026. Each country's `note` field says what its record leaves out.

These are simplified estimates for a single employee, using one national schedule per country. Exchange rates in `unitsPerUsd` are fixed round figures for comparing countries, not live rates. Do not use the files to file a tax return.

The files change when a country publishes new rates, usually at the start of its tax year. Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Contributing

Found a wrong figure? [Open a data correction](https://github.com/allcountrytaxcalculator/world-income-tax-data/issues/new?template=data-correction.yml) with a link to the official source. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License and credit

The data in `data/` is licensed under [CC BY 4.0](LICENSE): you may use, share and change it, including for commercial work, as long as you give credit with a link:

```
Tax data: AllCountryTaxCalculator (https://allcountrytaxcalculator.com/), CC BY 4.0
```

The code (`index.js`, `scripts/`, `examples/`) is [MIT](LICENSE-CODE). To cite the dataset in a paper, use the **Cite this repository** button or [CITATION.cff](CITATION.cff).
