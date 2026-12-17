# CS 502 · Winter 2022 coursework

[Original course folder](../../../archive/Winter%202022/CS%20502/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Course overview](../README.md) · [Worked practice](practice/README.md) · [Test runner](verify.py)

Run `python3 -B verify.py` here with Python 3 and JDK 17 or later. You can also pass the full path to the script from anywhere. Java classes build in a temporary directory. Keep the overview's separate Josephus demo out of this compilation. Both programs use the same class name.

## Compare the solutions

| Homework | Preserved work | Comparison or correction |
| --- | --- | --- |
| 3 | [Power, inclusive sum, string reversal and byte conversion](originals/hw3/) | [Pair the endpoints](improved/hw3/question2.txt) to cut the number of loop iterations. Both sums require x ≤ y. Count the center only once for an odd number of terms. |
| 4 | [Parity and divisibility by three](originals/hw4/) | [Recursive sum](improved/hw4/question4.txt) replaces each argument with its result. Trace the return from zero up to 22 to obtain 253. |
| 5 | [Two Java timing programs](originals/hw5/) | [Iterative squaring](improved/hw5/Powers.java) consumes one exponent bit per iteration without recursion. Compare all five methods with BigInteger.pow before interpreting timings. The written timing example computed one answer before starting its timer and timed printing. Its ranking is unreliable. |
| 6 | [Linear symbol search](originals/hw6/lsearch.java) | [Binary search](improved/hw6/bsearch.java) adapts an idea in the reflection. Counting the stop, typing c needs eight prompts in the linear version and seven in the binary version. |
| 7 | [Timing data](originals/timings.csv) | [Four sorting algorithms](improved/hw7/Sorts.java) include three-way quicksort. Grouping equal keys prevents a long chain of recursive calls on constant inputs. |
| 8 | [Josephus](originals/hw8/Josephus.java) | A [new FIFO adapter](improved/hw8/Queue.java) supplies the queue. For five people and step two, expect 1 3 0 4 2. [Practice.java](practice/Practice.java) compares the entire order against indexed removals. |
| 9 | The local analysis compared tree sizes and heights. | [BST experiment](improved/hw9/BST.java) shuffles distinct keys so the requested size equals the node count. Four levels accommodate at most 15 keys. Inserting 16 ordered keys produces height 15 in edges. |
| 10 | [Same timing series as HW7](originals/timings.csv) | [Min-heap and heap sort](improved/hw10/Heap.java) grow from zero capacity and preserve duplicate keys. Compare the output with Arrays.sort in [Check.java](Check.java). |

## Evidence and limits

The ten source files under `originals/hw*` match the available local copies byte for byte, including legacy line endings. Those copies already include earlier corrections. Their exact submission-time contents are unknown. The CSV extracts the numeric cells from two identical workbooks once. Times are in milliseconds. Zeros may reflect clock resolution. At 131,072 keys, insertion sort took about 2,141 ms and merge sort 15 ms in the recorded experiment. The runner checks the data shape and tests fresh sorts separately. It does not reproduce the historical timings.

The Python model uses symbolic labels, integer arithmetic and a logical stack. It checks all byte inputs for conversion, parity and divisibility, but does not emulate hardware overflow or memory limits. Java assertions cover negative exponent rejection, search retries and EOF, seeded sorts, FIFO order, deletion and heap behavior.

Instructor templates, third-party readings, office files, personal details and ungraded answer lists remain outside this collection. No separate HW1, HW2, midterm, final or standalone project was found. The [worked exercises](practice/README.md) are supplemental study material.
