# CS 502 assignment review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

Run `python3 -B verify.py` here with Python 3 and JDK 21. The [runner](verify.py) models the seven assembly programs, compiles the Java submissions and runs [Java assertions](Check.java) in a temporary directory. These checks passed locally. Week 0, homework 1–2, separate exams and a standalone project were absent. No calendar was available to map homework to weeks.

| Work | Evidence and corrections |
| --- | --- |
| [3](student_homework3/) | The model returned 81 for 3⁴, 108 for 10 through 17, `elppA` and `01001011`. Added guards for exponent zero and equal range endpoints and corrected an uncommented label in Q4. |
| [4](student_homework4/) | Parity and divisibility by three matched independent formulas for all 256 byte values. Recursive summation matched for inputs 0–22. Q3 has 15 written entries. The prompts needed to grade them were absent. |
| [5](student_homework5/) | Compared four power methods with BigInteger.pow for bases −3 to 3 and exponents 0–30. All now reject negative exponents consistently. |
| [6](student_homework6/) | Typed a simulated a followed by the stop symbol. EOF returns the partial message. Invalid replies previously advanced the linear scan and could cause a premature stop. They now repeat the question. The test types all 28 non-stop symbols after two invalid replies. The reflection counts c as fifth. It is at index 5, requiring six prompts. Extracted the embedded [binary search](student_homework6/bsearch.java) and checked all 29 symbols, invalid input, EOF and stopping at confirmation. Each symbol takes four or five range questions plus confirmation. Type ! directly to finish, or confirm the symbol ! to append it. |
| [7](student_homework7/) | Bubble, insertion, merge and quicksort matched Arrays.sort on seeded arrays of lengths 0–100 including duplicates and negative values. |
| [8](student_homework8/) | Checked FIFO order across two fill/drain cycles, Josephus (5, 2), zero people, missing or malformed inputs, negative counts and nonpositive steps. |
| [9](student_homework9/) | Ran BSTTester and checked empty height, duplicates, minimum and two-child root deletion. A perfect tree has height log₂(n+1) − 1 in edges. Sorted distinct insertion can yield n − 1, so the written logarithmic estimate depends on tree shape. |
| [10](student_homework10/) | Heap sort passed the same array tests. A zero-capacity heap now grows on first insertion and retains the correct minimum after deletion. |

The assembly model uses integer arithmetic, symbolic labels, a logical stack and a fixed text address. It checks these examples without reproducing the original assembler, byte overflow or hardware limits. The HW7 and HW10 workbooks are byte-identical. They contain one dataset of 15 sizes (8 through 131072) with five sorting methods. The runner checks fresh results for ten arrays per size through 1024 for bubble and insertion sort (using the optional `--quick` flag) and through 131072 for the other three. It also checks the two HW5 programs’ displayed powers and timing row counts. Elapsed times vary by machine. The archived files remain unchanged. Text extraction identified the [Karp–Rabin](Papers/502%20research%20paper%201.pdf) and [Edmonds–Karp](Papers/502%20research%20paper%202.pdf) papers. These document checks do not establish academic correctness.

## New study material and regression checks

[Worked HW1, HW2, midterm and final practice](practice/README.md) draws on the available submissions. These exercises were written during review. The course runner includes them automatically. It passed all 256 byte conversions, 22 paired sum traces, the equal-key stack regression, 500 duplicate-heavy prefix sorts, 200 Josephus cases and the 2,048-key tree check.

HW7 now uses three-way quicksort with bounded recursion. HW8 skips full turns around the queue. HW9 samples distinct keys so its reported N equals the actual node count. These changes affect future measurements. Archived measurements remain unchanged.

## Corrections to the written analyses

**HW5.** The [archived analysis](student_homework5/student_analysis.txt) reports myPow2, myPow1 and the built-in method in ascending elapsed time for 7²¹. The snippet computes the built-in power before timing begins and includes printing in the timed intervals. That ranking cannot establish which computation is fastest. For exponent 21 the loop uses 21 multiplications. The recursive exponents 21 → 20 → 10 → 5 → 4 → 2 → 1 → 0 require seven. Multiplication cost also depends on operand size. The [table program](student_homework5/exponentTimings1.java) times just the power calls, with one observation per method per exponent.

**HW6, questions 1–2.** The [reflection](student_homework6/hw6_reflect.txt) omits the sentence, so its exact total cannot be recovered. For correct replies and a message of length m in the shared alphabet (excluding the linear stop symbol), count each displayed question, including the final stop prompt.

- Linear search takes the sum of the one-based symbol positions plus two prompts to stop. For `c`, reject space, `!`, `.`, `a` and `b`, then accept `c`. That gives eight prompts including the stop.
- Binary search takes 6m − k + 1 prompts, where k counts occurrences of `l`, `s` and `z`. Those three need four range questions and a confirmation. All others need five and a confirmation. For `c`, answer `y y n y n`, confirm with `y`, then enter `!` at the next prompt. That gives seven prompts.

**HW6, questions 3–4.** For a user answering by blinking, binary search limits each symbol to six replies. A linear scan can take 29 for `z`, though a space takes only one. With equally likely symbols excluding the stop symbol, linear search averages (435 − 2)/28 ≈ 15.46 replies per symbol, compared with (6 × 28 − 3)/28 ≈ 5.89 for binary search, before stopping. Actual effort depends on the text and how easily the user can answer range questions. One improvement would be to split the alphabet into contiguous ranges of roughly equal probability using observed letter frequencies. This would keep the range questions intact while favoring common letters, potentially increasing the worst-case count.

**HW9.** In the [tree analysis](student_homework9/analysis.docx), distinguish the number of keys from the number of levels. At most 1 + 2 + 4 + 8 = 15 keys fit in four levels. With 16 distinct keys, even a minimum-height BST needs five levels and some successful search visits five nodes. Inserting 1 through 16 in order makes the search for 16 visit all 16. For n positive, the minimum edge height is ⌈log₂(n + 1)⌉ − 1. The average successful search cost under uniform queries is one plus the mean node depth, which depends on the actual shape.

The embedded comparison table in the tree analysis uses base-two logarithms. At n = 1, both log₂(n) and n log₂(n) evaluate to zero. The table lists one for each, which could represent a minimum unit of work but is not the value of either expression. A successful lookup in a one-node tree visits the root once at depth zero.

### HW7 large input check

The [additional driver](LargeSort.java) compares bubble sort and insertion sort with `Arrays.sort` on separate copies of the same 131,072 integers (seed 502). Both matched. This is one correctness trial per algorithm. The regular checks use smaller inputs for repeated quadratic timings.

```sh
out=$(mktemp -d)
javac -d "$out" LargeSort.java student_homework7/bubbleSort.java student_homework7/insertionSort.java &&
java -cp "$out" LargeSort
```
