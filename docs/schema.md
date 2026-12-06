# Field reference

Three rules hold in every file:

- Amounts are yearly and in the local currency.
- Rates are fractions, so `0.2` means 20%.
- A band limit of `null` means the band has no top.

The same reference, with the files served live, is on the [tax data API page](https://allcountrytaxcalculator.com/api/).

## countries.json

```json
{
  "taxYear": 2026,
  "unitsPerUsd": { "USD": 1, "GBP": 0.76 },
  "countries": {
    "uk": {
      "name": "United Kingdom", "code": "GB", "cur": "GBP",
      "allow": 12570, "allowTaper": 100000,
      "tax": [[37700, 0.2], [125140, 0.4], [null, 0.45]],
      "soc": [[[12570, 0], [50270, 0.08], [null, 0.02]]],
      "note": "England, Wales and Northern Ireland rates with employee National Insurance."
    }
  }
}
```

One record per country, keyed by a short id (`us`, `uk`, `de` and so on).

| Field | Meaning |
|---|---|
| `name`, `code`, `cur` | Country name, ISO 3166 code and ISO 4217 currency. |
| `tax` | Income tax bands as `[upper limit, rate]` pairs. The limits count taxable income, after the allowance. |
| `soc` | A list of employee social contribution tables in the same format, applied to gross pay. The US has two: Social Security and Medicare. |
| `allow` | Personal allowance or standard deduction, taken off income before the bands. |
| `allowTaper` | Income above which the allowance shrinks by 1 for every 2 earned. |
| `socDed` | `true` where contributions are taken off income before tax. |
| `deductPct`, `deduct` | A share of income, or an amount, taken off before tax. |
| `credit` | An amount taken off the tax itself. `credit` and `deduct` are either one number or a list of `[gross pay, amount]` points joined by straight lines. |
| `creditOfTax`, `surtax` | Bands applied to the tax, not to income. |
| `surcharge` | A percentage added to the tax. |
| `rebateBelow` | Tax is zero up to this taxable income. |
| `bonus` | A share of pay that is taxed on its own scale. |
| `local` | The local tax rate already inside the bands, for countries where the town or region sets part of it. |
| `canton` | Switzerland only: the canton the country figure uses. Its numbers are in `swiss-cantons.json`. |
| `part` | Set on Scotland, which is part of the UK and not counted as a country. |
| `note` | What the model covers and what it leaves out. Read it before you rely on a figure. |

Most countries only have `tax`, `soc`, `allow` and `note`. A field that is missing does not apply.

**Order of a full calculation:** social contributions on gross pay, then the allowance and any deductions, then the tax bands, then credits, rebates and surcharges.

`unitsPerUsd` is how many units of each currency count as one US dollar. These are fixed round figures for comparing countries, not live exchange rates.

## us-states.json

```json
{ "taxYear": 2026, "filer": "single",
  "states": { "tx": { "name": "Texas", "deduction": 0, "brackets": [] } } }
```

State income tax for a single filer. Each bracket gives where it **starts** (`from`), not where it ends. A state with no tax on wages has an empty list. Federal tax is the `us` record in `countries.json`.

## canada-provinces.json

Provincial tax only. Each bracket gives where it ends (`upTo`). Apply the brackets to income, then take off the lowest rate times `basicPersonalAmount`, which is how the basic credit works in Canada. Ontario also charges a surtax on top that is not in the file.

## spain-regions.json

Spanish income tax has two halves: `stateScale`, the same everywhere, and the scale of the region you live in. Add the two. `personalMinimum` is taxed at the lowest rates of each scale and that amount is taken off the tax. The figures are for income year 2025. The Basque Country and Navarre run their own systems and are not in the file.

## swiss-cantons.json

Switzerland does not use bands here, because each canton and commune has its own formula. The file holds results from the Swiss Federal Tax Administration's calculator for the capital of each canton, at 16 salaries. Every list lines up with `grossSalary`: the third number in a list belongs to the third salary. For a salary between two points, read along a straight line between them. Total deductions are `federalTax`, `cantonalAndCommunalTax` and `socialAndPension` added together.

## take-home.csv

One row per country, worked out with the same functions as the calculators. Shares and rates are fractions.

| Column | Meaning |
|---|---|
| `id`, `country`, `currency`, `units_per_usd` | The id from `countries.json`, the name, the currency and the fixed rate to the US dollar. |
| `gross_30k_usd_local` (also 60k and 120k) | A salary worth about USD 30,000, 60,000 or 120,000, in local money, rounded to two figures. |
| `take_home_…`, `share_taken_…` | Take-home pay at that salary for a single employee, and the share lost to income tax and employee contributions. |
| `trap_from_local`, `trap_to_local` | The salary range where a raise loses more than it does at about USD 1,000,000. Empty where there is none. |
| `trap_rate_on_raise` | The highest share of a raise lost in that range. Empty for a step in the tax table, where take-home pay falls as pay rises. |
| `rate_on_raise_at_top` | The share of a raise lost at about USD 1,000,000. |
