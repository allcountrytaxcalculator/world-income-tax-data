# Contributing

## Report a wrong or outdated figure

This is the most useful contribution. [Open a data correction](https://github.com/allcountrytaxcalculator/world-income-tax-data/issues/new?template=data-correction.yml) and include:

1. The file and the record, for example `countries.json`, `de`.
2. The figure you think is wrong, and the right one.
3. A link to the official source that shows it, and the tax year it applies to.

With those three we can check and fix it without writing back. You can also email support@allcountrytaxcalculator.com.

## How the files are made

The data comes from the calculators on [AllCountryTaxCalculator](https://allcountrytaxcalculator.com/) and is published at the same time on its [tax data API page](https://allcountrytaxcalculator.com/api/). A correction is made there first, then copied here, so pull requests that change `data/` by hand are not merged directly. They are still welcome as a way to show the fix.

## Working on the code

You need Node 18 or later and nothing else.

```
npm test        # check the data files
npm run build   # rewrite the README tables, charts, docs/ and datapackage.json from data/
```

Commit the result of `npm run build` with any data change. The check on GitHub fails if the README, charts or docs do not match the data.
