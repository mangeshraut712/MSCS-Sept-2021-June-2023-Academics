const catalog = {
  "repo": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics",
  "courses": [
    {
      "id": "cs510-artificial-intelligence",
      "term": "Fall 2021",
      "code": "CS 510",
      "title": "Introduction to Artificial Intelligence",
      "weeks": [
        {
          "title": "Agent setup",
          "question": "Define a state, an action and a goal for a two-room cleaning agent.",
          "answer": "State needs both dirt flags and the agent location. A position alone cannot distinguish a finished room from a dirty one.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/watson.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-00.md"
        },
        {
          "title": "A1 reasoning",
          "question": "Decide whether a deterministic action makes a partially observed world fully observable.",
          "answer": "No. Two unseen dirt configurations can produce the same observation after the same move.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/watson.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-01.md"
        },
        {
          "title": "Cube notation",
          "question": "Write a sequence that undoes R U F. Apply the moves on a copy of the starting state.",
          "answer": "Undo F, U and R in reverse order. Undoing in the original order generally changes the result.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/cube",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-02.md"
        },
        {
          "title": "Move invariants",
          "question": "Test four repetitions of each face turn and count stickers by color after each move.",
          "answer": "Each fourth turn restores the initial state. Color counts are necessary invariants but do not establish reachability.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/cube",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-03.md"
        },
        {
          "title": "Breadth-first search",
          "question": "Mark states when enqueuing. Compare the number of generated successors for R U F R with a search that revisits states.",
          "answer": "The reviewed run fell from 46,655 to 5,440 generated successors. Compare path length too, because less work alone does not prove correctness.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/cube",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-04.md"
        },
        {
          "title": "Search review",
          "question": "Compare a shortest solution with the inverse of the scramble R R′ U.",
          "answer": "A single inverse U suffices. Reversing the full scramble works but wastes two moves.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-05.md"
        },
        {
          "title": "Legal moves",
          "question": "Sketch a row with a friendly disk, two opponent disks and an empty square. Play at the empty end.",
          "answer": "Both opponents flip. With no friendly disk closing the row, that direction contributes nothing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/othello",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-06.md"
        },
        {
          "title": "Adversarial choice",
          "question": "For two legal moves, estimate opponent replies scored [2,9] and [4,5] from your perspective.",
          "answer": "The two worst replies are 2 and 4. A depth-two minimax player picks the second move.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/othello",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-07.md"
        },
        {
          "title": "Text classification",
          "question": "Score warm and not warm with the introductory classifier. Explain their identical results.",
          "answer": "A bag of words loses order. The unseen word adds zero log odds here because both sides have equal totals.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/reviews",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-08.md"
        },
        {
          "title": "Holdout hygiene",
          "question": "Compare a review split before and after removing exact matches to training and validation text.",
          "answer": "The local test retained 12,551 of 12,720 reviews. Report the denominator and never treat a removed duplicate as a prediction.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/reviews",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-09.md"
        },
        {
          "title": "Evaluation",
          "question": "With 8 true positives, 2 false positives and 4 false negatives, compute precision, recall and F1.",
          "answer": "Precision is 0.8, recall is 2/3 and F1 is 8/11. Accuracy also needs the true negatives.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Practice questions on search and classification",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md"
        },
        {
          "label": "Final",
          "title": "Practice review of model evaluation",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md"
        },
        {
          "label": "Project",
          "title": "Cube search, board evaluation and sentiment programs. No distinct final project identified.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/project.md"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/AI"
    },
    {
      "id": "coop500-career-development",
      "term": "Fall 2021",
      "code": "COOP 500",
      "title": "Career Management and Professional Development for Master's Degree Students",
      "weeks": [
        {
          "title": "Orientation",
          "question": "List a target role, one supporting project and one question for a mentor.",
          "answer": "A useful target names the work, such as testing software, and a project that demonstrates it.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-00.md"
        },
        {
          "title": "Baseline survey",
          "question": "Write a private baseline for one skill and identify the evidence you would collect over the term.",
          "answer": "A count of successful mock interviews is observable. No historical survey response is needed.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/profile.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-01.md"
        },
        {
          "title": "Role selection",
          "question": "Compare two fictional roles by language, user contact and testing responsibility.",
          "answer": "A useful comparison identifies a missing skill and a way to demonstrate it, without inventing experience.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-02.md"
        },
        {
          "title": "Résumé structure",
          "question": "Arrange education, skills and one project so the most relevant evidence appears first.",
          "answer": "A reader should be able to locate a concrete contribution without decoding the course number.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-03.md"
        },
        {
          "title": "Project bullets",
          "question": "Rewrite “worked on tests” using a failure, your change and a repeatable check.",
          "answer": "For example, “Reproduced a duplicate rental and added an inventory-boundary test.” Use only facts you can defend.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-04.md"
        },
        {
          "title": "Résumé review",
          "question": "Read the document as plain text and check heading order, broken links and dates.",
          "answer": "The section order should survive text extraction. Remove any unverified metrics before sharing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-05.md"
        },
        {
          "title": "Assignment 1",
          "question": "Choose one requirement from a job description and draft a paragraph linking it to a project.",
          "answer": "For a testing role, describe the boundary case, the failing behavior and how you verified the repair.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-06.md"
        },
        {
          "title": "Assignment 2",
          "question": "Time the sample introduction, then rehearse it with two natural pauses.",
          "answer": "The 62-word draft takes about 26.6 seconds at 140 words per minute. The recording or stopwatch decides the real duration.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/introduction.txt",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-07.md"
        },
        {
          "title": "Interview",
          "question": "Explain a debugging decision in four parts. Separate what your team did from your own action.",
          "answer": "Describe a situation, task, action and result. Name the observable behavior that changed.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/interview.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-08.md"
        },
        {
          "title": "Assignment 3",
          "question": "Prepare an offline headline and a short summary for a professional profile.",
          "answer": "Use a role, a technical interest and one traceable example. Keep contact details out of the shared exercise.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/profile.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-09.md"
        },
        {
          "title": "Portfolio review",
          "question": "Ask a peer which claim was hardest to verify. Replace it with a clearer example.",
          "answer": "The local schedule lists optional support here. Keep a revision log instead of treating this as an exam.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/interview.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Résumé review in place of a midterm",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md"
        },
        {
          "label": "Final",
          "title": "Professional profile review. No scheduled final",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/profile.md"
        },
        {
          "label": "Project",
          "title": "Application portfolio with a letter, introduction and interview practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/coop500-career-development",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/coop500-career-development/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/CO-OP"
    },
    {
      "id": "cs521-recursion",
      "term": "Fall 2021",
      "code": "CS 521",
      "title": "Data Structures and Algorithms I",
      "weeks": [
        {
          "title": "Set representation",
          "question": "Represent three servers as singleton sets. Exchange data between servers one and two.",
          "answer": "Both endpoints now hold {1,2}. The third remains {3}.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-00.md"
        },
        {
          "title": "Communication rules",
          "question": "Can calls (1,2) and (2,3) share one synchronous round?",
          "answer": "No. Server two would participate twice. Consecutive calls and simultaneous calls have different semantics.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-01.md"
        },
        {
          "title": "Recitation",
          "question": "Trace (1,2), (3,4), (1,3), (2,4) on four servers.",
          "answer": "After the first two calls, each pair knows two facts. The next two exchange disjoint pairs of knowledge.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-02.md"
        },
        {
          "title": "Induction",
          "question": "For five servers, first call (4,5), run the four-server schedule, then call (4,5) again.",
          "answer": "The initial call introduces fact five to the smaller problem. The last call brings the entire union back to server five.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-03.md"
        },
        {
          "title": "Call counts",
          "question": "Solve C(n) = C(n−1) + 2 for C(4) = 4.",
          "answer": "C(n) = 2n−4 for n at least four. Verify 6 calls at n=5 and 12 at n=8.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-04.md"
        },
        {
          "title": "Recurrence review",
          "question": "Expand T(n) = 2T(n/2) + 8n with T(1) = 1 for powers of two.",
          "answer": "Every internal level costs 8n and the leaves cost n. The result is n + 8n log₂ n.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-05.md"
        },
        {
          "title": "Uneven growth",
          "question": "Compare 3T(n/2) + n log n with 3T(n/2) + 2n².",
          "answer": "The first grows as n to the power log₂ 3. The quadratic toll dominates the second.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-06.md"
        },
        {
          "title": "Parallel rounds",
          "question": "Build three disjoint pairing rounds for eight servers using bit flips 1, 2 and 4 on zero-based IDs.",
          "answer": "After each round the known group doubles. Each unordered pair must be emitted only once.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-07.md"
        },
        {
          "title": "Exact search",
          "question": "Encode each server’s known facts as bits. Try a breadth-first search with three servers.",
          "answer": "The first complete state appears after three calls. Avoid transitions that add no facts.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-08.md"
        },
        {
          "title": "Overlapping knowledge",
          "question": "Repeat a five-server trace with duplicate initial facts and an empty set.",
          "answer": "The invariant is union of initial facts. The final set need not have five elements.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-09.md"
        },
        {
          "title": "Project comparison",
          "question": "Compare total calls with synchronous rounds at 16 servers and justify your choice of objective.",
          "answer": "The recursive schedule uses 28 calls in 26 rounds. Doubling uses 32 calls in four rounds.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Recurrence practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md"
        },
        {
          "label": "Final",
          "title": "Proof and complexity practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md"
        },
        {
          "label": "Project",
          "title": "Server exchange simulation created for study",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/practice_project.py"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs521-recursion",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs521-recursion/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/DS"
    },
    {
      "id": "se575-software-design",
      "term": "Fall 2021",
      "code": "SE 575",
      "title": "Software Design",
      "weeks": [
        {
          "title": "Index contract",
          "question": "Define the output of a circular index for one line containing three words.",
          "answer": "There are three rotations before deduplication. A repeated word can reduce the number of distinct keys.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-00.md"
        },
        {
          "title": "A1 decomposition",
          "question": "Write down the input, rotation, sort and output boundaries. Test a blank line.",
          "answer": "A blank line contributes no rotations. Keep it distinct from the end-of-stream signal.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-01.md"
        },
        {
          "title": "A2 observers",
          "question": "Attach a second listener to collect messages and compare the two delivery sequences.",
          "answer": "Both should see the same rotations in the same delivery order even if final output is sorted later.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-02.md"
        },
        {
          "title": "A3 messages",
          "question": "Remove a listener during its first notification and keep another active.",
          "answer": "Iterating a snapshot lets the first listener unsubscribe without skipping the second or invalidating the traversal.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-03.md"
        },
        {
          "title": "A4 mediator",
          "question": "Route lines through a coordinator and count how many components must learn about a new output destination.",
          "answer": "Only the routing policy should change. Requiring every producer to name the destination defeats the separation.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-04.md"
        },
        {
          "title": "A5 pipe filters",
          "question": "Send two lines, then an explicit finish event through a queue. Trace when sorted output becomes available.",
          "answer": "A global sort buffers the input until completion. An empty queue alone cannot establish that no more input will arrive.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-05.md"
        },
        {
          "title": "A6 replaceable storage",
          "question": "Compare list and queue adapters on repeated mixed-case keys.",
          "answer": "Both should implement the same ordering and duplicate policy. An insertion-order list alone does not sort.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-06.md"
        },
        {
          "title": "A7 expression tree",
          "question": "Construct the tree for (6 + 4) − 2 and write its postorder traversal.",
          "answer": "The order is 6, 4, +, 2, −. Subtraction must retain its left and right operands.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-07.md"
        },
        {
          "title": "A8 visitor",
          "question": "Add a second visitor that prints parentheses instead of evaluating the tree.",
          "answer": "The same structure yields 8 for evaluation and ((6+4)-2) for formatting.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-08.md"
        },
        {
          "title": "Final protocol",
          "question": "Run two independent indexing requests. Close a test connection before the end marker.",
          "answer": "A partial reply must fail visibly. The second request must not include rotations from the first.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-09.md"
        },
        {
          "title": "Project review",
          "question": "Design a synthetic record search and cancellation test for the desktop project.",
          "answer": "Record counts and selected IDs should be identical before and after cancellation. Use fake records only.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/project",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Observer practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/coursework/practice/MidtermPractice.java"
        },
        {
          "label": "Final",
          "title": "Final client and server assignment",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/final"
        },
        {
          "label": "Project",
          "title": "Photo handling study alongside the indexing and calculator programs",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/project"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/SD"
    },
    {
      "id": "cs502-data-structures",
      "term": "Winter 2022",
      "code": "CS 502",
      "title": "Data Structures and Algorithms",
      "weeks": [
        {
          "title": "Representation",
          "question": "Write 75 as a byte and identify the highest nonzero place.",
          "answer": "01001011 represents 64 + 8 + 2 + 1. Leading zeroes set the display width.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-00.md"
        },
        {
          "title": "Boundary inputs",
          "question": "Design a power test for exponent zero and a sum for a single-element range.",
          "answer": "For a nonzero base the zeroth power is one. The inclusive sum from 7 to 7 is seven. These are warm-ups because HW1 is absent.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-01.md"
        },
        {
          "title": "Tracing loops",
          "question": "Trace a loop reversing Apple, one character at a time. State the invariant after k steps.",
          "answer": "The output holds the reversed last k input characters. This preparation does not reconstruct HW2.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-02.md"
        },
        {
          "title": "HW3 arithmetic",
          "question": "Evaluate 3⁴, the inclusive sum from 10 to 17 and the reversed string Apple.",
          "answer": "Expect 81, 108 and elppA. The sum has eight terms of mean 13.5.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-03.md"
        },
        {
          "title": "HW4 bit operations",
          "question": "Compare parity of the number of set bits with the least significant bit for 3 and 4.",
          "answer": "Three is odd but has even bit parity. Four is even but has odd bit parity. Test all 256 bytes.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-04.md"
        },
        {
          "title": "HW5 powers",
          "question": "Trace exponentiation by squaring for 3¹³. Count the intermediate powers.",
          "answer": "Thirteen is 8 + 4 + 1. Multiply the corresponding powers to obtain 1,594,323. Verify the result before timing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-05.md"
        },
        {
          "title": "HW6 search",
          "question": "Insert an invalid response before a valid yes or no. Record the current symbol before and after.",
          "answer": "The invalid reply must repeat the same question. End of input returns the completed prefix.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-06.md"
        },
        {
          "title": "HW7 sorting",
          "question": "Compare four algorithms on sorted, reverse and duplicate-heavy arrays.",
          "answer": "Every result must match the sorted input multiset. A three-way partition groups equal keys without recursing through them.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-07.md"
        },
        {
          "title": "HW8 queues",
          "question": "Rotate one step and remove a player repeatedly from IDs 0 through 4.",
          "answer": "For step two the order is 1, 3, 0, 4, 2. Reduce large rotation counts modulo the remaining population.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-08.md"
        },
        {
          "title": "HW9 tree deletion",
          "question": "Delete a root that has two children. Test searches for the deleted value and its successor.",
          "answer": "Replace the key with the smallest key in the right subtree, remove the old successor node and check that the size falls by one.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw9",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-09.md"
        },
        {
          "title": "HW10 heaps",
          "question": "Insert 7, 2, 7 and 1 into a min-heap with initial capacity zero. Drain the heap.",
          "answer": "The removals are 1, 2, 7, 7. The first growth must allocate at least one slot.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw10",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Practice on powers and search",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice"
        },
        {
          "label": "Final",
          "title": "Tree, queue and heap practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice"
        },
        {
          "label": "Project",
          "title": "Sorting and Josephus comparison. No standalone project located.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw7"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/CS%20502"
    },
    {
      "id": "cs504-design-patterns",
      "term": "Winter 2022",
      "code": "CS 504",
      "title": "Introduction to Software Design",
      "weeks": [
        {
          "title": "Build boundaries",
          "question": "Compile the same class name from two assignment versions separately.",
          "answer": "Separate output directories prevent one version from masking missing classes in another.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/coursework/PROVENANCE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-00.md"
        },
        {
          "title": "A1 file input",
          "question": "Pass a line with tabs and repeated spaces through the indexer. Compare normalized words.",
          "answer": "A line with three words gives three rotations, with no empty words introduced by the separators.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-01.md"
        },
        {
          "title": "A2 console input",
          "question": "Enter a blank line followed by a two-word title, then close the input stream.",
          "answer": "A blank title contributes no entries. End of input must finish the index without requesting another line.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-02.md"
        },
        {
          "title": "A3 input and output",
          "question": "Make a two-by-two table of file and console sources and destinations.",
          "answer": "All four pairings should agree on the sorted text for the same logical input.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-03.md"
        },
        {
          "title": "A4 factories",
          "question": "Trace creation of the input and output objects for a bad menu value.",
          "answer": "Reject an invalid choice before opening the destination. A failed request should leave no accidental output file.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-04.md"
        },
        {
          "title": "Design review",
          "question": "Draw a wrapper and a factory. Label creation and delegation as separate arrows.",
          "answer": "A factory selects or creates an object. A wrapper forwards calls and can change behavior. One class can have both responsibilities, but they remain distinct.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/midterm",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-05.md"
        },
        {
          "title": "A5 construction",
          "question": "Create an aggressive and a defensive character at the same level. Check the starting attributes.",
          "answer": "At level two, the demonstration gives attack and defense pairs (3,2) and (2,3).",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-06.md"
        },
        {
          "title": "A6 builders",
          "question": "Build twice using one builder, then make the next configuration invalid.",
          "answer": "Objects already built should keep their earlier values. A negative defense must fail before creating the next character.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-07.md"
        },
        {
          "title": "A7 decorators",
          "question": "Apply armor and strength in both orders. Compare the result with an undecorated object.",
          "answer": "The demo reaches power 19 while the original retains 12.5. Verify attributes as well as total power.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-08.md"
        },
        {
          "title": "A8 strategies",
          "question": "Count wins across the five rules in the strategy context. Try changing one strategy.",
          "answer": "A strict majority of five needs three wins. If the number of rules changes, derive the threshold again.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-09.md"
        },
        {
          "title": "Vending final",
          "question": "Test a mixed payment that is one cent short, followed by the missing cent.",
          "answer": "A pending sale must not dispense early. At full payment it should dispense exactly once and reset the transaction.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/Final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Midterm source and revision",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal"
        },
        {
          "label": "Final",
          "title": "Reconstructed vending exercise",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/Final"
        },
        {
          "label": "Project",
          "title": "Vending implementation and payment tests",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/Final"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/CS%20504"
    },
    {
      "id": "dsci501-quantitative-foundations",
      "term": "Winter 2022",
      "code": "DSCI 501",
      "title": "Quantitative Foundations of Data Science",
      "weeks": [
        {
          "title": "Reproducible notebooks",
          "question": "Restart a clean kernel and run cells in order. List any values that existed only in a prior session.",
          "answer": "Each result must follow from an earlier cell or a declared input. Clear stale output before changing the calculation.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-00.md"
        },
        {
          "title": "Vectors and bases",
          "question": "For u = (1,1,0), v = (1,−1,2), express (5,1,4) using u and v.",
          "answer": "The coefficients are 3 and 2. The dot product of u and v is zero, and both are nonzero.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-01.md"
        },
        {
          "title": "Programming HW1",
          "question": "Multiply a matrix by a basis vector and predict the output before using NumPy.",
          "answer": "The first basis vector selects the first column. Multiplication on the left by its transpose selects the first row.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-02.md"
        },
        {
          "title": "Programming HW2",
          "question": "Check the column sums of the transition matrix [[0.8,0.4],[0.2,0.6]] and iterate from [50,50].",
          "answer": "Mass stays 100. At equilibrium the first component is twice the second, giving approximately 66.67 and 33.33.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-03.md"
        },
        {
          "title": "Calculus",
          "question": "Approximate the derivative of x² at x=3 with symmetric steps of 0.1 and 0.01.",
          "answer": "Both estimates should be close to 6. For very small steps, subtraction can remove significant digits.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-04.md"
        },
        {
          "title": "Programming HW3",
          "question": "For squared error (prediction − target)², estimate a gradient by perturbing each weight separately.",
          "answer": "The analytical derivative is twice the residual times the derivative of the prediction. A whole-array perturbation tests a direction instead of individual coordinates.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW3.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-05.md"
        },
        {
          "title": "Exam practice",
          "question": "Linearize (xy, x²+y²) at (1,2) for the displacement (0.1,−0.1).",
          "answer": "The linear estimate is (2.1,4.8). The exact output differs by (−0.01,0.02).",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-06.md"
        },
        {
          "title": "Probability",
          "question": "Draw three distinct items from ten, four marked. Compute the probability of at least one mark.",
          "answer": "There are 120 unordered samples and 20 unmarked samples. The probability is 5/6.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW3.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-07.md"
        },
        {
          "title": "Programming HW4",
          "question": "Compare accuracy and recall for 947 true negatives, 2 false positives, 22 false negatives and 144 true positives.",
          "answer": "Accuracy is 1091/1115, about 97.85%. Recall is 144/166, about 86.75%. Report both.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-08.md"
        },
        {
          "title": "Inference",
          "question": "Compute the mean and variance of an average of 100 independent fair dice.",
          "answer": "The mean stays 3.5. Variance falls from 35/12 to 35/1200.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-09.md"
        },
        {
          "title": "Final practice",
          "question": "Use a known standard deviation of 4 and 100 observations to form a normal 95% interval around 50.8.",
          "answer": "The standard error is 0.4. Multiplying by 1.96 gives 0.784, so the interval runs from 50.016 to 51.584.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Exam 1 practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md"
        },
        {
          "label": "Final",
          "title": "Statistics practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md"
        },
        {
          "label": "Project",
          "title": "HW4 classifier. No separate course project identified.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/dsci501-quantitative-foundations",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/dsci501-quantitative-foundations/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/DSCI%20501"
    },
    {
      "id": "info608-human-computer-interaction",
      "term": "Winter 2022",
      "code": "INFO 608",
      "title": "Human-Computer Interaction",
      "weeks": [
        {
          "title": "Study boundaries",
          "question": "Define one task a participant could attempt without signing in or spending money.",
          "answer": "Finding a product matching two constraints and explaining the choice produces observable evidence without completing a purchase.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/design-notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-00.md"
        },
        {
          "title": "Discoverability",
          "question": "Inspect an unfamiliar filter. Record which cues indicate what can be changed.",
          "answer": "A visible control and an explicit selected count support discovery. A changed result list provides feedback.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-01.md"
        },
        {
          "title": "Mental models",
          "question": "Predict what happens when a shopper returns from a detail page after filtering.",
          "answer": "Compare the expected retained filters with the actual state. Record the mismatch before proposing a redesign.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-02.md"
        },
        {
          "title": "Slips and mistakes",
          "question": "Contrast choosing the adjacent button with deliberately choosing the wrong category.",
          "answer": "The first is an execution slip. The second reflects an incorrect plan. They call for different interventions.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-03.md"
        },
        {
          "title": "Persona and flow",
          "question": "Build a fictional scenario using a budget and two compatibility constraints.",
          "answer": "Keep task constraints separate from demographic guesses. Include an observable success condition.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-04.md"
        },
        {
          "title": "Accessibility",
          "question": "Attempt search, refinement and return using only the keyboard.",
          "answer": "A usable path needs visible focus, predictable tab order and a way to undo a selection.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/design-notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-05.md"
        },
        {
          "title": "Competitive review",
          "question": "Compare two sites with identical tasks and scoring anchors.",
          "answer": "Report the rating count alongside the mean. A difference of 0.075 alone cannot establish a meaningful user preference.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-06.md"
        },
        {
          "title": "Survey and interview",
          "question": "Replace “Was the helpful filter easy?” with a neutral prompt and one follow-up.",
          "answer": "Ask “How did you narrow the results?” Then ask what the participant expected to happen next.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-07.md"
        },
        {
          "title": "Heuristic analysis",
          "question": "Recompute a five-rater mean from [1,2,missing,2,2].",
          "answer": "The four valid scores average 1.75. Converting missing to zero changes the mean to 1.4.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-08.md"
        },
        {
          "title": "Study synthesis",
          "question": "Sort a copy of findings by severity. Compare each row with its source using a stable ID.",
          "answer": "Repeated descriptions may have different ratings. Joining solely by description can silently merge distinct observations.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-09.md"
        },
        {
          "title": "Presentation and reflection",
          "question": "Present one finding, a limitation and a follow-up test in 90 seconds.",
          "answer": "A useful conclusion names the observed behavior, states how much evidence supports it and proposes a measurable next step.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/final.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Study design checkpoint",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md"
        },
        {
          "label": "Final",
          "title": "Reconstructed presentation and reflection",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/final.md"
        },
        {
          "label": "Project",
          "title": "Usability evaluation using fictional observations",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/info608-human-computer-interaction",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/info608-human-computer-interaction/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/INFO%20608"
    },
    {
      "id": "cs501-programming",
      "term": "Spring 2022",
      "code": "CS 501",
      "title": "Introduction to Programming",
      "weeks": [
        {
          "title": "Console setup",
          "question": "Compile a small program and read one whole line containing spaces.",
          "answer": "Token-based input reads only the first word. A line-based read preserves the full title.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week0",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-00.md"
        },
        {
          "title": "Units and rounding",
          "question": "A calculation returns 2.1 units and the item can only be purchased whole. Compare truncation with rounding up.",
          "answer": "Three items cover the requirement. This is a new exercise since the original Week 1 worksheets are missing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-01.md"
        },
        {
          "title": "Week 2 statistics",
          "question": "Find the minimum, maximum and average of 50, 70 and 90, then add 71.",
          "answer": "The first mean is 70. The new mean is 70.25. Integer division would lose the fraction.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-02.md"
        },
        {
          "title": "Week 3 conversions",
          "question": "Convert 1010 from binary to decimal and back, then calculate the area of a 3 by 4 wall.",
          "answer": "The number is 10 and converts back to 1010. The wall area is 12 square units, so keep its unit separate from the number.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-03.md"
        },
        {
          "title": "Week 4 objects",
          "question": "Create two ingredients in the same category with different case and surrounding spaces. Filter and divide by servings.",
          "answer": "The recipe example totals 300 and yields 150 per serving. A blank category is rejected.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-04.md"
        },
        {
          "title": "Week 5 state",
          "question": "Trace inventory before and after a failed purchase. Test a mixed-case board game selection as a midterm review.",
          "answer": "Rejected transactions preserve stock. Case normalization should change the comparison key without overwriting the display name.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-05.md"
        },
        {
          "title": "Week 6 histograms",
          "question": "Distribute 100 readings into bins and check both the tally and mean.",
          "answer": "Bin counts must total 100. A mean computed from bin centers is generally an approximation to the raw mean.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-06.md"
        },
        {
          "title": "Week 7 inheritance",
          "question": "Store two related instruments in a list of a common base type. Predict the method called for each.",
          "answer": "Overridden instance methods dispatch using the runtime object. Test the behavior through a base reference.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-07.md"
        },
        {
          "title": "Week 8 sorting",
          "question": "Sort [2,−1,3,4] and calculate its mean. Add a second 4 and repeat.",
          "answer": "The original mean is 2. The new mean is 2.4. Deduplication would change the statistic.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-08.md"
        },
        {
          "title": "Week 9 linked structures",
          "question": "Sort five names, link neighbors in both directions and traverse from the tail.",
          "answer": "Forward and reverse traversals must be exact inverses. Head.previous and tail.next should be empty.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week9",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-09.md"
        },
        {
          "title": "Projects and final",
          "question": "Check 2¹⁰ in a powers report. Save and reload a booking and compare physical and digital contacts.",
          "answer": "Expect 1024 in both outputs. Persistence should preserve booking state and contact-specific fields. This is a suggested review week.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Board game selection",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/midterm"
        },
        {
          "label": "Final",
          "title": "Contact management",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/final"
        },
        {
          "label": "Project",
          "title": "Powers, hotel booking and carwash workflows",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/project1"
        },
        {
          "label": "Project 2",
          "title": "Carwash service",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/project2"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202022/CS%20501"
    },
    {
      "id": "cs503-systems-basics",
      "term": "Spring 2022",
      "code": "CS 503",
      "title": "Systems Basics",
      "weeks": [
        {
          "title": "Build environment",
          "question": "Compile one C program with warnings enabled and distinguish a compiler diagnostic from a runtime failure.",
          "answer": "A missing declaration is visible at compilation. A missing input file becomes apparent when the program runs.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-00.md"
        },
        {
          "title": "Representation warm-up",
          "question": "Write the byte 255 in hexadecimal and compare it with an end-of-file marker.",
          "answer": "0xff is a valid byte. Keep the result of a character read in an int until the end-of-file check is complete.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/practice",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-01.md"
        },
        {
          "title": "MIPS",
          "question": "Trace a countdown from three. Test the boundary when the starting value is zero.",
          "answer": "Decide whether zero is printed. Verify that the branch condition terminates in both cases and compare the register trace with the contract.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-02.md"
        },
        {
          "title": "Three-digit numbers",
          "question": "Sum the cubes of each digit for every integer from 100 through 999.",
          "answer": "The matches are 153, 370, 371 and 407. Including 999 tests the loop boundary even though it is not a match.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-03.md"
        },
        {
          "title": "Series approximation",
          "question": "Evaluate the exponential series at x=1 through the term of degree 20.",
          "answer": "Expect about 2.7182818285. There are 21 terms including the constant. Reject a negative degree.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-04.md"
        },
        {
          "title": "Binary files",
          "question": "Read a file containing a zero byte, a space and the value 255. Give it a filename containing spaces.",
          "answer": "Verify all three bytes with a byte count. A zero in the data is not a terminator for binary I/O.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-05.md"
        },
        {
          "title": "Process communication",
          "question": "Run a local two-endpoint chat test with a pair of named pipes. Send two lines together.",
          "answer": "Each complete line should be delivered once. A read can return multiple lines or only part of one.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-06.md"
        },
        {
          "title": "Pipelines",
          "question": "Draw the flow from an input file through two programs into a result file.",
          "answer": "Only the first stage should take the redirected input. Only the last stage should own the output. Close unused pipe ends.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-07.md"
        },
        {
          "title": "Background work",
          "question": "Compare starting a background reader with blocking until it returns. Use a bounded handshake.",
          "answer": "The foreground must remain responsive. A completion signal establishes ordering more reliably than a fixed sleep.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-08.md"
        },
        {
          "title": "Threads",
          "question": "Count the two byte buffers in the public lab, then change one file to a missing path.",
          "answer": "The valid pair gives 1,259 bytes. An unreadable input is an error, not a successful partial count.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week9",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-09.md"
        },
        {
          "title": "Final review",
          "question": "Divide integers 0 through 1023 among 16 threads. Repeat for a count not divisible by 16.",
          "answer": "The first sum is 523,776. Distribute the remainder or use adjacent proportional endpoints to cover every value exactly once.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Supplemental midterm exercises",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/practice"
        },
        {
          "label": "Final",
          "title": "Threaded summation and final review",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Final"
        },
        {
          "label": "Project",
          "title": "Named pipes, shells, local chat and threaded file counting",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week9"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202022/CS%20503"
    },
    {
      "id": "info648-healthcare-informatics",
      "term": "Spring 2022",
      "code": "INFO 648",
      "title": "Healthcare Informatics",
      "weeks": [
        {
          "title": "Scope and terminology",
          "question": "Define what one row of an allocation dataset measures before graphing it.",
          "answer": "A region-week allocation is a supply measure. It cannot establish administration, patient outcome or individual access.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-00.md"
        },
        {
          "title": "Introduction and DB1",
          "question": "Describe a change from paper documentation to an electronic workflow. Identify one new source of error.",
          "answer": "Copying an earlier entry can preserve outdated information. A useful comparison considers both speed and review quality.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-01.md"
        },
        {
          "title": "Briefing paper",
          "question": "Turn a study abstract into a claim, a description of its population and one limitation.",
          "answer": "Separate the outcome measured by the authors from a recommendation you infer. Identify the evidence a decision maker still needs.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/WRITING-SUPPLEMENT.html",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-02.md"
        },
        {
          "title": "Standards and DB2",
          "question": "Map a structured terminology field to an order-entry workflow. Locate the point where a person checks it.",
          "answer": "A valid code may still describe the wrong action. Record both the terminology version and the human review step.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-03.md"
        },
        {
          "title": "Standards report",
          "question": "Compare a code system with the format used to transmit a message.",
          "answer": "The code describes meaning. The message structure defines where that meaning travels. Use fictional values for the exercise.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/WRITING-SUPPLEMENT.html",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-04.md"
        },
        {
          "title": "DB3 and proposal",
          "question": "Draft a team question with a defined population, task and outcome.",
          "answer": "For example, count report corrections before and after adding duplicate checks. Keep the time windows and denominator comparable.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-05.md"
        },
        {
          "title": "Mid-course reflection",
          "question": "Identify one assumption in a team proposal and a small experiment that could disprove it.",
          "answer": "A missing-data assumption can be tested by counting expected versus observed region-week pairs. No original reflection is inferred.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-06.md"
        },
        {
          "title": "Dataset review",
          "question": "Compute totals from the two-region exercise, then remove one report.",
          "answer": "The valid comparison is a drop from 40 to 32. The incomplete week must fail validation before computing a percentage.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/DATASET-REVIEW.html",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-07.md"
        },
        {
          "title": "DB4 telehealth",
          "question": "Define the denominator for a remote-visit completion rate. Account for failed connections.",
          "answer": "Counting only connected visits omits access failures. Report attempted, connected and completed visits separately.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-08.md"
        },
        {
          "title": "Team project",
          "question": "Budget 9 minutes across 15 narrated slides. Compare the average with a full rehearsal.",
          "answer": "Nine minutes allows 36 seconds per slide on average. The local rehearsal has 551.57 seconds of narration. Timing excludes any live questions.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/project.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-09.md"
        },
        {
          "title": "DB5 and reflection",
          "question": "Write one evidence-based peer comment and one change you would make before repeating your project.",
          "answer": "Name the observed claim, explain its supporting evidence and identify a limitation. Keep individual evaluation records private.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Mid-course reflection exercise",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md"
        },
        {
          "label": "Final",
          "title": "Project review and reflection. No separate exam listed",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md"
        },
        {
          "label": "Project",
          "title": "Team presentation study and weekly allocation analysis",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/project.md"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/info648-healthcare-informatics",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/info648-healthcare-informatics/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202022/INFO%20648"
    },
    {
      "id": "cs521-algorithms",
      "term": "Summer 2022",
      "code": "CS 521",
      "title": "Data Structures and Algorithms I",
      "weeks": [
        {
          "title": "Asymptotic notation",
          "question": "Give constants for 3n + 7 ≤ Cn. State the threshold.",
          "answer": "C=4 works for every n at least 7. The inequality at the threshold is an equality.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-00.md"
        },
        {
          "title": "HW1 induction",
          "question": "Prove the sum of the first n odd integers is n² using the next term.",
          "answer": "The base case is one. Adding 2n+1 to n² produces (n+1)². State which value is assumed and which is proved.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-01.md"
        },
        {
          "title": "Growth comparison",
          "question": "Compare (log₂ n)² and n at n=16 and n=256.",
          "answer": "They meet at 16. At 256 the squared logarithm is 64. Sample values illustrate growth, but an eventual bound still needs proof.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-02.md"
        },
        {
          "title": "HW2 partitioning",
          "question": "Partition [4,2,4,1,5,4] around 4 using less-than, equal and greater-than regions.",
          "answer": "The region sizes are 2, 3 and 1. Recursing on the equal region would waste work.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-03.md"
        },
        {
          "title": "Selection",
          "question": "Use the deterministic selector to find the middle value of [7,1,9,1,3].",
          "answer": "Sorting gives [1,1,3,7,9]. The zero-based rank 2 is 3. Include duplicate values in your tests.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-04.md"
        },
        {
          "title": "Midterm practice",
          "question": "Expand T(n)=4T(n/4)+4n+4. Count the levels with nonconstant work.",
          "answer": "Each level contributes order n including all subproblems. There are log₄ n internal levels, giving order n log n.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/MIDTERM-PRACTICE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-05.md"
        },
        {
          "title": "HW3 trees",
          "question": "Construct a search tree from preorder 8, 3, 1, 6, 10. List the inorder output.",
          "answer": "The sorted order is 1, 3, 6, 8, 10. In a valid preorder, once the right subtree begins no later key can be below the root.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw3.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-06.md"
        },
        {
          "title": "Graph traversal",
          "question": "Compare edges A→B, B→C, A→C with the same graph plus C→A.",
          "answer": "The first is acyclic even with two paths to C. A return to an active ancestor in the second graph closes a cycle.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw3.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-07.md"
        },
        {
          "title": "HW4 spanning trees",
          "question": "Apply Kruskal to edges AB=1, BC=2, AC=3 and CD=4.",
          "answer": "Keep AB and BC, skip AC because it closes a cycle, then take CD. The total is 7.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw4.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-08.md"
        },
        {
          "title": "Shortest paths",
          "question": "For A→B of cost 7, A→C of cost 2 and C→B of cost 3, reconstruct a shortest path to B.",
          "answer": "A→C→B costs 5. Compare both the distance and the predecessor sequence.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw4.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-09.md"
        },
        {
          "title": "Final review",
          "question": "Order compile dependencies and find the inclusive half-frequency winners of [1,2,1,2].",
          "answer": "A valid order places each prerequisite first. Both 1 and 2 occur twice. The outer-product C example is separate from graph ordering.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/final.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Supplemental practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/MIDTERM-PRACTICE.md"
        },
        {
          "label": "Final",
          "title": "Final topic review and student work",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/final.md"
        },
        {
          "label": "Project",
          "title": "Implementation exercises. No separate project identified.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/cs521-algorithms",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/cs521-algorithms/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Summer%202022/CS521"
    },
    {
      "id": "dsci521-data-analysis",
      "term": "Summer 2022",
      "code": "DSCI 521",
      "title": "Data Analysis and Interpretation",
      "weeks": [
        {
          "title": "Reproducibility",
          "question": "Write down a dataset’s unit of observation, row count and stable row key before filtering.",
          "answer": "A row number can change after sorting. Keep an explicit key when mapping neighbors back to labels.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-00.md"
        },
        {
          "title": "Module 1A",
          "question": "Compare count vectors (10,20) and (20,40) before and after normalizing by their totals.",
          "answer": "The counts differ but the proportions agree. Choose counts for volume and proportions for composition.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-01.md"
        },
        {
          "title": "Module 1B",
          "question": "Build a word-to-position index for “red blue red green”. Return one word of context on each side of red.",
          "answer": "The zero-based hits are 0 and 2. Clip the first window at the start instead of wrapping to the final word.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-02.md"
        },
        {
          "title": "Module 1C",
          "question": "Exclude one query row from a similarity calculation. Test when the best match is the last remaining row.",
          "answer": "Apply the same mask to row IDs and features. Otherwise a correct similarity can be assigned to the wrong item.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-03.md"
        },
        {
          "title": "Module 2A",
          "question": "Compute a daily weighted mean for scores 2 and 8 with counts 3 and 1.",
          "answer": "The weighted mean is 3.5. Averaging the two scores directly gives 5 and ignores the counts. A date alone cannot explain a change.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-04.md"
        },
        {
          "title": "Module 2B",
          "question": "Filter overtime and salary fields independently. Include one worker with salary but no overtime.",
          "answer": "Salary summaries should retain that worker unless the question explicitly limits the population to overtime recipients.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-05.md"
        },
        {
          "title": "Modules 2C and 2D",
          "question": "Use baskets [a,b], [a,b,c] and [a,c]. Calculate support for {a,b} and confidence of the rule b→a.",
          "answer": "The pair occurs in two of three baskets. Both baskets containing b also contain a. Deduplicate items within each basket.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-06.md"
        },
        {
          "title": "Modules 3A and 3B",
          "question": "Check the denominator behind a group rate. Distinguish disjoint events from independent events.",
          "answer": "Two positive-probability events that never coincide cannot be independent. Their joint probability is zero while their product is positive.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment3.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-07.md"
        },
        {
          "title": "Module 4A",
          "question": "Fit dimensionality reduction on training digits only. Choose the fewest components reaching 95% explained variance.",
          "answer": "Use cumulative explained variance on the training data. Apply the fitted transform to held-out digits without refitting.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-08.md"
        },
        {
          "title": "Module 4B",
          "question": "Contrast a vocabulary fitted on all texts with one fitted on the training split alone.",
          "answer": "An unseen feature cannot enter the second vocabulary. Compare the same held-out labels, keeping the split fixed.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-09.md"
        },
        {
          "title": "Emotion project",
          "question": "Group duplicate texts before splitting, then repeat the audit using feature vectors.",
          "answer": "In the local analysis 36 held-out vectors still matched training vectors. Excluding them moved accuracy from 33.07% to 33.05%. A small change still merits disclosure.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/emotion.py",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Recipe analysis practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/practice.py"
        },
        {
          "label": "Final",
          "title": "Feature evaluation practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/practice.py"
        },
        {
          "label": "Project",
          "title": "Emotion classification and grouped holdout study",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/emotion.py"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/dsci521-data-analysis",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/dsci521-data-analysis/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Summer%202022/DSCI521"
    },
    {
      "id": "cs500-databases",
      "term": "Winter 2023",
      "code": "CS 500",
      "title": "Fundamentals of Databases",
      "weeks": [
        {
          "title": "Schema setup",
          "question": "List the primary key and foreign key in the catalog example. Add a product with a missing category.",
          "answer": "The product ID identifies a row. The category reference must resolve to an existing category when foreign keys are enabled.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/shop.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-00.md"
        },
        {
          "title": "A1 selection",
          "question": "Search a fictional product description for a singular bottle as well as plural bottles. Add a negative example.",
          "answer": "Both bottle and bottles should match the intended rule. Decide whether bottleneck belongs before writing a substring condition.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a1.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-01.md"
        },
        {
          "title": "A1 joins",
          "question": "Join orders to their lines. Compare the count of order IDs with the count of distinct IDs.",
          "answer": "An order with three lines repeats its ID three times. Choose the unit of analysis before counting.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a1-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-02.md"
        },
        {
          "title": "A1 arithmetic",
          "question": "Compute a total from two prices of 199 cents and one of 250 cents. Format only at the end.",
          "answer": "The total is 648 cents. If applying fractional discounts, state whether rounding occurs per line or per order.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a1-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-03.md"
        },
        {
          "title": "A2 grouping",
          "question": "Create two customers with the same display name. Give each a different order.",
          "answer": "Two customer IDs must yield two groups. Grouping solely by name merges unrelated customers.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a2.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-04.md"
        },
        {
          "title": "A2 missing values",
          "question": "Compare COUNT(*) and COUNT(product.id) for a category with no products after a left join.",
          "answer": "The first gives one placeholder row. The second gives zero products. SUM of the missing column needs an explicit default.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a2-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-05.md"
        },
        {
          "title": "A2 ranking",
          "question": "Construct two cities tied for the highest number of customers and a third with missing city data.",
          "answer": "Return both leaders if the specification allows ties. Decide whether unknown locations form a separate group.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a2-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-06.md"
        },
        {
          "title": "A3 conflicts",
          "question": "Compare R1(A), W2(A), R2(B), W1(B). Draw an arrow for each conflicting order.",
          "answer": "The operations on A give 1→2. The operations on B give 2→1. A directed cycle prevents conflict serializability.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a3-original.txt",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-07.md"
        },
        {
          "title": "A3 serial orders",
          "question": "Switch the final two operations in the previous schedule and recompute the graph.",
          "answer": "The conflict on B now points from 1 to 2, agreeing with A. A topological ordering gives transaction 1 followed by 2.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a3.txt",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-08.md"
        },
        {
          "title": "University model",
          "question": "Distinguish a course from a section offered in a particular term. Model an enrollment.",
          "answer": "The same catalog number can have several sections. A student and a specific section jointly identify the enrollment.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/model.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-09.md"
        },
        {
          "title": "Constraint review",
          "question": "Test a positive enrollment, a duplicate enrollment and a nonexistent section in independent transactions.",
          "answer": "A valid row succeeds. Uniqueness rejects the duplicate, and a foreign key rejects the missing section. Roll back test data between cases.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/university.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Query practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/practice.md"
        },
        {
          "label": "Final",
          "title": "Transaction schedule review",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/practice.md"
        },
        {
          "label": "Project",
          "title": "University database extension for practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/university_example.sql"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs500-databases",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs500-databases/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202023/CS500"
    },
    {
      "id": "cs530-user-interfaces",
      "term": "Winter 2023",
      "code": "CS 530",
      "title": "Developing User Interfaces",
      "weeks": [
        {
          "title": "Offline preview",
          "question": "Open the rental desk and identify the source of its initial state. Refresh after renting one bike.",
          "answer": "The introductory example starts with three bikes on every load. A server-backed version can persist changes.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-00.md"
        },
        {
          "title": "A0 interaction",
          "question": "Activate a control with the keyboard. Observe both the visible label and keyboard focus.",
          "answer": "A visible response does not guarantee usable keyboard interaction. Track which element receives the next key.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a0",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-01.md"
        },
        {
          "title": "A0 semantics",
          "question": "Review every link and button. Replace any empty navigation action with meaningful text or a real destination.",
          "answer": "A button changes state. A link should provide a destination. An empty link can unexpectedly scroll the page.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a0",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-02.md"
        },
        {
          "title": "A1 catalog",
          "question": "Build a small catalog with name, frame size and availability. Compare two entries with different measurement units.",
          "answer": "Attach the unit to the heading or each value. Bare numbers cannot establish that the frame sizes are comparable.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-03.md"
        },
        {
          "title": "A1 responsive layout",
          "question": "Test the catalog at 320, 390, 768 and 1280 CSS pixels. Check navigation at each width.",
          "answer": "The page should fit the viewport and preserve labels and controls. A collapsed menu needs an accessible toggle.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-04.md"
        },
        {
          "title": "A2 inventory",
          "question": "Starting at three, attempt four rentals and then four returns.",
          "answer": "Expect 2,1,0,0 followed by 1,2,3,3. The final action in each direction must leave the stock unchanged.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-05.md"
        },
        {
          "title": "A2 persistence",
          "question": "Compare state after a page reload between an in-memory interface and a database-backed version.",
          "answer": "Local variables reset when the page reloads. Stored quantities should be loaded again from the authoritative source.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-06.md"
        },
        {
          "title": "A2 concurrency",
          "question": "Two clients see one bike left. Sketch how the server can guarantee only one success.",
          "answer": "Use an atomic conditional decrement where stock is positive. The affected-row count distinguishes the winner from the stale request.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-07.md"
        },
        {
          "title": "Evaluation protocol",
          "question": "Ask a tester to rent and return a bike without naming the button. Define success in advance.",
          "answer": "The task ends when the original count is restored. Observe errors, focus changes and completion time without coaching.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-08.md"
        },
        {
          "title": "Project review",
          "question": "Inspect the controls at zero stock using the keyboard. Observe where focus goes after the last available rental.",
          "answer": "The current button remains reachable. The unavailable state is conveyed programmatically and the handler must refuse the action.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-09.md"
        },
        {
          "title": "Final reflection",
          "question": "Separate a finding from a prediction. Identify one behavior that still needs a real device test.",
          "answer": "A headless browser can measure overflow. It cannot establish a participant’s comfort or the quality of a specific screen reader’s announcements.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Interface practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md"
        },
        {
          "label": "Final",
          "title": "Rental flow review",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2"
        },
        {
          "label": "Project",
          "title": "Reconstructed evaluation and rental application",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202023/CS530"
    },
    {
      "id": "cs543-operating-systems",
      "term": "Winter 2023",
      "code": "CS 543",
      "title": "Operating Systems",
      "weeks": [
        {
          "title": "Build targets",
          "question": "Draw separate paths for a hosted interpreter and a bootable PC kernel. Identify where the keyboard driver belongs.",
          "answer": "A1–A3 use the hosted interpreter. Keyboard and mirrored storage belong to the standalone A4–A5 kernel.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/integration",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-00.md"
        },
        {
          "title": "A1 build time",
          "question": "Convert 90,061 seconds since an epoch to a UTC time of day by taking the remainder modulo 86,400.",
          "answer": "The remainder is 3,661 seconds or 01:01:01. A build timestamp is distinct from a process start time.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-01.md"
        },
        {
          "title": "A2 scheduling",
          "question": "Grow a time slice by half, rounding the increment upward. Start at one and apply a ceiling of 9,000.",
          "answer": "The first values are 1, 2, 3, 5, 8. Rounding downward leaves one unchanged. Enforce the cap after growth.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-02.md"
        },
        {
          "title": "Problem set 1",
          "question": "Model two workers taking locks X and Y in opposite orders. Can rejecting the last request alone clear a deadlock?",
          "answer": "No. Each may still hold the lock needed by the other. Use a consistent acquisition order or release resources on rollback.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-03.md"
        },
        {
          "title": "A3 allocation",
          "question": "Remove the indexed block from a ring of three free blocks of equal size.",
          "answer": "Advance the index to another member. When the final block leaves, clear the slot. Check both the ring and its parent tree.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-04.md"
        },
        {
          "title": "Midterm review",
          "question": "Represent a compare-and-swap that observes 3, expects 2 and proposes 7.",
          "answer": "The memory stays 3 on failure. Keep the observed value available so the caller can decide whether to retry.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-05.md"
        },
        {
          "title": "Problem set 2",
          "question": "Estimate average rotational delay for 3,600 and 10,000 revolutions per minute.",
          "answer": "Half a revolution takes 30,000 divided by RPM milliseconds. The respective delays are 8.33 and 3 milliseconds before seek or transfer.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-06.md"
        },
        {
          "title": "A4 keyboard",
          "question": "Type asdf with one keyboard layout, toggle to Dvorak and type the same physical keys. Toggle back.",
          "answer": "The Dvorak mapping produces aoeu. Verify uppercase separately and ensure the second toggle restores asdf.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-07.md"
        },
        {
          "title": "A5 mirrored storage",
          "question": "Trace a successful bind followed by a duplicate-path bind. Decide what the next read should use.",
          "answer": "Reject the second request and keep the last valid pair. Two different names may still refer to one file.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-08.md"
        },
        {
          "title": "A5 project",
          "question": "Consider a failed second write after a successful first write. Explain what the reader could observe.",
          "answer": "The files can diverge. Path lifetime checks prevent stale references but cannot provide crash recovery. A recovery protocol needs durable state.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/integration",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-09.md"
        },
        {
          "title": "Final controller",
          "question": "Calculate how many sectors a two-byte read at offset 511 requires when sectors contain 512 bytes.",
          "answer": "The read covers offsets 511 and 512 in two sectors. A zero-byte read needs no transfer. Test the final byte of the disk separately.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Worked operating systems topics",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md"
        },
        {
          "label": "Final",
          "title": "Controller model and worked final topics",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/exam_controller.c"
        },
        {
          "label": "Project",
          "title": "A5 mirrored storage. No distinct capstone located.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A5"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202023/CS543"
    },
    {
      "id": "cs583-computer-vision",
      "term": "Spring 2023",
      "code": "CS 583",
      "title": "Introduction to Computer Vision",
      "weeks": [
        {
          "title": "Image conventions",
          "question": "Write down array dimensions, color channel order, coordinate origin and numeric range before processing an image.",
          "answer": "A pixel at row r and column c has Cartesian coordinates (c,r) under a matching origin. Convert indexing conventions explicitly.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/coursework/README.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-00.md"
        },
        {
          "title": "HW1 intensity",
          "question": "Compare thresholding an 8-bit image at 128 with thresholding a normalized image.",
          "answer": "Use 128/255 for the same cutoff after normalization. State whether equality belongs to the foreground.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-01.md"
        },
        {
          "title": "HW1 color",
          "question": "Shift hue by 50 degrees in normalized HSV. Test a starting angle of 340 degrees.",
          "answer": "Add 50/360 and wrap modulo one. The resulting angle is 30 degrees. Compare saturation and value separately.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-02.md"
        },
        {
          "title": "HW2 smoothing",
          "question": "Apply a normalized Gaussian to a constant patch, then compute the interior Sobel response.",
          "answer": "The constant interior stays constant, so its gradient should vanish. Border padding can introduce artificial responses at the edges.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-03.md"
        },
        {
          "title": "HW2 edges",
          "question": "Place weak responses next to a strong edge and add a disconnected weak pixel. Run hysteresis.",
          "answer": "Connected weak responses survive. The isolated weak response should disappear. Repeat with a chain longer than one pixel.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-04.md"
        },
        {
          "title": "HW3 Hough voting",
          "question": "Generate a line and a circle of known geometry. Compare a detected peak with its known parameters.",
          "answer": "Compare circles by center and radius. For lines, account for the equivalence of opposite normals with opposite signed distances.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-05.md"
        },
        {
          "title": "HW4 dynamic programming",
          "question": "For the energy rows [5,1,6], [1,9,2], [9,2,7], [6,8,1], find the cheapest connected vertical path.",
          "answer": "One-based columns 2,1,2,3 give cost 5. Confirm by enumerating all legal paths on the tiny array.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-06.md"
        },
        {
          "title": "HW4 video",
          "question": "Remove one seam per iteration and emit a frame before each removal. Stop at one remaining column.",
          "answer": "A 1,600-column input produces 1,599 frames. A 926-column input produces 925. Pad the display frame independently of the working image.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-07.md"
        },
        {
          "title": "HW5 classification",
          "question": "Compare grayscale and gradient histograms using the same training and validation image lists.",
          "answer": "The local car checks yielded 65.43% and 92.86% respectively. Keep these historical measurements distinct from results on generated samples.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-08.md"
        },
        {
          "title": "HW5 clustering",
          "question": "Test a graph partition after reversing the sign of the splitting eigenvector.",
          "answer": "Cluster names can swap without changing membership. Compare pairs assigned together rather than the literal numeric labels.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-09.md"
        },
        {
          "title": "Final project",
          "question": "Order four page corners, rectify to a rectangle and map the output back to the source. Compare two border detectors.",
          "answer": "Small projection error verifies the geometry. It does not prove that the chosen corners correspond to the physical page. Inspect both the outline and the rectified result.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/Final%20Project%20CV583",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-10.md"
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Detection practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/coursework/Guides/ASSESSMENTS.md"
        },
        {
          "label": "Final",
          "title": "Final project. No separate written exam located",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/Final%20Project%20CV583"
        },
        {
          "label": "Project",
          "title": "Two-page rectification and border-selection experiments",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/Final%20Project%20CV583"
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202023/CS583"
    }
  ],
  "downloads": [
    {
      "name": "01-cs510-corpus.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/01-cs510-corpus.zip",
      "count": "141,064",
      "title": "Movie reviews and training, validation and test splits"
    },
    {
      "name": "02-info608-video.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/02-info608-video.zip",
      "count": "2",
      "title": "Usability study recording and reconstructed summary"
    },
    {
      "name": "04-dsci521-data.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/04-dsci521-data.zip",
      "count": "1,640",
      "title": "Assignment and project inputs including nyt.csv, hotel reviews and emotion data"
    },
    {
      "name": "04-dsci521-video.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/04-dsci521-video.zip",
      "count": "1",
      "title": "Emotion detection presentation"
    },
    {
      "name": "05-cs543-inferno.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/05-cs543-inferno.zip",
      "count": "2",
      "title": "Inferno boot disk and root image for the emulator"
    },
    {
      "name": "05-cs543-video.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/05-cs543-video.zip",
      "count": "1",
      "title": "A5 demonstration"
    },
    {
      "name": "06-cs583-images.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/06-cs583-images.zip",
      "count": "1,328",
      "title": "Car image collection"
    },
    {
      "name": "06-cs583-video.zip",
      "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/06-cs583-video.zip",
      "count": "5",
      "title": "Seam removal and MATLAB and Octave output"
    }
  ]
};
