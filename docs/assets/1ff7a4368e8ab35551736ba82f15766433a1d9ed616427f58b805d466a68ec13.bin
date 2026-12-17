"""Recompute conceptual examples from archived inputs, plus metric arithmetic."""
from pathlib import Path
from math import isclose
import json
import pandas as pd
from gender_guesser.detector import Detector

root = Path(__file__).resolve().parent
d = pd.read_csv(root / "Assignment 1/module A/data/demographics.csv").set_index("Location")
delta = (d[['Age_19_25','Age_26_34','Age_35_54','Age_55_64']].sum(axis=1)
         - d[['Adults_with_Children','Adults_with_No_Children']].sum(axis=1))
assert list(delta.loc[['Pennsylvania','Colorado','Georgia','Alabama','North Carolina']]) == [0,0,0,-100,-200]
s = pd.read_csv(root / "Assignment 2/module-B/data/employee_salaries.csv")
assert s.calendar_year.value_counts().loc[2017] == 125399
row = s.loc[256043]
assert isclose(row.ytd_overtime_gross * 2087 / (1.5 * row.annual_salary), 5757.535828, abs_tol=1e-6)
# Reproduce the B13 population after the department, name and overtime filters.
departments = s.loc[s.department != "POLICE DEPARTMENT", "department"].value_counts().head(5).index
pay = s[s.department.isin(departments)].dropna()
classify = Detector(case_sensitive=False).get_gender
groups = pay.first_name.map(classify)
pay = pay[groups.isin(["male", "mostly_male", "female", "mostly_female"]) & pay.annual_salary.ne(0)]
assert len(pay) == 97638 and pay.ytd_overtime_gross.min() == 0
means = pay.groupby(pay.ytd_overtime_gross.gt(0)).annual_salary.mean()
assert means.round(2).tolist() == [53820.26, 55793.56]
assert round(means.iloc[1] - means.iloc[0], 2) == 1973.30
assert round(pay.annual_salary.corr(pay.ytd_overtime_gross), 2) == 0.17
recipes = json.loads((root / "Assignment 2/module-C/data/train.json").read_text())
neighbors = {key: set() for key in ["salmon", "chocolate", "coffee"]}
for recipe in recipes:
    items = set(recipe["ingredients"])
    for key in neighbors.keys() & items:
        neighbors[key].update(items - {key})
for key, target in [('salmon',0.0839160839),('coffee',0.2245989305)]:
    x, y = neighbors[key], neighbors['chocolate']
    assert isclose(len(x & y) / len(x | y), target)
assert sum({'olive oil','salt'} <= set(r['ingredients']) for r in recipes) == 4177
assert sum({'butter','flour','salt'} <= set(r['ingredients']) for r in recipes) == 306
# B6 and B9 use different conditioning populations.
module_b = json.loads((root / "Assignment 3/module B/data/train.json").read_text())
romaine = [r["ingredients"] for r in module_b if "romaine lettuce" in r["ingredients"]]
feta = [r["ingredients"] for r in module_b if "feta cheese" in r["ingredients"]]
assert len(romaine) == 270 and sum("feta cheese" in items for items in romaine) == 12
assert len(feta) == 268 and sum("olive oil" in items and "salt" in items for items in feta) == 63
assert 78.125 - 70.3125 == 7.8125
# Count excerpts directly. A source row can supply both polarities.
archive = root / "Assignment 4/module-B/data/Hotel_Reviews.csv.zip"
columns = ["Positive_Review", "Negative_Review"]
counts = dict.fromkeys(columns, 0)
for chunk in pd.read_csv(archive, usecols=columns, chunksize=25000):
    for column in columns:
        values = chunk[column].dropna().str.strip()
        missing = "No " + column.split("_")[0]
        counts[column] += int((~values.isin(["", missing])).sum())
assert list(counts.values()) == [479609, 386999]
assert round(100 * counts["Positive_Review"] / sum(counts.values()), 2) == 55.34
print("Demographics, salary conversion, recipe counts, graph similarities and score arithmetic passed")
