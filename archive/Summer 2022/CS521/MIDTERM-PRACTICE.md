# CS 521 supplemental midterm

This is new practice based on the archived homework. No original midterm or exam schedule was available. Try the questions before reading the solutions. Run `python3 -B verify.py` for [checks of all four exercises](verify.py), including the [selection algorithms](practice.py). The growth-rate check samples ε = 1/m for m from 1 to 100 at and beyond the boundary. The proof below covers all positive ε.

## Questions

1. [Growth rates](Handouts/CS_521_hw1_2022.tex). A square image has side length s. One algorithm takes the cube of the pixel count, another takes s⁵ steps. Which is asymptotically faster? Prove the result using the definition of little-o.
2. [Selection](Handouts/CS_521_hw2_2022.tex). For [8,3,5,3,2,9,1,6], find ranks 1, 2, 4 and 8 without sorting the full array. Explain how duplicate keys affect the split and give a worst-case bound. Then find the largest three keys in ascending order.
3. [Tree structure](Handouts/CS_521_hw3_2022.tex). Reconstruct the BST with preorder [6,3,1,4,9,8]. Give its inorder traversal. Can [6,3,9,4] be a BST preorder? Explain why a sorted input can still be processed in linear time.
4. [Shortest paths](Handouts/CS_521_hw4_2022.tex). The only arcs are s→a of weight 5, a→b of weight 0 and b→a of weight 0. Decide whether each proposed labeling (0,1,1) and (0,5,5) is correct. Why can a test based only on incoming equalities fail?

## Worked solutions

1. The first runtime is (s²)³ = s⁶. For every ε > 0 choose an integer threshold strictly greater than 1/ε. Beyond it, s⁵/s⁶ = 1/s < ε. The second runtime is little-o of the first.
2. The maximum gives rank eight, 9. Split around the lower median, 3. Keeping four items gives [3,3,2,1] in original order. Repeating leaves [2,1], then [1]. Reading maxima in reverse gives **1, 2, 3, 9**. Tag keys by original index before splitting so equal values at a boundary still give exactly half. In deterministic selection, groups of five supply a pivot discarding at least 3n/10 − O(1) keys from the next search. The recurrence S(n) ≤ S(⌈n/5⌉) + S(7n/10 + O(1)) + O(n) is linear by induction because the fractions sum to 9/10. The repeated selections cost at most a geometric series of linear costs. For the top three, select rank six, then sort only the three retained values to obtain **6, 8, 9**.
3. Root 6 has left child 3 with children 1 and 4. The right child 9 has left child 8. Inorder gives **1, 3, 4, 6, 8, 9**. Once 9 starts the right subtree of 6, a subsequent 4 violates its lower bound. Keep one advancing cursor and pass open value bounds to each recursive call. A rejected key stays available to the next call. A skew tree needs linear stack space, but each accepted node still generates just two calls. For deep inputs use an explicit stack to avoid the interpreter's recursion limit.
4. The source arc is the only way into the cycle, so both distances are 5. Both proposed vectors satisfy the edge inequalities and each nonsource vertex has an incoming equality within the cycle. Only **(0,5,5)** gives a tight path from s. A reachability scan of tight arcs rules out the unsupported cycle. The [distance checker](verify.py) implements that test.
