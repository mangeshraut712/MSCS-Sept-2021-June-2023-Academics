# CS 501 · Spring 2022 coursework review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

On 17 December 2026, JDK 21 compiled the available weekly Java sources, midterm, exponent programs and final into temporary directories. The [course check](check_course.py) passed 46 cases. The [project checks](Project2Final/check_flows.py) passed the standalone, packaged and reconstructed default-package workflows. Run both from here with Python 3 and the JDK on PATH.

```sh
python3 check_course.py
python3 Project2Final/check_flows.py
```

| Material | Check and scope |
| --- | --- |
| [Week 0](Week0/) | Added [offline practice](Week0/practice.py) covering hardware, networking, compilation and number bases. All 1,024 conversion checks passed with `python3 Week0/practice.py --check`. External quizzes were not attempted. No local Java deliverable found. |
| [Week 1](Week1/) | A 410-square-foot wall required one gallon and one quart. The calorie example rounded up to 21 minutes. Only Word lock files remain for the prompts. |
| [Week 2](Week2/) | Ran identity generation with fictional names. Scores 50, 70 and 90 averaged 70. |
| [Week 3](Week3/) | Tested two wall areas, ran random conversion and converted binary 1010 to decimal 10 and back. |
| [Week 4](Week4/) | Entered a protein ingredient. Fixed the café game so DONE buys nothing. Verified empty choices cost zero and a single $2 drink costs $2. |
| [Week 5](Week5/) | Ran both Bodega and Truck testers. The truck exercise was reconstructed as described in the [run guide](README.md). |
| [Midterm](student_midterm/) | Selected the only board game from a mixed list with mixed-case input and handled a list containing no board games. |
| [Week 6](Week6/) | Checked each histogram bin and all three means against the 100 readings per trial. |
| [Week 7](Week7/) | Ran the instrument and currency demos and checked for Indian coin output. |
| [Week 8](Week8/) | Temperatures 2, −1, 3 and 4 averaged 2.0. Verified that the archived program includes repeated endpoint values and rejects descending ranges. The practice version also checks the full signed integer range. |
| [Week 9](Week9/) | Verified sorted names and all five previous and next neighbor pairs, including both null boundaries. |
| [Project 1](Proj1Final/) | Checked that 2 to the tenth power appeared as 1024 in console and file output. The [earlier program](exponentTimings.java) printed 1048576 for the powers-of-two demonstration. Timing accuracy was not assessed. |
| [Project 2](Project2Final/) | Tested hotel booking, persistence, meals and checkout, plus carwash accounts, purchases, receipts and combined reward redemption with fictional data. |
| [Final](Final/) | The [diagram](Final/final.png) shows Digital extending Physical. Preserved that relationship and stored previously discarded constructor fields in a Contact accessible via getContact(). Tested name changes, email, phone, stars, all address fields and the address-only constructor. |

The Week 6–9 Word documents contain written responses and code fragments. The four runnable meeting programs below are new reconstructions. Original Java meeting submissions were absent. A successful demonstration confirms execution only. No grades or submission receipts were checked.

## Week 2 statistics lab

The [worksheet](Week2/Week2Lab.docx) asks for pseudocode and several tests. This reconstruction follows [TestScoreStatistics.java](Week2/2_student_lab2/TestScoreStatistics.java). Read three grades and report their mean, lowest and highest values, and spread.

```
READ a, b, c
lowest ← min(min(a, b), c)
highest ← max(max(a, b), c)
spread ← highest − lowest
mean ← (a + b + c) / 3
PRINT mean, lowest, highest, spread with labels
```

The course check verifies all four outputs for each input. The second example comes from the worksheet.

| Grades | Mean | Minimum | Maximum | Spread |
| --- | ---: | ---: | ---: | ---: |
| 50, 70, 90 | 70 | 50 | 90 | 40 |
| 90, 50, 20 | 160/3 | 20 | 90 | 70 |
| 82.5, 82.5, 82.5 | 82.5 | 82.5 | 82.5 | 0 |

## Week 3 reading trace

The [meeting worksheet](Week3/Week3Meet_Template.docx) asks for an execution trace. [PuzzlePage](Week3/Week3Meet/PuzzlePage.java) and [WordScramble](Week3/Week3Meet/WordScramble.java) reproduce its embedded source with two corrections. The original calls an undefined `reverseString` and leaves `mix` potentially uninitialized. The runnable copy calls `reverse` recursively and starts `mix` with the uppercased word, so a word without vowels is simply reversed.

For input `tea`, the constructor sets the field to `NA`. The scanner reads `tea` into the local variable and the setter stores `TEA` in the field. Index `a = 2` rotates it to `ATE`. Then `e = 1` rotates the original `TEA` to `EAT`, overwriting the first rotation. Each of `i`, `oh` and `u` is −1. The recursive calls receive `EAT`, `AT`, `T` and the empty string. They return the empty string, `T`, `TA` and finally `TAE`. The course check verifies this result and `myth` → `HTYM`.

## Supplemental lab practice

[LabPractice.java](practice/LabPractice.java) adds seven runnable exercises and thirteen checks alongside the archived Java programs. Use JDK 17 or later from this directory. Each run takes a command on standard input.

```sh
out=$(mktemp -d)
javac -d "$out" Week*/*/*.java practice/LabPractice.java
for task in quiz inventory dice music drill; do
  echo "$task" | java -ea -cp "$out" LabPractice
done
printf 'recipe\nEgg\nprotein\n2\n150\nRice\ncarb\n1 cup\n201\nDONE\n2\nprotein\n' | java -ea -cp "$out" LabPractice
echo 'temperatures 4 2 -1 3 4 1 3' | java -ea -cp "$out" LabPractice
```

- [Week 3 lab](Week3/Week3Lab.docx) `quiz` generates one question per conversion direction without printing solutions.
- [Week 4 lab](Week4/Week4Lab.docx) `recipe` treats calories as the total for each entered quantity. Quantities accept a positive integer and an optional unit such as 1 cup. The example yields 351 calories, 175.5 per serving, and only Egg in the protein list. Type filters ignore capitalization and surrounding spaces. The program rejects blank names and types, nonfinite totals and nonpositive servings.
- [Week 5 lab](Week5/Week5Lab.docx) `inventory` uses fictional stock counts and prices in cents. The archived Bodega getter generates a fresh count and its expiry check ignores the supplied date. The practice version uses fixed counts and shows items due from May 1 through May 8, 2022 inclusive, plus items above desired stock. Nonfood is marked taxable.
- [Week 6 lab](Week6/Week6Lab.docx) `dice` prints both one-die and two-dice histograms. Checks compare every bin and all three means against the printed rolls.
- [Week 7 lab](Week7/Week7Lab.docx) `music` plays four instruments through one collection of Music objects.
- [Week 8 lab](Week8/Week8Lab.docx) `temperatures` keeps input order and uses zero-based indices with an exclusive end, consistent with the worksheet's ten readings from 10 to 20. The example averages −1 and 3. The archived Temp program instead selects sorted values by temperature.
- [Week 9 lab](Week9/Week9Lab.docx) `drill` links student objects directly and sorts by surname, breaking ties by first name. Checks cover both ends and the two students named Lee.

## Meeting reconstructions

Run the course check above for all four exercises. To see a worksheet trace directly, use a JDK with assertions enabled, for example `java -ea Week8/Week8Meet/Meeting8.java`.

### Week 6 · Arrays

[Worksheet](Week6/Week6Meet_Template.docx) · [Meeting6.java](Week6/Week6Meet/Meeting6.java)

The inner planets array has four entries. The full Planet array contains eight objects. Index 2 gives Earth and index 8 is out of bounds in the full array. A varargs parameter arrives as an array, including a zero-length array for an empty call. The seating loop extends the worksheet's 20 rows to 22 to cover both example seats, 10C and 22A.

### Week 7 · Inheritance

[Worksheet](Week7/Week7Meet_Template.docx) · [Meeting7.java](Week7/Week7Meet/Meeting7.java)

Vehicle owns range, capacity and cargo. The reconstruction treats capacity as pallet count. Boat and Truck share a fuelable base class. Van fills the fifth fleet slot. A loop tests duplicate loads, unloading, fuel and full capacity. The shop example separates attraction details shared across activities from product type and sale items. It models only the worksheet's breakout component.

### Week 8 · Sorting and search

[Worksheet](Week8/Week8Meet_Template.docx) · [Meeting8.java](Week8/Week8Meet/Meeting8.java)

The event example accepts the five named activities and skips an invalid entry. The finally block counts all six attempts. The two sort traces use the worksheet’s nine values. Selection swaps the smallest remaining item into place. Insertion moves each next item into the sorted prefix. Both produce 1 through 9.

For 100 equally likely successful searches, the measured minimum, mean and maximum probe counts are 1, 50.5 and 100 for linear search, and 1, 5.8 and 7 for binary search using the lower midpoint. Average growth is linear and logarithmic respectively. Binary search requires ordered data.

### Week 9 · Lists, queues and stacks

[Worksheet](Week9/Week9Meet_Template.docx) · [Meeting9.java](Week9/Week9Meet/Meeting9.java)

The array search compares values, including null, and reports absence only after the full scan. Replacement returns the prior value. For an agenda, a linked list supports constant-time edits at an existing iterator, but finding a position can take linear time. An array list gives constant-time indexed access and shifts later elements on middle insertion.

The FIFO car wash takes two minutes per vehicle. Arrivals at minutes 0, 0, 1 and 8 start at 0, 2, 4 and 8, totaling five minutes of waiting. The two browser stacks preserve back and forward order, clear forward history on a new visit and tolerate empty navigation.
