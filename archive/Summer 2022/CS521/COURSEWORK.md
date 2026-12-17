# CS 521 worked review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

[Homework 1](Handouts/CS_521_hw1_2022.tex) and [Homework 2](Handouts/CS_521_hw2_2022.tex) contain prompts only. The solutions and corrections below are new study notes. The archive has no week labels, week 0 material, separate midterm or standalone project. All five original documents compiled to [reading copies](build/) with Tectonic using cached packages. The 27 pages include historical answers and typesetting warnings.

Run `python3 -B verify.py` for [independent tests](verify.py). They passed for both identities through 100, partition exchange counts and reconstructed trees for all permutations of sizes 1–7, heavy hitters over three symbols through length 7, and 729 directed graphs on three vertices with 16 candidate distance vectors each. These are finite checks of the review algorithms. They do not execute the embedded TeX listings.

## Homework 1

1. Both right sides vanish at zero. Write the first as n(n+1)(n+2)/3. Subtract the expression at n−1 from that at n to obtain n(n+1). The corresponding difference for the second formula is [(n−1)2 − (n−2)]2ⁿ = n2ⁿ. Each induction step therefore adds exactly the next summand.
2. Multiply the two eventual upper bounds beyond the larger threshold. For division take f = r = g = n+1 and s = (n+1)². The quotient 1 cannot be bounded by a constant times 1/(n+1). For comparability start both sequences at 1. On odd steps increment g by one and set f to (n+1) times the new g. On even steps reverse roles. Both strictly increase and each ratio is unbounded along its chosen parity.
3. In order the results are Θ, little-o, little-o and little-ω for f relative to g. Change of base gives the first two. For the third put t = ln n and compare t² to exp(t/2), whose cubic term suffices. For the fourth compare √n ln 2 with 2 ln n in the exponent.
4. For real x ≥ 16, √x − log₂x starts at zero and has positive derivative. Thus (log₂n)² ≤ n, so n^(log₂n) ≤ 2ⁿ with C = 1 and threshold 16.
5. The same argument gives log base b of n ≤ √n/log₂b for fixed b > 1.
6. A common side length y gives a runtime ratio of 100y³ + 20/y − 100/y⁵. It diverges, violating even the little-o requirement for ε = 1.

## Homework 2

1. Stop quicksort on blocks of at most k+1. Partition boundaries prevent inversions across blocks. Balanced splits cost Θ(n log(n/(k+1))) for k much smaller than n. To see why no split pattern beats this, at depth d at most 2ᵈ−1 pivots have been removed above that level and at most 2ᵈ stopped blocks of size ≤ k+1 can have accumulated. Thus at least n−2ᵈ(k+2)+1 keys still need partitioning. Whenever 2ᵈ(k+2) ≤ n/2 this costs Ω(n), giving the matching lower bound as n/(k+1) grows. Insertion sort takes Θ(n + inversions), at most O(n(k+1)) because each key crosses at most k predecessors. Reversed blocks of k+1 consecutive ranks attain the worst-case order.
2. A maximum at the front followed by increasing smaller keys travels through n−1 swaps, the entire swap budget. The mean is at most 2(n−1)/n and the same example attains it. The printed partition returns the wrong position when the pivot is already largest. If the scan reaches r, return r immediately.
3. There are k+1 listed ranks. Record the maximum, then repeatedly select the lower median by median-of-medians and retain exactly the lower half including that median, breaking ties by original index. Record each new maximum down to size one. Total work is Θ(n) by the geometric series.
4. For 1 ≤ k ≤ n, select rank n−k+1, isolate exactly k largest keys and mergesort those keys. Selection and partition take Θ(n), sorting Θ(k log k).
5. For T(n) = aT(n/b) + f(n), compare f(n) with nᵖ where p = log_b a.
   - (a) p = 2. The linear toll is smaller by a factor of n, so case 1 gives Θ(n²).
   - (b) p = 2. The quadratic toll matches nᵖ, so case 2 gives Θ(n² log n).
   - (c) p = log₂ 3 < 2. The quadratic toll dominates by a polynomial factor with exponent 2 − p. Regularity holds since 3f(n/2) = 3f(n)/4, so case 3 gives Θ(n²).
   - (d) p = 4 since 3⁴ = 81. Dividing the toll by n⁴ yields 1/3 + 81/n, bounded above and below by positive constants for n ≥ 1. Case 2 gives Θ(n⁴ log n).

**Why selection in Questions 3 and 4 is worst-case linear.** Group m keys in fives and recursively select the median of the group medians. On each side of this pivot, including equality, at least half the groups contribute three keys each except possibly one incomplete group. After a linear partition, the recursive side contains at most 7m/10 + O(1) keys. Together the two recursive calls therefore use at most 9m/10 + O(1) keys. For sufficiently large m this is at most 19m/20, so a linear induction bound Cm absorbs a partition and grouping cost cm whenever C ≥ 20c and C also covers the small cases. In Question 3 the surviving pool always contains exactly the smallest ranks up to its size, so its maximum has that rank in the original input. In Question 4 a comparison algorithm must inspect all n keys and can face k! orders of the selected keys, giving a matching Ω(n + k log k) worst-case bound.

## [Homework 3](Handouts/CS_521_hw3_2022.tex)

1. The bounds-based reconstruction in verify.py consumes the next key only if it lies strictly between its bounds, then visits left and right. The cursor always points to the first unused key. A preorder subtree is contiguous and ends at the first key outside its bounds, so induction on subtree size establishes uniqueness. There are n successful calls and n+1 empty ones.
2. For sorted distinct keys use half-open intervals. Return empty for lo = hi. Otherwise take mid = floor((lo+hi)/2), recursively build [lo,mid) and [mid+1,hi) as children. Every call preserves sorted order and child sizes differ by at most one. Each index becomes a node once, giving Θ(n).
3. Zero both degree arrays and increment out[u] and in[v] per arc u→v, Θ(V+E). Cached list lengths give all outdegrees in Θ(V).
4. For simple undirected adjacency lists, stop scanning upon seeing 2V entries. Then E ≥ V proves a cycle since a nonempty forest has at most V−1 edges. Otherwise DFS every component and detect a visited neighbor other than the parent. Such an edge closes a tree path, and a cyclic component must have a non-tree edge. Both phases cost O(V), including graphs with many edges.

### Homework 3 pseudocode and loop invariants

Questions 1, 2 and 4 explicitly ask for loop invariants. The [BST reconstruction](verify.py) and [cycle check](practice.py) use explicit stacks. The balanced builder uses recursion of logarithmic depth. A slot is a writable reference to the root or to one child of a node. Each new node starts with two empty children. Stacks pop the most recently pushed entry.

**1. Reconstruct a BST from distinct preorder keys.**

```text
root ← empty
i ← 0
pending ← [(root slot, −∞, +∞)]
while pending is nonempty
    slot, low, high ← pop(pending)
    if i = n or A[i] ≤ low or A[i] ≥ high
        continue
    x ← new node(A[i])
    write x into slot
    i ← i + 1
    push(pending, (x.right slot, x.key, high))
    push(pending, (x.left slot, low, x.key))
if i ≠ n return INVALID
return root
```

At each loop entry the nodes already created are exactly the prefix A[0..i) in preorder. The stack lists unexplored slots in preorder from top to bottom, with all ancestor restrictions encoded in their bounds. Initially the root is the only slot. A key outside the next interval forces that subtree to be empty for a valid input. Otherwise the key must be its root, and pushing right before left preserves the order. At termination any unused suffix is impossible. With m created nodes, one initial slot and two per node give 2m+1 iterations. For valid input m = n, even on a chain.

**2. Build a balanced BST from sorted keys.**

```text
root ← empty
pending ← [(root slot, 0, n)]
while pending is nonempty
    slot, lo, hi ← pop(pending)
    if lo = hi continue
    mid ← floor((lo + hi)/2)
    x ← new node(A[mid])
    write x into slot
    push(pending, (x.right slot, mid + 1, hi))
    push(pending, (x.left slot, lo, mid))
return root
```

The pending intervals partition the unused indices. Reading the partial tree inorder, substituting each pending interval for its slot, yields the original array. This holds for the initial full interval and survives each split because the middle key separates the two intervals. Empty intervals contribute nothing. Thus the finished inorder is correct. With height zero for an empty tree, a subtree of size m has a larger child subtree of size ⌊m/2⌋. Hence H(m) = 1 + H(⌊m/2⌋) = ⌊log₂ m⌋ + 1 for m ≥ 1. Adjacent child sizes give heights differing by at most one. The same slot count gives 2n+1 iterations. If keys repeat, use (key, original index) as the comparison key to obtain a strict ordering.

**4. Detect a cycle in a simple undirected graph with symmetric adjacency lists.**

```text
count ← 0
for each vertex u
    for each entry in Adj[u]
        count ← count + 1
        if count = 2|V| return YES
mark all vertices unseen
for each vertex s
    if s is seen continue
    mark s seen
    pending ← [(s, NONE)]
    while pending is nonempty
        u, parent ← pop(pending)
        for each v in Adj[u]
            if v = parent continue
            if v is seen return YES
            mark v seen
            push(pending, (v, u))
return NO
```

The first scan counts exactly the entries examined, so the forest bound above justifies its early return. In the second scan, each seen vertex has been pushed once. The discovery edges form a forest because each adds a fresh vertex. At each stack loop entry every seen vertex outside the stack has had its entire list examined. A seen nonparent neighbor therefore gives a second connection in the current tree, closing a cycle. An empty stack means the whole component has been explored. If no such edge was found, all components are trees. The first scan reads at most 2|V| entries and the second runs only when fewer exist, so the combined cost is O(|V|).

## [Homework 4](Handouts/CS_521_hw4_2022.tex)

1. Decreasing a tree edge by Δ decreases the chosen tree cost by Δ and any competing tree cost by either zero or Δ. No competitor becomes cheaper.
2. A general directed graph can have cycles. Require exactly one label per vertex, d[source] = 0 and d[v] ≤ d[u]+w for every edge. From the source traverse only edges satisfying equality and require all finite labels to be reached. The inequalities telescope along any path, giving lower bounds. Reached vertices have paths attaining those bounds. An infinity label cannot follow a finite one on a path. Conversely, genuine shortest paths have tight prefixes. This proves both directions in O(V+E). Checking local predecessors alone fails for a zero-weight cycle with falsely low labels.

### Checking the original Homework 4 diagrams

**Question 1.** In the S–T example discard the C loop and keep the cheaper A–B edge (6). Kruskal takes BD, DT, AC and CD. The next edge CB (4) closes C–D–B–C. The prose incorrectly discards CD (3), which the final drawing correctly keeps. BT and AB also close cycles. SA connects S, giving total weight 2 + 2 + 3 + 3 + 7 = 17.

In the A–F example, AB, BE, DE, EC and CF cost 1 + 2 + 4 + 4 + 5 = 16. The decrease of CF to 4 gives 15. Deleting CF would isolate F in this tree. The same graph also disproves the claim that decreasing a non-tree edge always brings it into the MST. Even decreasing EF from 7 to 6 leaves it strictly heaviest on E–C–F–E.

**Question 2.** Both pictures place an extra F over B. Use the lower F referenced by the edges and interpret each unarrowed link as two opposite arcs of equal weight. From A, the labels in alphabetical order A through H are **(0, 4, 7, 6, 7, 7, 5, 6)**. The drawn tree reaches B and G directly, C and D via B, E and F via D, and H via G. The four remaining links EG, EF, FH and CH have absolute label differences 2, 0, 1 and 1, bounded by weights 2, 1, 2 and 4. Thus every inequality holds and every vertex has a tight path.

### Homework 4, Question 2 proof in both directions

**Correct labels pass.** The empty path gives distance zero at the source. Extending a shortest path to u by the edge u→v gives a candidate path to v, so the edge inequality holds. For unreachable u the right side is infinite and imposes no restriction. Every prefix of a shortest path is itself shortest, since replacing a more expensive prefix would yield a cheaper walk to the destination. Thus all edges of that path are tight, and the search reaches every finite label.

**Passing labels are correct.** Along any source path, repeated substitution gives d[v] ≤ d[source] + path weight = path weight. Thus a reachable vertex has a finite label no greater than its shortest distance. Conversely, a finite label passes only if the search found a tight path. Summing equalities on that path yields exactly d[v], so the shortest distance cannot be smaller. This also rules out any finite label at an unreachable vertex. Consequently any incorrect vector must fail.

**Cost.** Build tight adjacency lists while inspecting each arc once. Mark vertices when enqueuing them, so each list is scanned at most once even with zero-weight cycles. Initialization and the final label scan cost O(V), giving O(V+E) total time and auxiliary space.

## [Final](Handouts/CS_521_Final_2022.tex)

1. The three orders are Θ(n log n), Θ(n), Θ(n³). In (a) each of log₄n levels has Θ(n) work. In (b) total subproblem size contracts by 5/6 per level. In (c) the first Θ(n) terms already cost Θ(n²) each.
2. For rows a–f the strongest relations are little-o, little-o, incomparable, little-ω, equality and Θ. For (c) nearest integers to successive sine maxima and minima lie within half a radian, so the exponent repeatedly rises above 1/2 and falls below zero by fixed margins. For (f), (n/2) log(n/2) ≤ log(n!) ≤ n log n, ruling out little-o.
3. Direct edges from prerequisites to dependents. Repeatedly compile a zero-indegree file and remove its outgoing edges. If files remain when the queue empties, a cycle exists. For heavy hitters sort and retain every full run with twice its length ≥ n. This costs O(n log n) and includes both values in [1,1,2,2].
4. Each red node has a black parent and each black parent has at most two red children. Hence R ≤ 2B and B ≥ n/3.
5. Traverse the tree once per source. Carry the heaviest edge on the current path, starting with no edge, so negative weights work too. Update on each child edge and store the edge itself. Unique paths make each entry exact. V traversals of V−1 edges cost Θ(V²).

### Checking the original final exam diagrams

**Question 4.** Round each lower bound up. The full tree has eight black keys (3, 5, 7, 11, 12, 13, 15, 17), exceeding ⌈13/3⌉ = 5. The five-key red-rooted subtree has two black keys, exactly ⌈4/3⌉. Its root should read 10 to match the full tree and keep 11 to its right. The four-key black-rooted subtree has three black keys against a minimum of two.

**Question 5.** In the drawing, Kruskal accepts AB (1), BD (2), skips AD (3) and takes AE (4). The tree costs 7. The table gives the actual maximizing edges.

| From / to | A | B | D | E |
| --- | --- | --- | --- | --- |
| A | — | AB | BD | AE |
| B | AB | — | BD | AE |
| D | BD | BD | — | AE |
| E | AE | AE | AE | — |

In both archived searches iterate over `T.Adj[x]` and compare the new weight to `w(max[u,x])` when x differs from u. Scanning the full graph from A would immediately record AD, even though A–B–D has maximum BD. The final alternative that adds weights would yield 3 on this path, also incorrect. The two cost-8 alternatives in the prose have mislabeled paths. The actual edge sets are {AB, AD, AE} and {AB, BD, BE}. The drawing has no DE edge.

## Additional worked exercises

The [supplemental midterm](MIDTERM-PRACTICE.md) contains four new questions and complete solutions. It covers a common input-size mistake, deterministic selection with ties, valid versus invalid preorder and a zero-weight cycle. These are review materials created after the course.

The [companion implementations](practice.py) run as part of `python3 -B verify.py`. Added checks cover selection through size 1,024, 4,374 almost-sorted array cases, balanced trees of sizes 0–255, every simple undirected graph on five vertices and every loop-free directed graph on four vertices. On K₄, the runner enumerates all 16 spanning trees for each of 64 assignments of weights −2 and 1. It decreases each selected tree edge and checks the cost against every competitor. Removing edges individually provides an independent test of path membership and maximum weight, including ties and all-negative paths.

The partial quicksort uses the corrected HW2 partition on both ascending and descending arrays of length 2,048. Its last-element pivot can still take quadratic time. The graph checks include indegrees and outdegrees for every loop-free directed graph on four vertices, a separate example with parallel arcs and a self-loop, and a 2,048-vertex path with an isolated vertex before and after closing the path into a cycle. BST reconstruction and preorder traversal also run on both directions of a 4,096-key chain. The distance checker rejects missing and extra labels.

### Final answer key refinements

Question 1 asks for choice labels. They are **c, b, e**. For (a), taking n = 4ᵏ and T(1) = t gives nt + 4nk + 4(n−1)/3 by summing level costs. For (b), choosing a linear upper-bound constant at least 6 absorbs the work n since 5C/6 + 1 ≤ C. For (c), at most n terms have cost O(n²), while the first ⌊n/4⌋ cost at least (n/2)² each.

For Question 2 the complete rows, in the original column order, are below. The last row corrects the conflicting little-o and Θ entries in the archived table.

| Pair | O | o | Ω | ω | Θ |
| --- | --- | --- | --- | --- | --- |
| a | Yes | Yes | No | No | No |
| b | Yes | Yes | No | No | No |
| c | No | No | No | No | No |
| d | No | No | Yes | Yes | No |
| e | Yes | No | Yes | No | Yes |
| f | Yes | No | Yes | No | Yes |

**Question 3.** For compilation, maintain the indegree of each remaining file as its number of uncompiled prerequisites. Compiling a queued file is safe, and decrementing each dependent count restores the invariant. If every remaining file has a remaining prerequisite, following prerequisites must revisit a file in this finite set. That cycle prevents completion. Each file enters the queue at most once and each dependency is processed once, giving O(n + number of dependencies) time. For heavy hitters, sorting groups all copies of each key into a single run. Testing every run exactly once therefore gives both completeness and uniqueness, with a linear scan after mergesort.

**Question 4, using the suggested induction.** Count only key-bearing nodes. An empty subtree has zero black nodes. Assume the claimed bounds for smaller subtrees and let the child sizes be l and r, with l+r = m−1. For a red root both children are black or empty, giving at least l/3 + r/3 = (m−1)/3 black nodes. For a black root either child of size s contributes at least (s−1)/3, even when empty. Including the root gives at least 1 + (l−1)/3 + (r−1)/3 = m/3. This proves both bounds simultaneously, including singletons. The full tree has a black root when nonempty, hence at least ⌈n/3⌉ black nodes.

For Question 5 an empty path has no maximum edge. The implementation returns None on the diagonal. With equal maxima, either edge is valid, so the two directions can return different edges of equal weight.

## Replaying the archived listings

Run `python3 -B check_listings.py` with a C11 compiler (`cc`) and a JDK on PATH (tested with JDK 21). The [listing check](check_listings.py) strips TeX math and line-break markers, compiles each example separately in a temporary directory and compares output. The original TeX stays unchanged. The check expects the final's tie case to fail in the specific way described below.

| Listing | Syntax repairs and observed behavior | What still requires a different algorithm |
| --- | --- | --- |
| HW3 Q1 | Restored braces from indentation. The nine-key example prints sorted inorder. | A decreasing preorder forces repeated scans of sizes n through 1, totaling Θ(n²). The bounds algorithm above avoids rescanning. |
| HW3 Q4 | Restored braces and collection imports. A new driver distinguishes a forest from a triangle with an isolated vertex. | ArrayList membership takes linear time per lookup. Even isolated vertices cost Θ(V²) collectively. Use indexed marks as above. |
| HW4 Q2 | Commented out one line of explanatory prose. The example prints path 0→1→3 and distance 3. | This computes a path for weights 1 and 2. Other weights except 2 are treated as 1. It cannot verify arbitrary proposed labels. Use the tight-edge test above. |
| Final Q3(b) | Added the Arrays import. The sample prints 1. For [1,1,2,2] the inclusive loop reads index 4 and throws ArrayIndexOutOfBoundsException. | Fixing the loop bound alone still misses equality and the single return value cannot represent two answers. Count all complete runs as above. |

Final Q3(a) asks how to order compilation. The [Python schedule function](practice.py) answers it using topological sorting. The archived C example instead computes an outer product. The original matrix library was absent, so [mat.h](mat.h) supplies new `outer_product` and `free_matrix` helpers solely for replay. The check extracts the driver unchanged apart from TeX markup and compares all rows of 2×3, 1×2 and 3×1 products, including negative, zero and fractional values. Use only complete inputs with matching lengths because the archived driver assumes the indicated elements exist.

### Corrected Java solution for Final Q3(b)

Run `java HeavyHitters.java 2 1 2 1` with JDK 11 or later to see `[1, 2]`. [HeavyHitters.java](HeavyHitters.java) sorts a copy, scans each run through its exclusive end and compares twice its length to n using long arithmetic. This handles odd lengths without rounding down. Three distinct qualifying runs would require at least 3n/2 elements for n > 0, so two output slots suffice. An empty input produces an empty result. Sorting dominates the O(n log n) time, and the copy takes O(n) space.

The listing check also compiles this separate solution and runs nine cases covering empty and singleton inputs, two qualifying values, exactly half at either end, odd lengths below and above half, and all keys equal.
