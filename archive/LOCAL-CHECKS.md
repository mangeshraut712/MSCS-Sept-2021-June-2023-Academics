# Local coursework checks · 17 December 2026

**All 45 extended checks passed across the 16 courses reviewed after CS543.** Run `./run-coursework --extended --exclude-course CS543` from Academics to repeat this selection. The table links to each quarter’s course results. The [assessment inventory](#assessment-coverage) distinguishes archived materials, missing originals and practice work.

| Quarter | Courses | Checks | Additional verification |
| --- | ---: | ---: | --- |
| [Fall 2021](#fall-2021) | 4 | 10 | Checked the résumé at three widths, both Othello interfaces, the review corpus and both Swing builds. |
| [Winter 2022](#winter-2022) | 4 | 7 | Ran all 59 completed notebook cells, compared two large sorts with Java and decoded both study videos. |
| [Spring 2022](#spring-2022) | 3 | 8 | Verified the exam and project workflows, shell handshakes and all 126 parts of the rebuilt rehearsal deck. |
| [Summer 2022](#summer-2022) | 2 | 8 | Ran 243 cells plus the separate 16-cell holdout. All 39 regenerated plots matched their saved PNGs byte for byte. |
| [Winter 2023](#winter-2023) | 2 | 4 | Tested CS500 and CS530 in isolated databases and checked the apps in Chrome. |
| [Spring 2023](#spring-2023) | 1 | 8 | Desktop MATLAB and Octave ran the five homework sets and final, including both full video exports. The two runtimes agreed on all 16,830,000 RGB pixels. The [guided Hough comparison](Spring%202023/CS583/Guides/FINAL.md#rectification-from-four-hough-lines) ran separately. |

CS543 passed its own separate [Inferno verification](Winter%202023/CS543/integration/README.md). The complete runner still offers 48 checks across all 17 courses, including the 35 standard checks. Full MATLAB and Octave exports, the eleven Summer kernel sessions, plot regeneration and report builds are additional runs outside the 45 checks.

The reorganization moved 95 files, including four shared tools. The course guides link to the new folders. The cleanup checks covered local links, Python syntax, notebook structure and archive integrity. The four Winter homework notebooks ran in fresh kernels. The five rebuilt Summer CS521 PDFs matched the previous versions in extracted text.

From Academics, run `./run-coursework --list` to see the course names. Use `./run-coursework --course "CS 501"` for one course, `./run-coursework --quarter "Winter 2023"` for a quarter or `./run-coursework` for all six. The [setup guide](README.md#repeating-the-quarter-checks) covers Python and optional tools. The separate Projects directory is outside this review. All 145,453 regular files initially counted across the six quarters could be read in full. That check excludes Git internals, symlinks and Finder metadata. Reading a file verifies accessibility only.

The runner checks code, documents and data. It also runs existing practice tests in courses that have them. New solutions are identified separately from submissions. A passed test does not establish that an absent assignment was completed, that a file was submitted or that a grader accepted it.

## Original material located and checked

| Quarter | Evidence and corrections |
| --- | --- |
| Fall 2021 | [AI scan](Fall%202021/AI/Assignment%201/A1-review.md) with three legible questions and [five SD class diagrams](Fall%202021/SD/COURSEWORK.md#archived-class-diagrams). The [missing-materials list](Fall%202021/ORIGINALS.md) separates these from unlocated specifications. |
| Winter 2022 | [CS 502 worksheet corrections](Winter%202022/CS%20502/COURSEWORK.md), [14 CS 504 diagrams](Winter%202022/CS%20504/COURSEWORK.md) and [INFO 608 prompts](Winter%202022/INFO%20608/COURSEWORK.md). DSCI 501 practice output now labels each practice check explicitly. |
| Spring 2022 | [Two Week 3 programs and their trace](Spring%202022/CS%20501/COURSEWORK.md#week-3-reading-trace) recovered from a worksheet. The working copy assumes a word without vowels should be reversed. [CS 503](Spring%202022/CS%20503/COURSEWORK.md) documents the evidence for Week 6 and tests background commands with a FIFO. |
| Summer 2022 | [HW4 and final corrections](Summer%202022/CS521/COURSEWORK.md) explain the duplicate F vertex and edge direction assumption. The [project review](Summer%202022/DSCI521/Guides/PROJECT-REVIEW.md#phase-1-evidence) distinguishes the 2022 team brief from prior-year samples. |
| Winter 2023 | [A3 schedule answers](Winter%202023/CS500/Assignments/a3.txt) cross-checked against the source tables. [OS assignment feedback](Winter%202023/CS543/COURSEWORK.md#reading-the-assignment-feedback) and exam answers reviewed together. |
| Spring 2023 | [Archived figures](Spring%202023/CS583/COURSEWORK.md#figures-from-the-original-work) and [line intersections](Spring%202023/CS583/Guides/FINAL.md) checked. HW2 flags possible exam topics. No separate exam was found. The original Hough lines miss the first page’s top edge, so MATLAB uses manual corners. |

Targeted searches of local academic files, Office packages, archive member names, connected Drive metadata and course-specific mail did not surface another verified exam set. Search coverage is limited to accessible records. A file listed in Finder metadata, another term’s handout or a practice exercise cannot establish the original assignment.

## Follow-up review

| Quarter | Repairs and added checks |
| --- | --- |
| Fall 2021 | Reproduced and fixed an observer crash, checked the AI splits for duplicate reviews, tightened the recitation simulator and expanded the offline profile draft. |
| Winter 2022 | Corrected search and timing analysis, a menu crash, notebook examples, diagram references and gradient shape. Replayed all four homework notebooks. |
| Spring 2022 | Added unit labels and midterm and final assertions. Fixed shell error redirection in weeks 7 and 8. Added a dataset review and revised a discussion opening. |
| Summer 2022 | Completed two NYT discussions, expanded algorithm proofs, tested embedded Java examples and added a [working final solution](Summer%202022/CS521/HeavyHitters.java) for ties and exact-half counts. |
| Winter 2023 | Verified the named A3 diagram, expanded the rental interface evaluation and checked scheduling, lock ordering and mirror recovery in the OS answers. |
| Spring 2023 | Added the [illustrated HW4–5 supplement](Spring%202023/CS583/supplements/worked.pdf), checked all eight classifier panels and saved [automatic page outputs](Spring%202023/CS583/Automatic-results/). |

## Assessment coverage

The linked course guides below identify individual files and tests. “Absent” means the original was not located in the reviewed folders. It does not establish whether the instructor assigned it.

| Quarter and course | Assignments and course projects | Midterm and final evidence |
| --- | --- | --- |
| Fall 2021 · AI | Three visible A1 questions, both cube parts, Othello and sentiment. The rest of A1 and grading rubrics are absent. | Both exams and a distinct final project are absent. |
| Fall 2021 · CO-OP | A1–3 drafts, résumé and syllabus. Survey, participation, résumé feedback and publication are unverified. | No exams listed. |
| Fall 2021 · DS | Week 2 recitation only. Assignment handouts and personal submissions are absent. | Both originals are absent. |
| Fall 2021 · SD | A1–8, server and Swing coursework. Missing specifications limit grading comparisons. | Client/server final tested. Separate exam papers are absent. |
| Winter 2022 · CS 502 | HW3–10 with partial prompt coverage. HW1–2 are absent. | Both originals are absent. |
| Winter 2022 · CS 504 | A1–8, UML 1–3 and 14 linked diagrams. | Midterm and revision tested. Vending final tested without a full rubric. |
| Winter 2022 · DSCI 501 | Four programming assignments. The syllabus is labeled Winter 2021. Three written originals are absent. | Both original exams are absent. |
| Winter 2022 · INFO 608 | Usability study and individual work. The local syllabus is from Fall. | It lists no exams. The summary and reflection are reconstructions. |
| Spring 2022 · CS 501 | Weeks 0–9 contain a mix of originals and reconstructed work. Both projects ran. | Board game midterm and contact final tested. |
| Spring 2022 · CS 503 | Weeks 2–9. Missing Week 6 Part 1 listings limit verification. | Midterm is practice only. Two original final problems reviewed. |
| Spring 2022 · INFO 648 | Six grading categories and team project reviewed. Some discussion material and individual reflections are absent. | No separate exams listed. |
| Summer 2022 · CS521 | Four homework sets. HW1–2 answers are review notes. | No midterm original. Reviewed final and corrected Q3(b) separately. |
| Summer 2022 · DSCI521 | Eleven modules and the emotion project. | No separate original exam papers located. |
| Winter 2023 · CS500 | A1–3, including both versions of A3. | Both exams and a separate course project are absent. |
| Winter 2023 · CS530 | a0–a2 tested. The blank CS338 evaluation form cannot establish this course’s project requirements. | Both original exams are absent. |
| Winter 2023 · CS543 | A1–5 and two problem sets. The referenced PS2 figure is unavailable. | Seven midterm and nine final questions reviewed. |
| Spring 2023 · CS583 | Five homework sets and both page inputs for the final project. | No original midterm or separate written final located. |

## Earlier checks

| Quarter | What changed |
| --- | --- |
| Fall 2021 | Corrected iterative deepening counts, expanded the exchange protocol proof and added a server startup failure test. |
| Winter 2022 | Restored the Java binary search example, retained file errors in two Java assignments and completed the exact row reduction bonus in the working notebook. |
| Spring 2022 | Checked statistics pseudocode, improved local chat handling for batched commands and long messages, and clarified syllabus references. |
| Summer 2022 | Added the selection and quicksort arguments and verified the B13 salary comparison on 97,638 rows. |
| Winter 2023 | Corrected A3 faculty participation in the database diagram. Rental and Inferno host checks passed. |
| Spring 2023 | Added a repeatable Octave and FFmpeg run, fixed MATLAB script variable resolution and compared both saved pages with their source photos. |

## Fall 2021

| Course | Checked locally | Limits |
| --- | --- | --- |
| [AI](Fall%202021/AI/COURSEWORK.md) | 22 cube, sentiment and Othello tests. The breadth-first search now skips duplicate states. Invalid reference corners now give a diagnostic in both cube programs. | This corner check alone cannot establish that an entire cube is reachable. The separate Tk check completed a game. Retraining gave 83.06% and 82.66% on 12,551 unseen test reviews. All 13,864 labeled movie reviews overlap other splits. |
| [CO-OP](Fall%202021/CO-OP/COURSEWORK.md) | Compared syllabus, deadlines and written work. Checked the résumé in HTML and PDF. | No historical submission, profile publication or survey confirmation. |
| [DS](Fall%202021/DS/COURSEWORK.md) | Verified the slide deck and ran 13 tests of the exchange protocol and study exercises, including 199,996 exchanges for 100,000 servers without recursion. | Recitation coverage only. |
| [SD](Fall%202021/SD/COURSEWORK.md) | Nine Java checks cover A1–A8 and the final, including two sessions and all 22 rotations from four archived titles. The final client detects incomplete responses. Both separate Swing checks passed using temporary MySQL data, the two seed rows and fictional test records. | The historical serialized client protocol differs from the current text protocol. |

## Winter 2022

| Course | Checked locally | Limits |
| --- | --- | --- |
| [CS 502](Winter%202022/CS%20502/COURSEWORK.md) | HW3–10, including invalid Josephus inputs, invalid replies, queues, sorting and heaps. Bubble and insertion sort each matched Java on the same [131,072 integers](Winter%202022/CS%20502/LargeSort.java). | Assembly uses a model. HW1–2 and exam originals are absent. |
| [CS 504](Winter%202022/CS%20504/COURSEWORK.md) | 14 isolated Java builds, including builder reuse and mixed payments. The vending CLI handles 27 valid combinations and two invalid cases. | Tests cover executable behavior, not diagram grading. |
| [DSCI 501](Winter%202022/DSCI%20501/COURSEWORK.md) | All 59 nonempty code cells in four completed notebooks ran in fresh kernels. Both HW4 versions agreed on all 1,115 predictions. | Reconstructed SMS input reproduced the saved scores. Its original byte identity is unknown. |
| [INFO 608](Winter%202022/INFO%20608/COURSEWORK.md) | Checked required files, recording streams, 35 distinct survey responses and 35 means. The calculated 1.75 displays as 2. Compared all 35 sorted findings to the master and verified ten site averages. | G25 remains ambiguous. Both recordings decoded fully with FFmpeg. The study summary and reflection are reconstructions. |

## Spring 2022

| Course | Checked locally | Limits |
| --- | --- | --- |
| [CS 501](Spring%202022/CS%20501/COURSEWORK.md) | 46 Java cases, project workflows and all 18 archived powers. Seven supplemental implementations follow the Week 3–9 worksheets. | Timings vary. External quizzes were excluded. |
| [CS 503](Spring%202022/CS%20503/COURSEWORK.md) | Nine MARS cases, C builds, pipelines, chat over local connections, threaded sum and a 166,487,803-byte count across the recovered CSVs. | Both shells passed 100 additional FIFO handshakes after the redirection and timing fixes. The chat tests used loopback only. |
| [INFO 648](Spring%202022/INFO%20648/COURSEWORK.md) | Verified documents, decks, all 30 embedded audio clips by decoding them and weekly data totals. All 126 parts of the rebuilt rehearsal deck matched the saved version. | The introduction and mid-course reflection are missing. Participation remains unverified. |

## Summer 2022

| Course | Checked locally | Limits |
| --- | --- | --- |
| [CS521](Summer%202022/CS521/COURSEWORK.md) | Rebuilt four homework sheets and the final offline. Text matched across all 27 pages. Added traversal pseudocode and loop invariants. | TeX warnings remain. Four Java listings ran after formatting repairs. The final C example passed three cases with a supplemental matrix header. It computes an outer product. The compilation-order answer is tested separately. |
| [DSCI521](Summer%202022/DSCI521/COURSEWORK.md) | All 11 assignment notebooks (243 nonempty code cells), [39 Matplotlib plots](Summer%202022/DSCI521/Matplotlib-figures/index.html), the separate 4B holdout, the 40,000-tweet analysis and all ten reference changes across 7,475 days ran locally. | All 39 regenerated PNGs matched byte for byte. Excluding 36 overlapping test vectors changed emotion accuracy from 33.07% to 33.05%. Offline 4A uses the cached MNIST data. |

## Winter 2023

| Course | Checked locally | Limits |
| --- | --- | --- |
| [CS500](Winter%202023/CS500/COURSEWORK.md) | PostgreSQL reproduced 20 archived and 20 revised query results. Eight schedules and 24 university cases passed, including 16 expected rejections. The university diagram opened at 390 and 1,280 pixels. | Archived result comparisons ignore row order. |
| [CS530](Winter%202023/CS530/COURSEWORK.md) | Seven Flask and SQLite tests, including competing rentals and rebuilding all ten records from the CSV. Also checked the seven pages and assets through test clients. | Headless Chrome checked three isolated local apps at 320, 390, 768 and 1,280 pixels. No physical phone was tested. |
| [CS543](Winter%202023/CS543/integration/README.md) | Verified 21 hashes and 18,441 controller byte ranges. Rebuilt all five assignments offline. The interpreter passed nine quantum cases before and after A3. The PC kernel passed keyboard switching, the recorded A5 relative-path workflow and mirror error cases. Sanitized host checks covered slice growth, allocator consistency and concurrent path changes. | QEMU virtual hardware. The legacy JIT previously faulted. Concurrent mirror rebinding was tested with host threads. |

## Spring 2023

| Course | Checked locally | Limits |
| --- | --- | --- |
| [CS583](Spring%202023/CS583/COURSEWORK.md) | Verified thresholds, both edge counts, circle detection, all 926 frames of the archived video, 1,050 training crops, both Java scene evaluators and the page transformations. All 19 MATLAB and Octave files passed static lint. Six reports rebuilt with matching extracted text across 72 pages. | MATLAB Online R2026b passed all ten checks. Octave 10.3 and FFmpeg verified both MP4s. The archived video has one extra frame compared with the current second-input export specification. The TeX build reported spacing and image profile warnings. |

All 99 pages of the eleven Summer 2022 and Spring 2023 reading copies rendered without blank pages. This check does not verify the correctness of each written answer.

See the [CS583 results and rerun instructions](Spring%202023/README.md). Desktop MATLAB passed all ten checks including both MPEG-4 exports. [Desktop evidence](Spring%202023/CS583/MATLAB-results/verification.txt) · [Matplotlib gallery](Summer%202022/DSCI521/Matplotlib-figures/index.html).
