<p align="center">
  <a href="https://allcountrytaxcalculator.com/"><img src="assets/logo.svg" width="88" height="88" alt="AllCountryTaxCalculator logo"></a>
</p>

<h1 align="center">World income tax data 2026</h1>

<p align="center">Income tax brackets, allowances and employee social contributions for 76 countries, every US state, Canadian province, Spanish region and Swiss canton. Open JSON and CSV, explained with worked examples, free to use with credit.</p>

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
  <a href="#how-income-tax-on-a-salary-works">How it works</a> ·
  <a href="#worked-examples-from-the-data">Worked examples</a> ·
  <a href="#use-it">Use it</a> ·
  <a href="#a-look-at-the-data">The data</a> ·
  <a href="#questions">Questions</a> ·
  <a href="docs/schema.md">Field reference</a> ·
  <a href="#license-and-credit">License</a>
</p>

---

This repository holds the tables behind the calculators on [AllCountryTaxCalculator](https://allcountrytaxcalculator.com/): one record per country with its tax bands, allowance, credits and contribution rates, the brackets of every US state, Canadian province and Spanish region, Swiss cantonal tax at 16 salaries, and a CSV with take-home pay already worked out. It also explains how to use them: what each number means, the order to apply them in, and worked examples you can check by hand.

Three rules hold everywhere. Amounts are yearly and in the local currency. Rates are fractions, so `0.2` is 20%. A band limit of `null` means the band has no top.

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

Every record, as a readable table: [all countries](docs/countries.md) · [US states, provinces, regions and cantons](docs/regions.md) · [every field explained](docs/schema.md).

## How income tax on a salary works

Almost every country in the files follows the same five steps. Knowing them makes any record easy to read.

1. **Gross pay.** The salary before anything is taken off. In the files it is always yearly.
2. **Employee social contributions** (`soc`). Pension, health, unemployment or social security charges, worked out on gross pay. Many have a ceiling, written as a band whose rate drops to `0` above a limit. In some countries (`socDed: true`) they are taken off before income tax, so they also lower the tax.
3. **Allowance and deductions** (`allow`, `deduct`, `deductPct`). A slice of income that is not taxed: the UK personal allowance, the US standard deduction, a work expense deduction. What is left is **taxable income**.
4. **Tax bands** (`tax`). Taxable income is cut into slices, and each slice is taxed at its own rate. Moving into a higher band only changes the rate on the money inside that band, never on the money below it. A raise can never make the income you already had more expensive, except where a rule says otherwise, which is what a tax trap is.
5. **Credits, rebates and surcharges** (`credit`, `rebateBelow`, `surtax`, `surcharge`). Adjustments to the tax itself, not to income. A credit takes an amount off the bill; a surcharge or surtax adds a share on top.

**Take-home pay** is gross pay minus income tax minus employee contributions. Two rates describe the result:

- The **effective rate**: tax and contributions divided by gross pay. This is what share of your pay goes, on average.
- The **marginal rate**: the share of the next unit of pay that goes. This is what a raise, a bonus or overtime is really worth.

The effective rate is always lower than the marginal rate in a normal progressive system, because the lower bands are still taxed at lower rates. Our guide [effective vs marginal tax rate](https://allcountrytaxcalculator.com/guides/effective-vs-marginal-tax-rate/) goes deeper, and [social security contributions explained](https://allcountrytaxcalculator.com/guides/social-security-contributions/) covers step 2.

## Worked examples from the data

Each figure below is calculated from the files by `npm run build`, and the build stops if the UK or US sums stop matching `take-home.csv`. So the examples stay correct when the data changes.

<!-- BEGIN:guide -->
### The UK: the method in full

Take a salary of £40,000 in England. The record `countries.uk` gives a personal allowance (`allow`) of £12,570, so £27,430 is taxable. The first band, up to £37,700 of taxable income, is taxed at 20%:

| Step | Sum | Amount |
|---|---|--:|
| Taxable income | 40,000 − 12,570 | £27,430 |
| Income tax | 27,430 × 20% | £5,486.00 |
| National Insurance | (40,000 − 12,570) × 8% | £2,194.40 |
| **Take-home pay** | 40,000 − tax − NI | **£32,319.60** |

That is £2,693.30 a month. The **effective rate**, everything taken divided by pay, is 19.2%. The **marginal rate**, what the next pound loses, is 28%: 20% tax plus 8% National Insurance. The two numbers answer different questions. The effective rate tells you what share of your pay you keep; the marginal rate tells you what a raise or a bonus is worth.

The UK record also has `allowTaper`: above £100,000, the allowance shrinks by £1 for every £2 earned. Between £100,000 and £125,141 each extra pound costs 40% tax, plus 20% more because half a pound of allowance disappears, plus 2% National Insurance. That is the 62% in the `trap_rate_on_raise` column, higher than the 45% top rate above it. Official rates: [gov.uk income tax rates](https://www.gov.uk/income-tax-rates) and [National Insurance rates](https://www.gov.uk/national-insurance-rates-letters). Try it on the [UK salary calculator](https://allcountrytaxcalculator.com/united-kingdom/tax-calculator/uk-salary-calculator/).

### The United States: federal tax plus payroll tax

On $60,000, the standard deduction of $16,100 leaves $43,900 taxable. The first $12,400 is taxed at 10% and the rest at 12%, which gives **$5,020** of federal income tax. The `soc` field holds two tables: Social Security at 6.2% up to $184,500 of pay, and Medicare at 1.45% with no cap. Together they come to **$4,590**, so take-home pay before state tax is **$50,390**, exactly the `take_home_60k_usd_local` value in the CSV. Sources: [IRS federal income tax rates](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets) and the [Social Security wage base](https://www.ssa.gov/oact/cola/cbb.html).

State tax comes on top and depends entirely on where you live. In `us-states.json`, California's brackets start where the previous one ends (`from`). On $90,000, after the $5,540 deduction, California takes **$4,293**. 9 states (Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, Wyoming) have an empty `brackets` list: no tax on wages at all. The [US state tax calculator](https://allcountrytaxcalculator.com/united-states/tax-calculator/state-income-tax-calculator/) ranks all 51 at the same salary, and the [Tax Foundation's state rate table](https://taxfoundation.org/data/all/state/state-income-tax-rates/) is the source.

### Canada: a provincial credit instead of an allowance

Canadian provinces do not exempt the first slice of income. They tax all of it and then give a credit: the lowest rate times the basic personal amount. For Ontario at $80,000, the brackets give $5,110.47, and the credit is 5.05% × $12,989 = $655.94, leaving **$4,454.52** of provincial tax before Ontario's surtax and health premium, which the file leaves out. Federal tax and contributions are the `ca` record in `countries.json`. Rates: [CRA tax rates and brackets](https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets.html); calculator: [Canada province tax calculator](https://allcountrytaxcalculator.com/canada/tax-calculator/province-income-tax-calculator/).

### Spain: two scales added together

Spanish income tax is split in two. Half follows the state scale, the same everywhere; half follows the scale of your region. Each half is worked out on the taxable base, and then the tax on the personal minimum (€5,550) is taken off, so the minimum is relieved at the lowest rates. On a taxable base of €35,000 in Madrid, the state half is €3,805.50 and the Madrid half €3,315.18: **€7,120.68** in total. In Catalonia the regional half on the same base is €3,987.75, so moving region alone changes the bill by €672.57. The taxable base is pay after social security and the work deduction, which the [Spain region calculator](https://allcountrytaxcalculator.com/spain/tax-calculator/region-income-tax-calculator/) works out for you. Source: [Agencia Tributaria](https://sede.agenciatributaria.gob.es/).

### Switzerland: read the table, do not compute bands

Each Swiss canton and commune has its own formula, so the file stores results instead of rules. At CHF 100,000 in Zurich, federal tax is CHF 1,701, social insurance and pension CHF 10,338 and cantonal and communal tax CHF 10,147: **CHF 77,814** take-home. The cantonal part alone runs from CHF 3,620 in Zug to CHF 16,370 in Neuchatel on the same salary. For a salary between two stored points, read along a straight line. Source: the [Swiss Federal Tax Administration](https://www.estv.admin.ch/) and its [tax calculator](https://swisstaxcalculator.estv.admin.ch/); try the [Swiss canton calculator](https://allcountrytaxcalculator.com/switzerland/tax-calculator/canton-income-tax-calculator/).

### India: a rebate that makes a cliff

India's record has `rebateBelow`: tax is zero up to ₹1,200,000 of taxable income, and `rebateRelief` limits the tax just above it to the income above the limit. Without that relief a ₹1 raise would cost tens of thousands of rupees. Even with it, between ₹1,274,939 and ₹1,345,561 of salary a raise loses 104% of itself, the highest rate in the CSV. Source: [Income Tax Department](https://www.incometaxindia.gov.in/); see every case on [tax traps by country](https://allcountrytaxcalculator.com/tax-traps/).
<!-- END:guide -->

## Use it

**No install.** Each file has a stable address, served with CORS by jsDelivr:

```
https://cdn.jsdelivr.net/gh/allcountrytaxcalculator/world-income-tax-data@main/data/countries.json
```

Pin a release instead of `main` (for example `@v2026.1.0`) if you need the numbers to stay fixed. The same files are also on the site: `https://allcountrytaxcalculator.com/api/countries.json`.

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

`bands(amount, table)` works for every `[upper limit, rate]` table in `countries.json`: `tax`, each table in `soc`, and `surtax`. For countries with credits or rebates, apply them after the bands, in the order in the [field reference](docs/schema.md). For results without the sums, read `take-home.csv`.

**Python:**

```python
import csv, json
rows = list(csv.DictReader(open("data/take-home.csv", encoding="utf-8")))
best = max(rows, key=lambda r: 1 - float(r["share_taken_60k_usd"]))
print(best["country"], best["take_home_60k_usd_local"], best["currency"])

states = json.load(open("data/us-states.json"))["states"]
print(states["ca"]["brackets"][-1])   # California's top bracket
```

**Spreadsheet:** open `data/take-home.csv` in Excel, Google Sheets or Numbers. One row per country, one column per figure.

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

The top six are Gulf states with no personal income tax on salaries. The model is a foreign employee: in most of them expatriates pay no social contributions, and in Bahrain they pay 1%, while nationals pay more (see each `note`). They keep nearly all of their pay, but the cost of housing and schooling there is not in these figures.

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

A trap is not a mistake in the data. It comes from a rule that switches off as pay rises: an allowance that tapers away, a rebate with a hard limit, a contribution that starts at a threshold. The [raise calculator](https://allcountrytaxcalculator.com/raise-calculator/) shows what a raise leaves in each country, and [tax traps by country](https://allcountrytaxcalculator.com/tax-traps/) ranks all of them.

### US states

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="charts/us-state-top-rate-dark.svg">
  <img src="charts/us-state-top-rate-light.svg" alt="Bar chart: top state income tax rate in every US state">
</picture>

A high top rate does not always mean a high bill on an ordinary salary: many states reach their top rate only at very high incomes. Compare states at your own salary on the [US state tax calculator](https://allcountrytaxcalculator.com/united-states/tax-calculator/state-income-tax-calculator/).

## Comparing countries fairly

The USD 60,000 in `take-home.csv` is converted with the fixed rates in `unitsPerUsd`. That makes rows comparable, but it hides three things.

- **Prices differ.** USD 60,000 buys far more in Bulgaria than in Switzerland. To compare buying power, adjust by purchasing power parity, as the [salary comparison calculator](https://allcountrytaxcalculator.com/salary-comparison-calculator/) does.
- **Salaries differ.** USD 60,000 is a high salary in some countries and an entry salary in others, so it can sit in very different bands. Compare at a salary that is realistic for the job in each place.
- **What contributions buy differs.** A country with high contributions often pays a larger pension, health care or unemployment benefit. The files measure what you keep in cash this year, not what you get back later.

If you are moving abroad, some countries tax newcomers on a special regime for the first years. The [expat tax calculator](https://allcountrytaxcalculator.com/expat-tax-calculator/) covers eleven of them, and the [country ranking](https://allcountrytaxcalculator.com/compare/) puts every country side by side at one salary.

## Questions

**Can I use this data in a commercial product?**
Yes. The data is CC BY 4.0: use it, change it and sell what you build with it, as long as you credit AllCountryTaxCalculator with a link (see [License and credit](#license-and-credit)).

**How accurate is it?**
It is a model of a single employee under one national schedule per country, checked in December 2026 against each tax authority's pages or PwC where the official page could not be read. It is right for estimates and comparisons. It is not a tax return: local taxes, family allowances, church tax and many deductions are left out, and each country's `note` says which.

**Why is my country's number different from my payslip?**
Payroll often spreads tax unevenly across the year, adds local or church tax, or includes benefits and pension choices that the model does not know about. Check the `note` field first.

**Which tax year is it?**
2026 for countries, US states, Canadian provinces and Swiss cantons. The Spanish regional scales are for income year 2025, the latest published at the time of the check. Each file carries its year (`taxYear` or `incomeYear`).

**How often is it updated?**
When a country publishes new rates, usually at the start of its tax year. Every change is in [CHANGELOG.md](CHANGELOG.md), and releases are tagged so you can pin one.

**Why does Scotland have its own record?**
Scotland sets its own income tax bands. National Insurance and the personal allowance are the same as the rest of the UK. The record has `part: "uk"` so it is not counted as a separate country.

**Where are the Basque Country and Navarre?**
They run their own tax systems and are not in `spain-regions.json`.

**Is there an API key or a rate limit?**
No. These are plain files. Download them once, keep your own copy, and check back when a new tax year starts.

## Glossary

| Term | Meaning |
|---|---|
| Gross pay | Salary before any tax or contribution. |
| Allowance, deduction | Income that is not taxed. An allowance is fixed; a deduction can depend on costs. |
| Taxable income | Gross pay minus deductions and the allowance. The tax bands apply to this. |
| Band, bracket | A slice of taxable income with its own rate. |
| Credit | An amount taken off the tax bill, not off income. |
| Social contributions | Pension, health and unemployment charges paid by the employee. |
| Effective rate | Total tax and contributions divided by gross pay. |
| Marginal rate | The share of the next unit of pay lost to tax and contributions. |
| Tax trap | A salary range where the marginal rate is higher than at the top of the scale. |
| Take-home pay | Gross pay minus income tax and employee contributions. |

## Sources and limits

The figures come from each country's tax authority and these sources, checked in December 2026:

| Covers | Source |
|---|---|
| Most countries | [PwC Worldwide Tax Summaries](https://taxsummaries.pwc.com/), and each country's tax authority |
| United Kingdom | [gov.uk income tax rates](https://www.gov.uk/income-tax-rates), [National Insurance rates](https://www.gov.uk/national-insurance-rates-letters) |
| United States | [IRS tax brackets](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets), [Social Security wage base](https://www.ssa.gov/oact/cola/cbb.html), [Tax Foundation state rates](https://taxfoundation.org/data/all/state/state-income-tax-rates/) |
| Canada | [CRA tax rates and brackets](https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets.html) and Revenu Québec |
| Spain | [Agencia Tributaria](https://sede.agenciatributaria.gob.es/), Renta 2025 manual |
| Switzerland | [Swiss Federal Tax Administration](https://www.estv.admin.ch/) and its [tax calculator](https://swisstaxcalculator.estv.admin.ch/) |
| India | [Income Tax Department](https://www.incometaxindia.gov.in/) |
| Australia | [ATO tax rates for residents](https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents) |
| Germany | [Federal Ministry of Finance](https://www.bundesfinanzministerium.de/) |

These are simplified estimates for a single employee, using one national schedule per country. Exchange rates in `unitsPerUsd` are fixed round figures for comparing countries, not live rates. Do not use the files to file a tax return. Each country's `note` field says what its record leaves out.

## Find us

| | |
|---|---|
| Website | [allcountrytaxcalculator.com](https://allcountrytaxcalculator.com/) |
| Tax data API | [allcountrytaxcalculator.com/api](https://allcountrytaxcalculator.com/api/) |
| X | [@allcountrytaxca](https://x.com/allcountrytaxca) |
| Facebook | [AllCountryTaxCalculator](https://www.facebook.com/profile.php?id=61597317718934) |
| Instagram | [@allcountrytaxcalculator](https://www.instagram.com/allcountrytaxcalculator/) |
| Threads | [@allcountrytaxcalculator](https://www.threads.com/@allcountrytaxcalculator) |
| YouTube | [@allcountrytaxcalculator](https://www.youtube.com/@allcountrytaxcalculator) |
| Bluesky | [@allcountrytaxcalc.bsky.social](https://bsky.app/profile/allcountrytaxcalc.bsky.social) |
| Email | support@allcountrytaxcalculator.com |

## Contributing

Found a wrong figure? [Open a data correction](https://github.com/allcountrytaxcalculator/world-income-tax-data/issues/new?template=data-correction.yml) with a link to the official source. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License and credit

The data in `data/` is licensed under [CC BY 4.0](LICENSE): you may use, share and change it, including for commercial work, as long as you give credit with a link:

```
Tax data: AllCountryTaxCalculator (https://allcountrytaxcalculator.com/), CC BY 4.0
```

The code (`index.js`, `scripts/`, `examples/`) is [MIT](LICENSE-CODE). To cite the dataset in a paper, use the **Cite this repository** button or [CITATION.cff](CITATION.cff).
