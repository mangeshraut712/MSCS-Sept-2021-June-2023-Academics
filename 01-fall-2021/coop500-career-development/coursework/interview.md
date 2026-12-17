# Interview practice · When do two results count as duplicates?

**Interviewer** — A reader reports duplicate suggestions. What would you test first?

**Candidate** — I’d ask whether the reader is looking at titles or individual copies. For this exercise, each suggestion is a distinct string. Move the first word to the end repeatedly until every position has had a turn. Keep one copy of each complete string and sort the results.

| Input titles in order | Expected suggestions |
| --- | --- |
| red blue, red blue | blue red, red blue |
| red blue, red blue, red green | blue red, green red, red blue, red green |
| red red | red red |
| red blue red | blue red red, red blue red, red red blue |

The first case catches a missing duplicate check. The second catches a check that compares only the first word. The last two show why counting repeated words cannot tell us how many different suggestions to expect.

**Interviewer** — What if two books really do have the same title?

**Candidate** — I’d ask for a record identifier with each title. A suggestion could lead to a list of matching records. I’d enter two different identifiers with the same title and verify that both are reachable. I’d then enter one of those identifiers again and check that it appears only once. The table covers text only, so this extension needs a separate test.

**Partner exercise** — Try *red blue red blue*. Predict the number of distinct strings before writing out the four rotations. Explain why two rotations coincide.
