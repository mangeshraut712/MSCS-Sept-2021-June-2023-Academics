# Supplemental CS 502 practice

These are new exercises derived from the available code. Their labels organize study topics and do not establish that earlier homework or exams were assigned. Run `python3 -B verify.py` from CS 502. The [early exercises](../verify.py) use the local teaching model. The [midterm and final exercises](Practice.java) compile against the coursework.

## HW1 practice · represent one byte

Predict what [the conversion loop](../student_homework3/question4.txt) writes at addresses 232–239 for decimal 75. Explain why the loop fills memory backward.

Dividing by two gives successive quotients 37, 18, 9, 4, 2, 1, 0, 0. The remainders 1, 1, 0, 1, 0, 0, 1, 0 arrive least significant first. Adding 48 converts each to its ASCII digit. Storing from address 239 down to 232 gives **01001011** in increasing address order. Its set bits contribute 64 + 8 + 2 + 1 = 75. The runner compares all 256 byte values with Python's eight-digit binary formatting.

## HW2 practice · loop and stack invariants

Compute 1 + … + 6 using the [inclusive range loop](../student_homework3/question2.txt) and [recursive routine](../student_homework4/question4.txt). Where does each keep its unfinished work?

The loop starts with A = C = 1. Each increment of A adds the new A to C, so C is always A(A+1)/2. It visits totals 1, 3, 6, 10, 15, **21**. The recursion saves the current addend, evaluates the smaller sum and adds the saved term on return. The base case returns zero. Both perform linear work, but the recursive version uses linear stack space. The model compares both routines against the formula for 1 through 22. The largest sum is 253, still within an unsigned byte.

## Midterm practice · analyze repeated work

1. Trace [recursive exponentiation](../student_homework5/exponentTimings.java) for 3¹³. Exponents descend through 13, 12, 6, 3, 2, 1, 0. Returning through these calls produces 1, 3, 9, 27, 729, 531441 and **1594323**. The method uses six multiplications compared with thirteen in the simple loop. BigInteger products have different costs depending on operand size.
2. Predict the recursion depth of a strict less-than partition on 20,000 copies of 7. Every pivot leaves 19,999, then 19,998 and so on in one partition. The old implementation overflowed a 512 KiB JVM stack. The [corrected quicksort](../student_homework7/quicksort.java) groups all equal values in one pass and recurses only on the smaller strict partition. Each nested call handles at most half as many keys, bounding stack depth by O(log n). The tests include 500 seeded prefix sorts with a trailing element that must remain untouched.

## Final practice · queues, trees and heaps

1. Starting at 0, remove every third person from seven. The queue removes 2, 5, 1, 6, 4, 0, **3**. A full rotation preserves order, so [Josephus](../student_homework8/Josephus.java) moves only (step−1) mod remaining people before each removal. After removing the first person, index zero in the reduced problem corresponds to step mod n in the original. Thus J(1) = 0 and J(n) = (J(n−1) + step) mod n. The test checks this independent survivor calculation and checks the entire elimination order against indexed list removal in 200 cases.
2. Insert 6, 4, 1, 10, 8, 5, 12, 4 into a BST and a min-heap. The BST ignores the duplicate, so it has seven nodes and height two. Deleting 6 replaces it with the smallest key in the right subtree, 8. Draining the heap yields 1, 4, 4, 5, 6, 8, 10, 12. A separate test checks every key in the [random tree experiment](../student_homework9/BSTTester.java) at N = 2048. Sampling with replacement from only 1024 values previously made that node count impossible.
