# Local archive comparison

[Study guides](../COURSES.md) · [Downloads and setup](DOWNLOADS.md) · [Original folder tree](README.md)

The audit counts local file paths, including repeated copies. It skips the separate Projects folder and Git internals. “Before” counts paths whose contents already appeared anywhere in commit `929d6dd`. The other columns account for the local tree after the update.

| Folder | Local | Before | Exact in Git | Exact in ZIP | Edited | Unpacked | Build or editor files skipped |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Fall 2021/AI](Fall%202021/AI/) | 141,110 | 17 | 32 | 141,064 | 0 | 0 | 14 |
| [Fall 2021/CO-OP](Fall%202021/CO-OP/) | 6 | 0 | 2 | 0 | 4 | 0 | 0 |
| [Fall 2021/DS](Fall%202021/DS/) | 7 | 2 | 7 | 0 | 0 | 0 | 0 |
| [Fall 2021/SD](Fall%202021/SD/) | 533 | 76 | 168 | 0 | 13 | 0 | 352 |
| [Winter 2022/CS 502](Winter%202022/CS%20502/) | 38 | 11 | 32 | 0 | 6 | 0 | 0 |
| [Winter 2022/CS 504](Winter%202022/CS%20504/) | 171 | 161 | 167 | 0 | 4 | 0 | 0 |
| [Winter 2022/DSCI 501](Winter%202022/DSCI%20501/) | 16 | 1 | 7 | 0 | 9 | 0 | 0 |
| [Winter 2022/INFO 608](Winter%202022/INFO%20608/) | 19 | 0 | 12 | 2 | 5 | 0 | 0 |
| [Spring 2022/CS 501](Spring%202022/CS%20501/) | 156 | 34 | 125 | 0 | 11 | 0 | 20 |
| [Spring 2022/CS 503](Spring%202022/CS%20503/) | 31 | 11 | 27 | 0 | 4 | 0 | 0 |
| [Spring 2022/INFO 648](Spring%202022/INFO%20648/) | 37 | 4 | 27 | 0 | 10 | 0 | 0 |
| [Summer 2022/CS521](Summer%202022/CS521/) | 19 | 1 | 19 | 0 | 0 | 0 | 0 |
| [Summer 2022/DSCI521](Summer%202022/DSCI521/) | 1,767 | 2 | 92 | 1,641 | 32 | 2 | 0 |
| [Winter 2023/CS500](Winter%202023/CS500/) | 22 | 5 | 21 | 0 | 1 | 0 | 0 |
| [Winter 2023/CS530](Winter%202023/CS530/) | 86 | 0 | 73 | 0 | 13 | 0 | 0 |
| [Winter 2023/CS543](Winter%202023/CS543/) | 36 | 6 | 29 | 3 | 4 | 0 | 0 |
| [Spring 2023/CS583](Spring%202023/CS583/) | 1,485 | 26 | 146 | 1,333 | 2 | 0 | 4 |
| [Fall 2021](Fall%202021/) | 3 | 0 | 3 | 0 | 0 | 0 | 0 |
| Root and tools | 8 | 0 | 6 | 0 | 1 | 0 | 1 |
| [Spring 2022](Spring%202022/) | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| [Spring 2023](Spring%202023/) | 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Summer 2022](Summer%202022/) | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| [Winter 2022](Winter%202022/) | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| [Winter 2023](Winter%202023/) | 2 | 0 | 1 | 0 | 0 | 0 | 1 |
| Total | 145,556 | 357 | 999 | 144,043 | 120 | 2 | 392 |

An exact match is a SHA-256 comparison with the working archive, including later fixes. Edited files include cleared notebook output, identifiers replaced with sample values, updated links, database changes, the résumé export and a blank peer worksheet. Two project ZIPs are expanded with notebook outputs cleared. Compiler output, editor settings, system metadata and Office lock files are excluded. Raw counts do not establish whether the archive contains every assignment originally issued.
