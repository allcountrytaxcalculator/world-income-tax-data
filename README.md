# World income tax data 2026

Income tax brackets, allowances, credits and employee social contributions for 76 countries, the 50 US states and DC, Canada's 13 provinces and territories, Spain's 15 regions and Switzerland's 26 cantons. All of it is in plain JSON, plus a CSV with take-home pay already worked out.

These are the tables behind the calculators on [AllCountryTaxCalculator](https://allcountrytaxcalculator.com/). If you only need a number for one salary, the [income tax calculator](https://allcountrytaxcalculator.com/) is quicker than the files.

## What is in `data/`

| File | Rows | What it holds |
|---|---|---|
| `countries.json` | 77 | National tax bands, allowance, credits and social contribution bands. Scotland has its own entry. Also has the exchange rates used (`unitsPerUsd`). |
| `us-states.json` | 51 | State income tax brackets and the standard deduction for a single filer. |
| `canada-provinces.json` | 13 | Provincial brackets and basic personal amounts. |
| `spain-regions.json` | 15 | Regional scales and the personal minimum (income year 2025). The Basque Country and Navarre are not covered. |
| `swiss-cantons.json` | 26 | Tax on a grid of salaries in each cantonal capital, from the Swiss Federal Tax Administration's calculator. |
| `take-home.csv` | 77 | One row per country: take-home pay on the local equivalent of USD 30,000, 60,000 and 120,000, and the salary range where a raise is taxed hardest. |

Each field, and the order to apply them in, is described on the [tax data API page](https://allcountrytaxcalculator.com/api/). The same files are served there and updated at the same time.

## Quick start

JavaScript (Node 18 or later, no packages):

```
node examples/take-home.mjs
```

It prints the ten countries where an employee keeps the most of USD 60,000, and every country with a tax trap.

Python:

```python
import csv
rows = list(csv.DictReader(open("data/take-home.csv", encoding="utf-8")))
for r in sorted(rows, key=lambda r: float(r["share_taken_60k_usd"]))[:5]:
    print(r["country"], r["take_home_60k_usd_local"], r["currency"])
```

## The CSV columns

- `gross_60k_usd_local`, `take_home_60k_usd_local`: USD 60,000 in local currency, and what is left after income tax and employee contributions. The same goes for 30k and 120k.
- `share_taken_60k_usd`: the share of gross pay taken, from 0 to 1.
- `trap_from_local`, `trap_to_local`, `trap_rate_on_raise`: the salary range where each extra unit of pay is taxed more than one point above the top rate, and the share of a raise lost there. An empty rate marks a step, where a small raise can lower take-home pay.
- `rate_on_raise_at_top`: the share of a raise lost at the top of the scale.

## Limits

These are simplified estimates for a single employee, using one national schedule per country. Each country's `note` field says what is not included. Do not use the files for a tax return.

## Sources

The data comes from each country's tax authority, PwC Worldwide Tax Summaries, the Tax Foundation (US states), the CRA (Canada), the Agencia Tributaria (Spain) and the Swiss Federal Tax Administration. It was checked in December 2026, and the tax year is 2026 unless a file says otherwise.

## License

[CC BY 4.0](LICENSE). You may use, share and change the data, including for commercial work. You must give credit with a link:

```
Tax data: AllCountryTaxCalculator (https://allcountrytaxcalculator.com/), CC BY 4.0
```

Found a wrong figure? Open an issue with a link to the official source, or email support@allcountrytaxcalculator.com.
