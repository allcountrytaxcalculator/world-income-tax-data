# US states, Canadian provinces, Spanish regions and Swiss cantons

Made by `npm run build` from the data files. Do not edit by hand.

## US states (2026, single filer)

State income tax only. Federal income tax, Social Security and Medicare are the `us` record in `countries.json`.

| State | Standard deduction | Brackets | Top rate |
|---|--:|--:|--:|
| Alabama | 4,500 | 3 | 5.00% |
| Alaska | None | 0 | No tax on wages |
| Arizona | 8,350 | 1 | 2.50% |
| Arkansas | 2,470 | 2 | 3.90% |
| California | 5,540 | 10 | 13.30% |
| Colorado | 16,100 | 1 | 4.40% |
| Connecticut | 15,000 | 7 | 6.99% |
| Delaware | 3,250 | 6 | 6.60% |
| District of Columbia | 16,100 | 7 | 10.75% |
| Florida | None | 0 | No tax on wages |
| Georgia | 12,000 | 1 | 5.19% |
| Hawaii | 5,544 | 12 | 11.00% |
| Idaho | 16,100 | 1 | 5.30% |
| Illinois | 2,925 | 1 | 4.95% |
| Indiana | 1,000 | 1 | 2.95% |
| Iowa | 16,100 | 1 | 3.80% |
| Kansas | 12,765 | 2 | 5.58% |
| Kentucky | 3,360 | 1 | 3.50% |
| Louisiana | 12,875 | 1 | 3.00% |
| Maine | 13,650 | 3 | 7.15% |
| Maryland | 6,550 | 10 | 6.50% |
| Massachusetts | 4,400 | 2 | 9.00% |
| Michigan | 5,900 | 1 | 4.25% |
| Minnesota | 15,300 | 4 | 9.85% |
| Mississippi | 8,300 | 1 | 4.00% |
| Missouri | 16,100 | 7 | 4.70% |
| Montana | 16,100 | 2 | 5.65% |
| Nebraska | 8,850 | 3 | 4.55% |
| Nevada | None | 0 | No tax on wages |
| New Hampshire | None | 0 | No tax on wages |
| New Jersey | 1,000 | 7 | 10.75% |
| New Mexico | 16,100 | 6 | 5.90% |
| New York | 8,000 | 9 | 10.90% |
| North Carolina | 12,750 | 1 | 3.99% |
| North Dakota | 16,100 | 2 | 2.50% |
| Ohio | 2,400 | 1 | 2.75% |
| Oklahoma | 7,350 | 3 | 4.50% |
| Oregon | 2,910 | 4 | 9.90% |
| Pennsylvania | None | 1 | 3.07% |
| Rhode Island | 16,450 | 3 | 5.99% |
| South Carolina | 8,350 | 2 | 6.00% |
| South Dakota | None | 0 | No tax on wages |
| Tennessee | None | 0 | No tax on wages |
| Texas | None | 0 | No tax on wages |
| Utah | None | 1 | 4.50% |
| Vermont | 12,950 | 4 | 8.75% |
| Virginia | 9,680 | 4 | 5.75% |
| Washington | None | 0 | No tax on wages |
| West Virginia | 2,000 | 5 | 4.82% |
| Wisconsin | 14,660 | 4 | 7.65% |
| Wyoming | None | 0 | No tax on wages |

## Canadian provinces and territories (2026)

Provincial tax only. The basic credit is the lowest rate times the basic personal amount. Ontario's surtax is not in the file.

| Province or territory | Basic personal amount | Brackets | Top rate |
|---|--:|--:|--:|
| Alberta | 22,769 | 6 | 15.00% |
| British Columbia | 13,216 | 7 | 20.50% |
| Manitoba | 15,780 | 3 | 17.40% |
| New Brunswick | 13,664 | 4 | 19.50% |
| Newfoundland and Labrador | 13,094 | 8 | 21.80% |
| Northwest Territories | 18,198 | 4 | 14.05% |
| Nova Scotia | 11,932 | 5 | 21.00% |
| Nunavut | 19,659 | 4 | 11.50% |
| Ontario | 12,989 | 5 | 13.16% |
| Prince Edward Island | 15,000 | 6 | 20.00% |
| Quebec | 18,952 | 4 | 25.75% |
| Saskatchewan | 20,381 | 3 | 14.50% |
| Yukon | 16,452 | 5 | 15.00% |

## Spanish regions (income year 2025)

Spanish income tax adds the state scale (top rate 24.50%) to the scale of the region. The Basque Country and Navarre are not covered.

| Region | Top regional rate | Top combined rate |
|---|--:|--:|
| Andalusia | 22.50% | 47.00% |
| Aragon | 25.50% | 50.00% |
| Asturias | 26.00% | 50.50% |
| Balearic Islands | 24.75% | 49.25% |
| Canary Islands | 26.00% | 50.50% |
| Cantabria | 24.50% | 49.00% |
| Castile-La Mancha | 22.50% | 47.00% |
| Castile and Leon | 21.50% | 46.00% |
| Catalonia | 25.50% | 50.00% |
| Extremadura | 25.00% | 49.50% |
| Galicia | 22.50% | 47.00% |
| Madrid | 20.50% | 45.00% |
| Murcia | 22.50% | 47.00% |
| La Rioja | 27.00% | 51.50% |
| Valencia | 29.50% | 54.00% |

## Swiss cantons (2026, capital of each canton)

Results from the Swiss Federal Tax Administration's calculator at a gross salary of CHF 100,000. Federal tax CHF 1,701 and social insurance with pension CHF 10,338 are the same in every canton.

| Canton | Capital | Cantonal and communal tax | Total deductions | Kept |
|---|---|--:|--:|--:|
| Zug | Zug | 3,620 | 15,659 | 84.3% |
| Schwyz | Schwyz | 6,414 | 18,453 | 81.5% |
| Appenzell Innerrhoden | Appenzell | 8,593 | 20,632 | 79.4% |
| Obwalden | Sarnen | 9,624 | 21,663 | 78.3% |
| Nidwalden | Stans | 9,624 | 21,663 | 78.3% |
| Uri | Altdorf | 9,744 | 21,783 | 78.2% |
| Lucerne | Lucerne | 9,834 | 21,873 | 78.1% |
| Schaffhausen | Schaffhausen | 9,834 | 21,873 | 78.1% |
| Zurich | Zurich | 10,147 | 22,186 | 77.8% |
| Aargau | Aarau | 10,611 | 22,650 | 77.3% |
| Graubunden | Chur | 10,874 | 22,913 | 77.1% |
| Thurgau | Frauenfeld | 11,327 | 23,366 | 76.6% |
| Glarus | Glarus | 11,440 | 23,479 | 76.5% |
| Valais | Sion | 12,556 | 24,595 | 75.4% |
| Appenzell Ausserrhoden | Herisau | 12,672 | 24,711 | 75.3% |
| Ticino | Bellinzona | 12,745 | 24,784 | 75.2% |
| Basel-Stadt | Basel | 12,958 | 24,997 | 75.0% |
| St. Gallen | St. Gallen | 13,438 | 25,477 | 74.5% |
| Geneva | Geneva | 13,783 | 25,822 | 74.2% |
| Jura | Delemont | 13,832 | 25,871 | 74.1% |
| Solothurn | Solothurn | 14,462 | 26,501 | 73.5% |
| Bern | Bern | 14,665 | 26,704 | 73.3% |
| Fribourg | Fribourg | 14,731 | 26,770 | 73.2% |
| Basel-Landschaft | Liestal | 15,018 | 27,057 | 72.9% |
| Vaud | Lausanne | 15,020 | 27,059 | 72.9% |
| Neuchatel | Neuchatel | 16,370 | 28,409 | 71.6% |
