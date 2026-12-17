# Assignment 1 · Watson and game AI

Independent study notes for section 1.A, the only section available for review.

## Where could Watson-style question answering help?

A university library could search an approved collection of papers for passages that answer a student's question. For example, a request for papers comparing two classifiers should return the dataset, metric and passage supporting each comparison. A useful test would set aside questions with and without supporting documents, then measure citation accuracy and whether the system declines unsupported answers. Computing capacity alone gives no guarantee of reliable answers.

## Why is Jeopardy difficult compared with chess?

A chess position specifies the pieces and side to move. The rules constrain the legal moves and tell the program when it has won. The difficulty lies in evaluating the resulting positions without exploring every continuation. A Jeopardy clue also requires interpreting language, identifying the expected answer type, retrieving evidence, ranking candidates and deciding whether confidence justifies buzzing in. A clue involving a “bank” could refer to finance or geography. No move generator supplies a complete list of plausible answers. This comparison concerns the structure of each task and does not establish a universal difficulty ranking.

## How should the game chart be interpreted?

I would move **Go**. [XKCD’s Game AIs chart](https://xkcd.com/1002/) places Go among games where top humans still won. By Fall 2021 that category was out of date. [AlphaGo beat Lee Sedol 4–1](https://deepmind.google/research/breakthroughs/alphago/) in 2016. The match shows that a program could defeat an elite player. It does not show that Go is solved, which would require establishing the result under perfect play.

[IBM’s Watson history](https://www.ibm.com/history/watson-jeopardy) gives more context on language and evidence.
