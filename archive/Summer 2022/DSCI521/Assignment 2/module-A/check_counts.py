"""Verify the course word counts and the two versions of the numeric analysis."""
import hashlib
import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
DIGESTS = {
    "nyt.csv": "c613a3d0cae852573ca9927717508ed475ac655af070cdf32b7f2aa5fcb09cf4",
    "Data_Set_S1.txt": "a78acfd73106e6d69fbd369f1fece3267df7af901ec4a3b8bb8c0c27bb409b5d",
}


def verify():
    for name, expected in DIGESTS.items():
        with (DATA / name).open("rb") as stream:
            if hashlib.file_digest(stream, "sha256").hexdigest() != expected:
                raise ValueError(f"Unexpected data in {name}")

    # Read the original orientation to check the transpose used in the notebook.
    ratings = pd.read_csv(DATA / "Data_Set_S1.txt", sep="\t", skiprows=3)
    counts = pd.read_csv(DATA / "nyt.csv", dtype=np.int32)
    dates = pd.to_datetime(counts.columns)
    assert dates.equals(pd.date_range("1987-01-01", "2007-06-19"))
    assert counts.shape == (10222, 7475) and ratings.word.nunique() == len(ratings) == len(counts)
    matrix = counts.to_numpy()
    assert matrix.min() >= 0
    totals = matrix.sum(axis=1, dtype=np.int64)
    assert totals.sum() == 868729965 and (totals == 0).sum() == 228
    scores = ratings.happiness_average.to_numpy()
    mean = np.average(scores, weights=totals)
    distribution = pd.Series(totals, index=scores).groupby(level=0).sum().cumsum()
    median = distribution.index[distribution.ge(totals.sum() / 2)][0]
    np.testing.assert_allclose(mean, 5.368698927128638, rtol=0, atol=1e-12)
    assert median == 5.24

    archived = json.loads((ROOT / "A2-module-A.ipynb").read_bytes())["cells"]
    original = "".join(archived[41]["outputs"][0]["text"]).splitlines()[:10]
    values = matrix[ratings.word.eq("year's").to_numpy()][0]
    z_sample = (values - values.mean()) / values.std(ddof=1)
    np.testing.assert_allclose(z_sample[:10], [float(row.split()[1]) for row in original],
                               rtol=0, atol=5.1e-7)
    z_population = (values - values.mean()) / values.std()
    np.testing.assert_allclose(z_population[:3], [4.413570, 4.694376, 1.699111],
                               rtol=0, atol=5.1e-7)

    keep = np.abs(scores - 5) > 1
    daily = pd.Series((scores * keep) @ matrix / (keep.astype(float) @ matrix), index=dates)
    normalized = daily / daily.groupby(dates.day_of_week).transform("mean")
    changes = normalized.diff() / normalized.std(ddof=0)
    expected_dates = ["1999-06-19", "2001-09-12", "1988-07-31", "2003-04-05", "1998-08-22",
                      "1989-01-21", "1992-07-04", "1987-10-24", "2006-03-29", "1999-06-20"]
    extreme = pd.concat([changes.nsmallest(5), changes.nlargest(5).iloc[::-1]])
    assert extreme.index.strftime("%Y-%m-%d").tolist() == expected_dates
    np.testing.assert_allclose(extreme, [-5.829010, -4.232600, -3.646154, -3.560870, -3.480828,
                                         3.605293, 3.893948, 4.071007, 4.643185, 5.286476],
                               rtol=0, atol=5.1e-7)
    print(f"Verified {len(dates):,} days, {len(scores):,} words, {totals.sum():,} counts")
    print(f"Weighted mean {mean:.12f}, median {median:.2f}. All ten extreme changes matched.")


if __name__ == "__main__":
    verify()
