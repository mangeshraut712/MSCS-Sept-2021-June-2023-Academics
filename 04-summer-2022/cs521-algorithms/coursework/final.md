# Final · Selected answers

[Coursework](README.md) · [Worked review](review.md#final)

The blocks retain the 2022 wording, TeX and mistakes. Each note after the blocks is a later correction. Line numbers refer to `CS_521_Final_2022.tex`.

## Recursion trees and substitution

Lines 74–83

```tex
\item[Ans: ] As T(n) looks similar to the T(n) = aT ($\frac{n}{b}$) + f(n)\\
so using the masters theorem we can solve this problem\\
where a=4,\\
b=4,\\
$n^\log_{b} a$ = $n^\log_{4} 4 = n$\\
f(n) = 4n + 4\\
f(n) = O($n^\logb a)$\\
using master theorem case 1 applied here \\
T(n) = $\Theta(n^\log_{b} a)$\\
which is T(n) = $\theta(n)$\\
```

Lines 86–100

```tex
\item[Ans: ] this equation can be solved using recursive tree method\\
I did not know how to draw the tree here in perfect way thats why I am using the sequence letter first row only n then one time n/3 and 2 times n/4 and continue till end.\\

n $->$ n\\
n/3 - (n/3) n/4 - (n/4) n/4 - (n/4) $->$ 5n/6\\
n/$3^2$ n/12 n/12 n/12 n/$4^2$ n/$4^2$ n/$4^2$ n/12 n/$4^2$ n/$4^2$ $->$ 25n/36\\
up to ... n/$3^k$ till n/$4^k$\\

left weight will be $\log_{3} n$ and right weight will be $\log_{4} n$\\
thus the time complexity from the above process of recursive tree \\
T(n) = n + 5n/6 + $5^2n/6^2$ + ... $\log_{3} n $ times.\\
T(n) = n[$(5/6)^0+(5/6)^1+...\log_{3}n times$]\\
T(n) = O(n) \\
left and right weights are varies in constant \\
T(n) = $\theta(n)$\\
```

Lines 103–116

```tex
\item[Ans: ] to solve this equation im going to use the substitution method\\
T(n) = T(n-4) + $(n-2)^2$ + (n-2) + $n^2$ + n\\
T(n) = T(n-6) + $(n-4)^2$ + (n-4) + $(n-2)^2$ + (n-2) + $n^2$ + n\\
T(n) = T(n-8) + $(n-6)^2$ + (n-6) + $(n-4)^2$ + (n-4) + $(n-2)^2$ + (n-2) + $n^2$ + n\\
up to ...\\
T(n) = T(n-n) + ($n-(n-2))^2$ + (n-(n-2)) + ... + $(n-2)^2$ + (n-2) + $n^2$ + n\\
T(n) = T(0) + ($2^2 + 4^2 + ... + (n-2)^2 + n^2$) + (2+4+...+(n-2) + n)\\
T(n) = T(0) + $2^2$ ($1^2 + 2^2 + ... + (n/2)^2$)+ 2[1+2+...+(n/2)]\\
T(n) = 0+4[n/2[n/2 +1][2n/2+1]/6]+2[n/2[n/2+1]/2]\\

T(n) = n(n+2)(n+1) / 6 + n(n+2) / 4\\
n(n+2)(n+1) / 6 = O($n^3)$ and n(n+2) / 4 = O($n^2)$\\
T(n) = O($n^3$) therefore \\
T(n) = $\theta n^3$\\
```

**Correction.** In part (a) the toll matches the critical power, giving case 2. In (b) the second level has nine terms, with four copies of n/16. In (c) stop at the base case, which can contribute a nonzero constant.

## Comparing growth

Line 127

```tex
here we can see this that the n grows faster than the log n as log is small value thats why this relation is Yes for Big O and small o relation.\\
```

Line 130

```tex
in this equation A is polynomial and B is exponential from that we can specify this exponential grows faster than polynomial. so it is Yes for Big O and small o.\\
```

Lines 133–134

```tex
sin n value oscillate between [1,1] and it cannot be upper and lower bound.\\
$n^{sin(n)}$ using $\sqrt{n}$ = $n^\frac{1}{2}$\\
```

Lines 149–153

```tex
since both side there is log we compare the inner function lets see first \\
n factorial will be 1,2,3,4,5..... up to n and \\
$n^n$  = $\frac{n.n.n.n.....n}{n times}$ \\

so $n^n$ grows faster than n factorial.\\
```

**Correction.** Sine ranges from −1 to 1. For row f, taking logarithms changes the comparison. The corrected table follows in the review.

## Counting black nodes

Lines 425–427

```tex
the above red-black tree is 13 key bearing nodes (not including null leaves) it consist of n/3 black nodes 13/3\\
=4.\\
means the graph should have atleast 4 black nodes which the condition is satisfies because the tree has 8 black nodes.
```

Line 444

```tex
the above tree is started with red root node and size is 5 according to the question it has (5-1)/3 = 1 black nodes.
```

Line 461

```tex
the above tree is stated with black root and size is 4 according to the question it has atleast 4/3 = black node hence the condition is satisfies as it has 3 black nodes. therefore all the statement and proof considered as correct.\\
```

**Correction.** Round fractional lower bounds upward. The three minima are 5, 2 and 2.

## Maximum edges on paths

Lines 493–495

```tex
EABD = 4,1,2 minimum spanning tree\\
DAEB = 3,4,1 second best minimum spanning tree\\
ABDE = 1,2,5 second best minimum spanning tree\\
```

**Correction.** The second and third strings mislabel edges. The review reconstructs the edge sets and the table.
