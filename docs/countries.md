# Countries

Every country in `data/countries.json`, 2026. "Top rate" is the highest income tax band in our model, so where the model folds a local tax into the bands (marked in the note) it includes it. "Kept" is the share of a salary worth USD 60,000 that a single employee keeps after income tax and employee contributions, from `data/take-home.csv`.

Made by `npm run build` from the data files. Do not edit by hand.

| Country | Currency | Tax-free allowance | Bands | Top rate | Kept of USD 60k | Note |
|---|---|--:|--:|--:|--:|---|
| Argentina | ARS | 34,914,094 | 9 | 35.0% | 78.1% | The annual 2026 scale and employee deductions published by ARCA, with 17% pension, health and social services contributions. The scale, the deductions and the contribution ceiling are re-indexed during the year, so figures date quickly. |
| Australia | AUD | None | 5 | 45.0% | 78.4% | Resident rates with the low income tax offset and the 2% Medicare levy, which is phased in on low incomes. The Medicare levy surcharge is not included. |
| Austria | EUR | None | 7 | 55.0% | 70.3% | Wage tax scale for 14 salaries a year: the 13th and 14th are taxed at the lower special rates. Includes the transport tax credit. |
| Bahrain | BHD | None | 1 | 0.0% | 99.0% | No personal income tax. Expatriates pay 1% social insurance; Bahraini nationals pay 8%. |
| Belgium | EUR | None | 4 | 50.0% | 65.8% | Federal rates with 13.07% employee social security and the flat-rate work expense deduction. The municipal surcharge (0% to 9% of the tax, about 7% on average) is not included unless you enter it. |
| Botswana | BWP | None | 6 | 27.5% | 76.8% | Resident rates under the Income Tax Act in force since 1 July 2026, including the 27.5% band above P400,000. Botswana has no compulsory employee social security contribution. |
| Brazil | BRL | None | 5 | 27.5% | 73.2% | Monthly IRPF table annualised, after INSS or the simplified discount when that is larger. Includes the 2026 relief for pay up to 5,000 a month and its phase-out to 7,350. |
| Bulgaria | EUR | None | 1 | 10.0% | 83.9% | Flat 10% tax after capped social and health contributions. |
| Canada | CAD | None | 5 | 33.0% | 81.3% | Federal tax, CPP and EI only. Provincial income tax is not included here; use the Canada provinces calculator for the full picture. |
| China | CNY | 60,000 | 7 | 45.0% | 72.7% | Comprehensive income scale with the 60,000 standard deduction. Social insurance (10.5%) and the housing fund (taken as 7%; cities set 5% to 12%) vary by city and are capped locally, which is not modelled. |
| Colombia | COP | None | 7 | 39.0% | 80.5% | UVT bands for 2026 with the 25% exempt employment income (its cap is not applied). Solidarity pension contributions are not included. |
| Croatia | EUR | 7,200 | 2 | 30.0% | 66.7% | Default municipal rates (20% and 30%); each town sets its own, and the higher rate is taken as 10 points above the lower one. |
| Cyprus | EUR | None | 5 | 35.0% | 77.3% | Includes social insurance and the General Healthcare System contribution. |
| Czech Republic | CZK | None | 2 | 23.0% | 75.8% | Includes the basic taxpayer credit, social security (7.1%) and health insurance (4.5%). |
| Denmark | DKK | 54,100 | 4 | 57.1% | 63.1% | State tax plus average municipal tax (25.05%) after the 8% labour market contribution. The employment deduction and church tax are not included. |
| Dominican Republic | DOP | None | 4 | 25.0% | 73.5% | The 2026 income tax scale with the 2.87% pension and 3.04% family health contributions, each up to its ceiling. Tax is taken here on the full salary, and the exempt Christmas salary is not included. |
| Egypt | EGP | 20,000 | 7 | 27.5% | 74.0% | Includes the 20,000 salary exemption and capped social insurance. Band clawbacks for high incomes are not modelled. |
| El Salvador | USD | None | 4 | 30.0% | 67.8% | The annual income tax table (income up to 6,600 dollars is exempt) with the 3% health contribution, capped, and the 7.25% pension contribution. The 1,600 dollar deduction for lower salaries is not included. |
| Estonia | EUR | 8,400 | 1 | 22.0% | 78.7% | Flat 22% tax with an 8,400 basic exemption, unemployment insurance and second-pillar pension. |
| Ethiopia | ETB | None | 6 | 35.0% | 58.3% | Employment income bands in force since July 2025 (2,000 birr a month tax-free) with the 7% employee pension contribution, taken here on the whole salary. In practice pension is charged on basic salary only, and foreign employees do not contribute. |
| Finland | EUR | None | 5 | 45.0% | 65.1% | State scale plus a typical 7.5% municipal tax. Low-income deductions are not modelled, so tax on small salaries is overstated. |
| France | EUR | None | 5 | 45.0% | 70.7% | One household share (single person), 2026 scale, with the 10% work expense deduction up to its cap. Social charges are approximated at 21% of gross pay. |
| Germany | EUR | None | 5 | 45.0% | 61.6% | The German formula is approximated with bands. Includes the solidarity surcharge on larger tax bills. Church tax is not included. |
| Ghana | GHS | None | 7 | 35.0% | 68.0% | The annual PAYE table in force since 1 September 2026 with the 5.5% social security contribution, taken here on the whole salary. |
| Greece | EUR | None | 6 | 44.0% | 67.0% | Employment scale for a taxpayer with no children. The 777 tax credit is not tapered for higher incomes. |
| Hong Kong | HKD | 145,000 | 5 | 17.0% | 88.2% | Progressive salaries tax with the basic allowance and MPF. The standard-rate cap is not applied. |
| Hungary | HUF | None | 1 | 15.0% | 66.5% | Flat 15% income tax and 18.5% social security. Family allowances are not included. |
| India | INR | 75,000 | 7 | 30.0% | 75.2% | New tax regime with standard deduction, Section 87A rebate with its marginal relief, and 4% cess. Includes the surcharge on incomes above 50 lakh. EPF is not included. |
| Indonesia | IDR | 54,000,000 | 5 | 35.0% | 75.2% | Single taxpayer (PTKP TK/0) with the 5% occupational expense deduction and BPJS old-age, pension and health contributions. |
| Ireland | EUR | None | 2 | 40.0% | 77.8% | Single person with personal and employee credits. Includes USC and PRSI. |
| Italy | EUR | None | 3 | 43.0% | 66.4% | IRPEF national rates. Regional and municipal surcharges (about 1.2% to 4.2% together) are not included unless you enter them. |
| Japan | JPY | 620,000 | 7 | 55.0% | 73.9% | National income tax plus 10% resident tax, with the employment income deduction and Tokyo social insurance rates. One basic allowance of 620,000 is used; the real one is larger on lower incomes and differs for resident tax. |
| Kenya | KES | None | 5 | 35.0% | 67.1% | Includes personal relief, SHIF (2.75%), the housing levy (1.5%) and capped NSSF. |
| Kuwait | KWD | None | 1 | 0.0% | 100.0% | No personal income tax. Expatriates pay no social security; Kuwaiti nationals do. |
| Latvia | EUR | 6,600 | 2 | 33.0% | 69.8% | Includes a 6,600 non-taxable minimum. The extra 3% above 200,000 is not included. |
| Lithuania | EUR | None | 3 | 32.0% | 60.5% | The tax-exempt amount for lower earners is not modelled. |
| Luxembourg | EUR | None | 23 | 42.0% | 75.7% | Tax class 1 (single) with the 7% employment fund surcharge, the minimum expense deductions, pension and health contributions and the 1.4% dependency contribution. The employee tax credit and the 9% surcharge above 150,000 euros are not included. |
| Malaysia | MYR | 9,000 | 10 | 30.0% | 71.1% | Resident rates with individual relief. EPF at 11% applies to Malaysians; most foreign employees pay 2%. |
| Malta | EUR | None | 4 | 35.0% | 75.9% | Single rates. Social security is 10% of pay up to the weekly maximum. |
| Mexico | MXN | None | 11 | 35.0% | 74.3% | ISR annual scale. Employee IMSS is approximated at 2.5%. |
| Monaco | EUR | None | 1 | 0.0% | 86.3% | Monaco has no income tax for residents. Shown are the employee pension (CAR and CMRC) and unemployment contributions at the rates from October 2026. French nationals living in Monaco are taxed by France and are not covered. |
| Montenegro | EUR | None | 3 | 15.0% | 75.7% | Salary tax of 9% and 15% above 700 euros a month, with the 13% municipal surtax (15% in Podgorica and Cetinje), the 10% pension contribution and 0.5% unemployment insurance. |
| Netherlands | EUR | None | 3 | 49.5% | 76.6% | Box 1 rates, which already include national insurance, with the general tax credit and the labour tax credit. |
| New Zealand | NZD | None | 5 | 39.0% | 75.4% | Includes the ACC earner levy. KiwiSaver is not included. |
| Nigeria | NGN | None | 6 | 25.0% | 71.3% | Rates under the Nigeria Tax Act with the 8% employee pension contribution. Rent relief is not included. |
| Norway | NOK | None | 7 | 39.8% | 75.8% | 22% general income tax plus bracket tax and 7.6% national insurance. Personal and minimum deductions are approximated as a 210,000 tax-free band. |
| Oman | OMR | None | 1 | 0.0% | 100.0% | No personal income tax in 2026. A 5% tax on income above OMR 42,000 is planned from 2028. |
| Pakistan | PKR | None | 8 | 35.0% | 71.0% | Salaried individual rates. |
| Philippines | PHP | None | 6 | 35.0% | 74.6% | Employee SSS (5%), PhilHealth (2.5%) and Pag-IBIG (2%, at most 200 pesos a month) come off pay before tax; SSS and PhilHealth are approximations. |
| Poland | PLN | None | 2 | 32.0% | 62.9% | Tax scale with social (13.71%) and health (9%) contributions. Pension and disability contributions stop at PLN 282,600 of pay. |
| Portugal | EUR | 4,587 | 9 | 48.0% | 64.2% | Mainland IRS rates with the standard employment deduction. The solidarity surcharge above 80,000 is not included. |
| Qatar | QAR | None | 1 | 0.0% | 100.0% | No personal income tax on salaries. |
| Romania | RON | None | 1 | 10.0% | 58.5% | Flat 10% tax after pension (25%) and health (10%) contributions. |
| Rwanda | RWF | None | 4 | 30.0% | 64.2% | PAYE bands for 2026 with the 6% pension and 0.3% maternity contributions. The 0.5% community health contribution on net pay is not included, and the pension rate rises from 2027. |
| Saudi Arabia | SAR | None | 1 | 0.0% | 100.0% | No personal income tax on salaries. Saudi nationals pay GOSI contributions, which are not included. |
| Scotland (part of the UK) | GBP | 12,570 | 6 | 48.0% | 78.3% | Scottish Income Tax rates for 2026 to 2027 with the UK Personal Allowance and employee National Insurance. |
| Serbia | RSD | 410,652 | 1 | 10.0% | 70.7% | Flat 10% salary tax above the non-taxable 34,221 dinars a month, with 19.9% pension, health and unemployment contributions up to the yearly ceiling. The extra annual tax on very high incomes is not included. |
| Seychelles | SCR | None | 4 | 30.0% | 77.5% | Progressive income tax for a Seychelles citizen (the first SCR 8,555.50 a month is tax-free) with a 5% Seychelles Pension Fund contribution. Non-citizens pay 15% from the first rupee and are not included. |
| Singapore | SGD | 1,000 | 13 | 24.0% | 77.4% | Resident rates. CPF (20%) applies to citizens and permanent residents; foreigners on work passes do not pay it. |
| Slovakia | EUR | 5,967 | 4 | 35.0% | 71.5% | The four 2026 rates of 19% to 35% with the personal allowance and 9.4% social and 5% health insurance. The allowance is kept in full; in practice it shrinks for tax bases above about 26,400 euros. |
| Slovenia | EUR | 5,552 | 5 | 50.0% | 60.6% | The higher allowance for low incomes is not included. The flat monthly health contribution is not included. |
| South Africa | ZAR | None | 7 | 45.0% | 69.9% | Includes the primary rebate and UIF. |
| South Korea | KRW | 1,500,000 | 8 | 45.0% | 79.7% | National tax plus 10% local income tax, with the earned income deduction, the basic personal deduction and the wage earner tax credit. |
| Spain | EUR | 2,000 | 6 | 47.0% | 70.4% | General state plus standard regional scale. Regional rates vary; the Spain regions calculator has each one. |
| Sri Lanka | LKR | 1,800,000 | 5 | 36.0% | 62.3% | Rates for the 2026/27 year of assessment with the Rs 1,800,000 personal relief and the 8% employee EPF contribution. |
| Sweden | SEK | 25,000 | 2 | 52.0% | 76.4% | Average municipal tax (32%) plus 20% state tax. The basic allowance and earned income credit are rough approximations. The 7% general pension contribution is not shown, because a tax credit of the same amount cancels it. |
| Switzerland | CHF | None | 11 | 11.5% | 84.7% | Federal, cantonal and communal tax for the city of Zurich, with social insurance and a typical pension contribution. Other cantons differ a lot; the Swiss cantons calculator has all 26. The bands shown are the federal ones only. |
| Taiwan | TWD | 464,000 | 5 | 40.0% | 89.4% | Exemption and deductions (464,000) and insurance premiums (3.5%) are approximations. |
| Thailand | THB | 160,000 | 8 | 35.0% | 83.2% | Includes the personal allowance, the employment expense deduction and capped social security. |
| Tunisia | TND | None | 8 | 40.5% | 58.0% | The 2026 scale with the 0.5% social solidarity contribution added to each rate, the 10% professional expenses deduction (up to 2,000 dinars) and 9.68% social security. Family deductions are not included. |
| Uganda | UGX | None | 5 | 40.0% | 60.3% | Resident rates in force since 1 July 2026 (the first 335,000 shillings a month are tax-free) with the 5% NSSF contribution. Local service tax is not included. |
| United Arab Emirates | AED | None | 1 | 0.0% | 100.0% | No personal income tax. Expatriate employees pay no social contributions. |
| United Kingdom | GBP | 12,570 | 3 | 45.0% | 79.7% | England, Wales and Northern Ireland rates with employee National Insurance. Scotland has its own bands and its own calculator. |
| United States | USD | 16,100 | 7 | 37.0% | 84.0% | Federal income tax, Social Security and Medicare. State and local taxes are not included. |
| Uruguay | UYU | None | 8 | 36.0% | 65.1% | IRPF bands for 2026 with the 15% retirement contribution (capped), 4.5% health contribution for a single person and the 0.1% labour fund. The tax credit for contributions and the separate treatment of the 13th salary are not included. |
| Vietnam | VND | 186,000,000 | 5 | 35.0% | 77.5% | Personal deduction and insurance cap are approximate. |
| Zimbabwe | USD | None | 6 | 40.0% | 65.3% | US dollar PAYE table published for 2025, the latest one available, with the 3% AIDS levy and the 4.5% NSSA pension contribution. Salaries paid in ZWG use a separate table. |

Exchange rates used for "USD 60k": `unitsPerUsd` in the same file. They are fixed round figures, not live rates.
