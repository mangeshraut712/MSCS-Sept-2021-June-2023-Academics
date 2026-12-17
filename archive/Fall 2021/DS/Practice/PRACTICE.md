# Independent practice based on CS 521 Recitation 1

These exercises and worked answers were created during the archive review. The names below organize a study sequence. They make no claim about Drexel’s original schedule, exam questions, grading or submissions. The [Week 2 review](../COURSEWORK.md) explains the archived slides.

## Week 0 warm-up · Model a call

**Task.** Servers 1, 2 and 3 hold {a}, {b} and {c}. Can calls (1,2) and (2,3) run in one round if each server may join only one call per round? Trace two sequential calls. What is missing?

**Solution.** Both calls use server 2, so two rounds are necessary. After the first round the sets are {a,b}, {a,b}, {c}. After the second they are {a,b}, {a,b,c}, {a,b,c}. One more exchange between server 1 and either other server completes the task. This also disproves extending the slide bound 2n − 4 to n = 3. After just two calls, a server that joined the first call and missed the second still lacks the third item.

## Practice assignment · Audit the recursion

**Task.** Use slides 9–11 to trace five servers. Allow disjoint calls to share a round. Identify exactly what breaks if the final call is removed.

**Worked trace.** A string such as 345 means the set of items originally held by servers 3, 4 and 5.

| Round | Calls | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | none | 1 | 2 | 3 | 4 | 5 |
| 1 | (4,5) | 1 | 2 | 3 | 45 | 45 |
| 2 | (1,2), (3,4) | 12 | 12 | 345 | 345 | 45 |
| 3 | (1,3), (2,4) | 12345 | 12345 | 12345 | 12345 | 45 |
| 4 | (4,5) | 12345 | 12345 | 12345 | 12345 | 12345 |

The four-server subproblem succeeds in round 3. Its input at server 4 includes item 5. Removing round 4 strands server 5 without items 1, 2 and 3. Six calls took four rounds because the base case supplied two pairs of simultaneous calls.

## Practice midterm · Prove and challenge a claim

**Question 1.** Does the protocol still work if some starting sets overlap or are empty? Derive the number of rounds for the schedule just traced.

**Solution.** Let U be the union of all initial sets. A call preserves U. At four servers, disjoint pair unions followed by two cross-pair unions give every server U. For n > 4, the opening exchange copies the last server’s entire set to its neighbor. The smaller group now has union U. Induction gives U to every member of that group, and the closing exchange gives U to the last server. Neither distinctness nor nonemptiness entered the argument. This schedule has R(4) = 2 and R(n) = R(n − 1) + 2, so R(n) = 2n − 6.

**Question 2.** A student claims every protocol needs 2n − 6 rounds. Find a counterexample and prove its round count optimal for distinct starting items.

**Solution.** At n = 8, use the three rows below. Numbers identify servers.

1. (1,2), (3,4), (5,6), (7,8)
2. (1,3), (2,4), (5,7), (6,8)
3. (1,5), (2,6), (3,7), (4,8)

Each server knows two, four, then eight items. A call can at most double the largest knowledge set in a round, so after r rounds a server knows at most 2ʳ items. Three rounds are necessary and sufficient. The recursive schedule takes ten.

## Practice final · Solve exactly

**Task.** For slides 18–25 set T(1) = 1 and n = 2ᵏ. Find exact values rather than growth classes. Check n = 8 by substitution.

| Recurrence | Exact solution | T(8) |
| --- | --- | ---: |
| 2T(n/2) + 8n | n(1 + 8k) | 200 |
| 3T(n/2) + nk | 7·3ᵏ − (2k + 6)n | 93 |
| 3T(n/2) + 2n² | 8n² − 7·3ᵏ | 323 |
| 4T(n/2) + 16n² + 5n | n²(1 + 16k) + 5n(n − 1) | 3416 |

**Derivation.** Divide the first recurrence by n. The normalized cost starts at 1 and increases by 8 per step. For the second, let Bₖ = T(2ᵏ) + (2k + 6)2ᵏ. Substitution gives Bₖ = 3Bₖ₋₁ and B₀ = 7. For the third, subtract 8n² to obtain a residual that triples from −7. For the fourth, divide by n². The increments are 16 + 5/2ᵏ, whose sum over levels 1 through k is 16k + 5(1 − 2⁻ᵏ).

**Substitution check.** In table order, T(2) is 18, 5, 11 and 78. Substituting these values at n = 4 gives 68, 23, 65 and 588. At n = 8 the four results are

1. 2·68 + 8·8 = 200
2. 3·23 + 8·3 = 93
3. 3·65 + 2·64 = 323
4. 4·588 + 16·64 + 5·8 = 3416

**Extension.** Why does the same substitution fail for slide 26? Halving reduces k by one. Subtracting one from n does not. Instead, T(n) + 1 doubles at each step, giving T(8) = 255.

## Practice project · Minimize calls or rounds?

**Specification.** Build a simulator that rejects invalid or overlapping pairs, retain round snapshots and compare the recursive schedule with a parallel protocol for powers of two. Separately search every reachable state in increasing call count until a solution is found for each size 1–5.

**Implementation.** [practice_project.py](practice_project.py) indexes servers from zero internally for pairing. In round r starting at zero, flip bit r and emit each pair once. After r rounds the low r bits have varied freely while higher bits stayed fixed, so each server holds exactly the items of its aligned group of 2ʳ servers. Each round makes n/2 calls. The search encodes each knowledge set as a bit mask and visits states breadth-first. Each edge costs one call, so the first goal has minimum call count.

| Servers | Recursive calls | Recursive rounds | Doubling calls | Doubling rounds |
| ---: | ---: | ---: | ---: | ---: |
| 4 | 4 | 2 | 4 | 2 |
| 8 | 12 | 10 | 12 | 3 |
| 16 | 28 | 26 | 32 | 4 |
| 32 | 60 | 58 | 80 | 5 |
| 64 | 124 | 122 | 192 | 6 |

At 16 servers, four extra calls save 22 rounds. The search found minimum call counts of 0, 1, 3, 4 and 6 for sizes 1 through 5. It establishes no minimum for larger instances. The round lower bound assumes simultaneous disjoint calls and distinct starting items.

Run from this directory using Python 3.

```sh
python3 -B practice_project.py
python3 -B check_recitation.py -v
python3 -B test_practice.py -v
```

The recursive scheduler streams calls in constant auxiliary space. Server counts must be integers, and booleans are rejected. The [new tests](test_practice.py) check the warm-up, invalid counts and schedules, the full five-server trace including the missing final call, overlapping and empty data, exact minima, the doubling invariant through 256 servers and all four closed forms through k = 30. The original [recitation checks](check_recitation.py) remain separate.
