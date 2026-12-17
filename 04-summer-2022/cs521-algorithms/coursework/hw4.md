# Homework 4 · Selected answers

[Coursework](README.md) · [Worked review](review.md#homework-4)

The blocks retain the 2022 wording, TeX and mistakes. Each note after the blocks is a later correction. Line numbers refer to `CS_521_hw4_2022.tex`.

## Changing a tree edge

Lines 125–126

```tex
Next cost is 4 which makes cycle so we discard the C-D edge. Ignore 5 and 6 also for the same reason.\\
Next cost is 7, 8 so the 7 is least smaller so we did not chose 8.\\
```

Lines 151–164

```tex
I will prove it by contradiction Let's suppose that after decreasing the weight of of edge e from w(e) to w'(e) T is no more a minimal spanning tree, and T' is a minimal spanning tree.\\

First we consider the case where e belongs to T'.\\
$w(T')<w(T)$ by assumption w'(e) + w(T'-e) $<$ w'(e)+w(T-e)\\
w(T'-e) $<$ w(T-e) and that is true both in G and G, since {T'-e} and {T-e} are same in both graphs.\\
Then subsequently in G we have w(T'-e) $<$ w(T-e)\\
w(e) + w(T'-e) $<$ w(e) + w(T-e)\\
w(T') $<$ w(T) which means that G T is not a minimal spanning tree which is not correct.\\

Now we consider the case where e is not belongs to T'\\
Then in G' w(T') $<$ w(T) and by the same sequence w(T'-e) $<$ w(T-e) in both G and G' in G \\
we have consequently w(T'-e) + w(e) $<$ w(T-e) + w(e) and \\
if T'' === {T' + e} then w(T'') $<$ w(T) \\
which again contradicts the truth that T is MST in G.\\
```

Lines 219–223

```tex
Now take any vertex (x,y)[take (c,f) belongs to T and search for that vertex if (u,v) = (x,y) then reduce weight by k [ assume k = 1].\\
Now reduce weight of C,F by 1 will make it 4 . which also a MST.\\

If the edge weights are same, and you reduce weight of an edge which was already there in the MST, then since the total weight of the old MST has even reduced than it's previous value, therefore the MST will remain the same. But in case you reduce the edge weight of such an edge which was not there in the old MST, then the algorithm will be triggered to find the new MST, \\
following which the new MST will include the modified edge. if we remove any edge from the MST or decrease the weight of one edge of the tree.it is still a minimum spanning tree.
```

**Correction.** Adding e to a spanning tree that lacks e creates a cycle. Compare the original and reduced costs directly instead. The worked review also checks both drawings.

## Distance labels

Lines 307–310

```tex
(a) Suppose it's known that di = $\delta(v0, vi).$ Then we simply can increase $\delta$ by one and find the distance. This gives a total running time of $O(|V |+1|E|)$, which is correct.\\
(b) Suppose it's not known whether di = $\delta$(v0, vi). Then there might be two possibilities.\\
(1) If vi is the next node in the minimum path from v0, then di must be less than $\delta$(v0, vi), and so di = $\delta$(v0, vi).\\
Alternatively (2) if vj is the next node in the actual minimum path from v0, then di must be greater than $\delta$(v0, vi), and so di $!= \delta$(v0, vi). Since we know that the first possibility is impossible (for if it had happened then it would have been confirmed by going to step 2 above), we can go to step 2 without further ado. This gives a total running time of $O(|V |+1|E|)$, which is correct.\\
```

**Correction.** A label cannot be both strictly below and equal to the same distance. The tight-path proof below handles cycles too.
