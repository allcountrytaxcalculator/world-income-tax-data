# Changelog

Versions are `year.release.fix`: the tax year, then the release within it.

## 2026.1.2 (7 December 2026)

- Philippines: the employee Pag-IBIG contribution (2% of pay up to a fund salary of PHP 10,000 a month, so at most PHP 200 a month, under Pag-IBIG Circular 460) now comes off pay before tax, as BIR withholding does. Pay after contributions falls by up to PHP 2,400 a year and income tax by up to PHP 840 (35% of 2,400); the note and `take-home.csv` follow.

## 2026.1.1 (7 December 2026)

- Sweden: the note now says why no employee contributions are listed. The 7% general pension contribution is cancelled by a tax credit of the same amount. No figures changed.

## 2026.1.0 (6 December 2026)

First release.

- 76 countries and Scotland: tax bands, allowances, credits and employee social contributions for 2026.
- 51 US states (and DC), 13 Canadian provinces and territories, 15 Spanish regions (income year 2025) and 26 Swiss cantons.
- `take-home.csv`: take-home pay at USD 30k, 60k and 120k in each country, and 25 tax trap ranges.
- Validation on every push, `datapackage.json`, and docs tables for every record.
