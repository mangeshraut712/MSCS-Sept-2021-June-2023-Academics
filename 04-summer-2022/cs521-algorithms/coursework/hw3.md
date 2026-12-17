# Homework 3 · Selected answers

[Coursework](README.md) · [Worked review](review.md#homework-3)

The blocks retain the 2022 wording, TeX and mistakes. Each note after the blocks is a later correction. Line numbers refer to `CS_521_hw3_2022.tex`.

## Preorder and reconstruction

Line 20

```tex
\item[Ans: ]  The concept of binary search tree and preorder tree traversal is very clear. As pre word discribe it as Root then Left and then Right. As per the pseudo code of preorder traversal we will traverse the tree using $O(n^2)$ time complexity.Because we are going like these root left right recursion. but we can do it in O(n) time if we check the number or key with the root compare it and place it using the binary search tree methods. I was working on leetcode there is problem of BST preorder traversal it is similar to that only I will show it here.\\
```

Lines 119–124

```tex
Initialization: Before the first iteration, our preorder array has the root left and right so lets say x is the root of the entire tree which is 10 in above tree. therefore if we traversal the tree our root is there and subtree rooted at node x.\\
Maintenance: Assume at the beginning of the procedure, it's true that if key k exists in the tree that it is in the subtree rooted at node x. There are three cases that can occur during the procedure:\\
case 1 : In first case if we got the root we traverse the tree from root x to left and then right till we get the leaves like first 10 then 5 then 1 after there is no childs back to root and right we have to complete the remaining.\\
case 2 : In these we check root and the next value if smaller then left side as these is property of BST we have to complete the tree.
case 3 : In this case we check root with next value which is greater than root then we have to travere the tree to right side node you can see the 40 node is root so value 50 is on right side.\\
Termination: By the loop invariant, we know that when the procedure terminates, as we traverse all the nodes which are elements from the array one by one at the last element we traverse the process ends here and the tree is traverse using BST.\\
```

**Correction.** Walking an existing tree visits each node once. Reconstructing one by scanning for each split can take quadratic time on decreasing keys. The corrected algorithm below keeps one cursor.

## Inorder and balance

Line 141

```tex
\item[Ans: ]    Is is similar to the above question but here we are going to traversal inorder where root is in between the left child and right child. so the sequesnce should be like this Left, Root, Right.\\
```

Line 163

```tex
In inorder to find the root is difficult because we dont where where is root because first is left then root and the right. So using help of preorder we can know the root and we will start constructing Inorder BST.\\
```

Lines 232–241

```tex
The time complexity of the above algorithm is O(n).\\
where I already show the time complexity proof using master theorem in Question 1.\\
In Master theorem I prove using the equation how it gives the O(n) time complexity. \\
T(n) = 2T(n/2)+ c\\
T(n/2) = 2T(n/4) + c => T(n) = 4T(n/4) + 2c + c\\
similarly T(n) = 8T(n/8) + 4c+ 2c + c\\
last step ... T(n) = nT(1) + c(sum of powers of 2 from 0 to h(height of tree))\\
so Complexity is $O(2^(h+1) -1)$\\
but h = log(n)\\
so, O(2n - 1) = O(n)\\
```

**Correction.** A sorted sequence leaves several possible roots. Choosing the middle key gives a balanced tree without needing preorder.
