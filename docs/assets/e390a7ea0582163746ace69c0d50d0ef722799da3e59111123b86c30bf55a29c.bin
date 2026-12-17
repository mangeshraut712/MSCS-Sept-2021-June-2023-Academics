# Computer vision · Independent practice

No separate midterm or final exam was found. These new exercises use the five homework topics and final project. Run [check_practice.py](../check_practice.py) with Python, Pillow, NumPy and SciPy for the answer checks and the HW1 and HW2 image regressions.

## Midterm

**1. How many bins does an eight-bit intensity histogram need? Which bins pass a strict 75% threshold?** Eight bits give 256 levels numbered 0–255. The threshold is 191.25. Rounded intensity 191 fails and 192 passes. Multiply RGB by 0.2989, 0.5870 and 0.1140 respectively, add and round once. On the [course image](../HW1/input_1.jpg), Pillow decoding and integer arithmetic put 315,257 of 1,440,000 pixels in bins 192–255. JPEG decoding and floating-point ties can shift pixels between adjacent bins.

**2. What happens to weak pixels after hysteresis?** Let the only strong pixel be (0,0), with weak candidates (1,1), (2,2) and (0,3). With eight-neighbor propagation the first weak pixel touches the strong one diagonally and the second touches the first. Both survive, even though the second is two steps away. The third has no such path and disappears. Four-neighbor propagation would discard all three.

**3. Size a Hough accumulator for a 200 by 100 image.** With 180 angles and unit signed-distance bins, round the diagonal bound up to 224. Including both endpoints and zero requires 449 bins per angle. At four bytes per counter, 80,820 counters use 323,280 bytes. Halving the angular step doubles that memory.

## Final

**1. Find the cheapest vertical seam.** The left block is the input. The right block adds the least cumulative predecessor from the previous row, constrained to a horizontal displacement of at most one.

```text
5 1 6      5  1  6
1 9 2      2 10  3
9 2 7     11  4 10
6 8 1     10 12  5
```

Backtracking gives one-based columns 2, 1, 2, 3. The cost is 5. Exhaustive enumeration confirms uniqueness. Selecting each row's minimum independently can violate the adjacency rule on other inputs.

**2. Partition intensities 1, 2, 0, 0, 1, 3 into two clusters.** In one dimension the nearest-center boundary separates contiguous sorted values. Testing the three gaps between distinct values gives the best split between 1 and 2. Centers 0.5 and 2.5 have squared losses 1 and 0.5. This Euclidean objective differs from minimizing the sum of cut edge weights in a similarity graph.

**3. Why do four points suffice to rectify a page?** A 3 by 3 projective matrix has eight independent parameters after removing global scale. Each correspondence provides two constraints. Four correctly ordered corners in general position determine the map. A 2550 by 3300 RGB page uses 25,245,000 uncompressed bytes at eight bits per channel. Mapping target positions back to the source avoids forward-mapping gaps. [Real-page checks](FINAL.md) cover both images.
