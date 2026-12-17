# Dataset review · Pfizer allocation records

The [paper](Dataset.docx) identifies CDC dataset [saz5-9hgg](https://data.cdc.gov/Vaccinations/COVID-19-Vaccine-Distribution-Allocations-by-Juris/saz5-9hgg). On December 17, 2026 the [public CSV endpoint](https://data.cdc.gov/resource/saz5-9hgg.csv?%24limit=5000) supplied the [local extract](allocations.csv). A second export from the [v3 endpoint](https://data.cdc.gov/api/v3/views/saz5-9hgg/query.csv?%24limit=5000) matched all four fields after sorting and dropping system metadata. Both endpoints expose the same source. The exact 2022 download is unavailable.

The archived paper's dimensions and date range match. There are 63 jurisdictions for each of 28 Mondays, December 14, 2020 through June 21, 2021. Every jurisdiction-week pair occurs once. None of the four fields is empty. First-dose allocations total 109,476,720 and second-dose allocations total 109,232,970, a difference of 243,750. These totals describe allocated supply. They do not establish shipments, vaccinations, coverage, outcomes or a shortfall in completed courses.

In the [weekly table](weekly.csv), first-dose allocations increased from 2,980,575 in the opening week to 5,079,870 in the last. The last week has identical first- and second-dose counts. A jurisdiction comparison would also require a compatible population denominator and a check for overlapping reporting areas. The original paper's discussion of clinical interventions cannot be tested with these four columns.

Run `python3 check_allocations.py` to validate the frozen extract and print all 28 weekly totals. The [checker](check_allocations.py) verifies the digest, unique keys, date coverage, nonnegative values, totals and every row in the saved weekly table.
