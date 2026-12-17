const catalog = {
  "repo": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics",
  "courses": [
    {
      "originals": [
        "AI Rubix Cube/Part 1/RubiksCube.py",
        "AI Rubix Cube/Part 1/run.sh",
        "AI Rubix Cube/Part 2/Cube.py",
        "AI Rubix Cube/Part 2/RubiksCube.py",
        "AI Rubix Cube/Part 2/Solutions.py",
        "AI Rubix Cube/Part 2/run.sh",
        "AI Rubix Cube/test_cube.py",
        "ASSESSMENTS.md",
        "Assignment 1/A1 jerin.jpg",
        "Assignment 1/A1-review.md",
        "COURSEWORK.md",
        "Othello/Othello_Code/agent.py",
        "Othello/Othello_Code/check_tk.py",
        "Othello/Othello_Code/game.py",
        "Othello/Othello_Code/main.py",
        "Othello/Othello_Code/othello.py",
        "Othello/Othello_Code/rules.py",
        "Othello/Othello_Code/run.sh",
        "Othello/Othello_Code/test_othello.py",
        "README.md",
        "SentimentAnalysis/bayes_template.py",
        "SentimentAnalysis/best_classifier.py",
        "SentimentAnalysis/check_corpus.py",
        "SentimentAnalysis/check_holdout.py",
        "SentimentAnalysis/evaluate.py",
        "SentimentAnalysis/negative.p",
        "SentimentAnalysis/negative_best.p",
        "SentimentAnalysis/positive.p",
        "SentimentAnalysis/positive_best.p",
        "SentimentAnalysis/review_metrics.py",
        "SentimentAnalysis/run.sh",
        "SentimentAnalysis/test_models.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/README.md",
        "coursework/cube/Part 1/RubiksCube.py",
        "coursework/cube/Part 1/run.sh",
        "coursework/cube/Part 2/Cube.py",
        "coursework/cube/Part 2/RubiksCube.py",
        "coursework/cube/Part 2/Solutions.py",
        "coursework/cube/Part 2/run.sh",
        "coursework/cube/test_cube.py",
        "coursework/othello/agent.py",
        "coursework/othello/game.py",
        "coursework/othello/main.py",
        "coursework/othello/rules.py",
        "coursework/othello/run.sh",
        "coursework/othello/test_othello.py",
        "coursework/practice.md",
        "coursework/project.md",
        "coursework/reviews/bayes_template.py",
        "coursework/reviews/best_classifier.py",
        "coursework/reviews/check_corpus.py",
        "coursework/reviews/check_holdout.py",
        "coursework/reviews/demo.py",
        "coursework/reviews/evaluate.py",
        "coursework/reviews/review_metrics.py",
        "coursework/reviews/run.sh",
        "coursework/reviews/test_models.py",
        "coursework/verify.py",
        "coursework/watson.md",
        "sentiment.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [
        "01-cs510-corpus.zip"
      ],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-00.md",
          "related": [
            10
          ],
          "packages": []
        },
        {
          "title": "A1 reasoning",
          "question": "Decide whether a deterministic action makes a partially observed world fully observable.",
          "answer": "No. Two unseen dirt configurations can produce the same observation after the same move.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/watson.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-01.md",
          "related": [
            8,
            9
          ],
          "packages": []
        },
        {
          "title": "Cube notation",
          "question": "Write a sequence that undoes R U F. Apply the moves on a copy of the starting state.",
          "answer": "Undo F, U and R in reverse order. Undoing in the original order generally changes the result.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/cube",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-02.md",
          "related": [
            0,
            1
          ],
          "packages": []
        },
        {
          "title": "Move invariants",
          "question": "Test four repetitions of each face turn and count stickers by color after each move.",
          "answer": "Each fourth turn restores the initial state. Color counts are necessary invariants but do not establish reachability.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/cube",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-03.md",
          "related": [
            0,
            1
          ],
          "packages": []
        },
        {
          "title": "Breadth-first search",
          "question": "Mark states when enqueuing. Compare the number of generated successors for R U F R with a search that revisits states.",
          "answer": "The reviewed run fell from 46,655 to 5,440 generated successors. Compare path length too, because less work alone does not prove correctness.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/cube",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-04.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Search review",
          "question": "Compare a shortest solution with the inverse of the scramble R R′ U.",
          "answer": "A single inverse U suffices. Reversing the full scramble works but wastes two moves.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-05.md",
          "related": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ],
          "packages": []
        },
        {
          "title": "Legal moves",
          "question": "Sketch a row with a friendly disk, two opponent disks and an empty square. Play at the empty end.",
          "answer": "Both opponents flip. With no friendly disk closing the row, that direction contributes nothing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/othello",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-06.md",
          "related": [
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18
          ],
          "packages": []
        },
        {
          "title": "Adversarial choice",
          "question": "For two legal moves, estimate opponent replies scored [2,9] and [4,5] from your perspective.",
          "answer": "The two worst replies are 2 and 4. A depth-two minimax player picks the second move.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/othello",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-07.md",
          "related": [
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18
          ],
          "packages": []
        },
        {
          "title": "Text classification",
          "question": "Score warm and not warm with the introductory classifier. Explain their identical results.",
          "answer": "A bag of words loses order. The unseen word adds zero log odds here because both sides have equal totals.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/reviews",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-08.md",
          "related": [
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": [
            "01-cs510-corpus.zip"
          ]
        },
        {
          "title": "Holdout hygiene",
          "question": "Compare a review split before and after removing exact matches to training and validation text.",
          "answer": "The local test retained 12,551 of 12,720 reviews. Report the denominator and never treat a removed duplicate as a prediction.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework/reviews",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-09.md",
          "related": [
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": [
            "01-cs510-corpus.zip"
          ]
        },
        {
          "title": "Evaluation",
          "question": "With 8 true positives, 2 false positives and 4 false negatives, compute precision, recall and F1.",
          "answer": "Precision is 0.8, recall is 2/3 and F1 is 8/11. Accuracy also needs the true negatives.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/weeks/week-10.md",
          "related": [
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": [
            "01-cs510-corpus.zip"
          ]
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Practice questions on search and classification",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md",
          "related": [
            7
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Practice review of model evaluation",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/practice.md",
          "related": [
            7
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Cube search, board evaluation and sentiment programs. No distinct final project identified.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs510-artificial-intelligence/coursework/project.md",
          "related": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": [
            "01-cs510-corpus.zip"
          ]
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs510-artificial-intelligence/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/AI"
    },
    {
      "originals": [
        "COOP500 syllabus 202115.docx",
        "COURSEWORK.md",
        "Career materials/ASSIGNMENTS.md",
        "Career materials/resume.html",
        "Career materials/resume.pdf",
        "README.md"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/README.md",
        "coursework/application.md",
        "coursework/interview.md",
        "coursework/introduction.txt",
        "coursework/profile.md",
        "coursework/resume-template.md",
        "coursework/verify.py",
        "example.txt",
        "pitch.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-00.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "Baseline survey",
          "question": "Write a private baseline for one skill and identify the evidence you would collect over the term.",
          "answer": "A count of successful mock interviews is observable. No historical survey response is needed.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/profile.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-01.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "Role selection",
          "question": "Compare two fictional roles by language, user contact and testing responsibility.",
          "answer": "A useful comparison identifies a missing skill and a way to demonstrate it, without inventing experience.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-02.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Résumé structure",
          "question": "Arrange education, skills and one project so the most relevant evidence appears first.",
          "answer": "A reader should be able to locate a concrete contribution without decoding the course number.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-03.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Project bullets",
          "question": "Rewrite “worked on tests” using a failure, your change and a repeatable check.",
          "answer": "For example, “Reproduced a duplicate rental and added an inventory-boundary test.” Use only facts you can defend.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-04.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Résumé review",
          "question": "Read the document as plain text and check heading order, broken links and dates.",
          "answer": "The section order should survive text extraction. Remove any unverified metrics before sharing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-05.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Assignment 1",
          "question": "Choose one requirement from a job description and draft a paragraph linking it to a project.",
          "answer": "For a testing role, describe the boundary case, the failing behavior and how you verified the repair.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-06.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Assignment 2",
          "question": "Time the sample introduction, then rehearse it with two natural pauses.",
          "answer": "The 62-word draft takes about 26.6 seconds at 140 words per minute. The recording or stopwatch decides the real duration.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/introduction.txt",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-07.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Interview",
          "question": "Explain a debugging decision in four parts. Separate what your team did from your own action.",
          "answer": "Describe a situation, task, action and result. Name the observable behavior that changed.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/interview.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-08.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Assignment 3",
          "question": "Prepare an offline headline and a short summary for a professional profile.",
          "answer": "Use a role, a technical interest and one traceable example. Keep contact details out of the shared exercise.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/profile.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-09.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "title": "Portfolio review",
          "question": "Ask a peer which claim was hardest to verify. Replace it with a clearer example.",
          "answer": "The local schedule lists optional support here. Keep a revision log instead of treating this as an exam.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/interview.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/weeks/week-10.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Résumé review in place of a midterm",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/resume-template.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Professional profile review. No scheduled final",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/profile.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Application portfolio with a letter, introduction and interview practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/coop500-career-development/coursework/application.md",
          "related": [
            2,
            3,
            4
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/coop500-career-development",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/coop500-career-development/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/CO-OP"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Induction and Recurrence Equations(1).pptx",
        "Practice/PRACTICE.md",
        "Practice/check_recitation.py",
        "Practice/practice_project.py",
        "Practice/test_practice.py",
        "README.md"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "check_recitation.py",
        "coursework/README.md",
        "coursework/notes.md",
        "coursework/practice.md",
        "coursework/verify.py",
        "practice_project.py",
        "test_practice.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-00.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "Communication rules",
          "question": "Can calls (1,2) and (2,3) share one synchronous round?",
          "answer": "No. Server two would participate twice. Consecutive calls and simultaneous calls have different semantics.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-01.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Recitation",
          "question": "Trace (1,2), (3,4), (1,3), (2,4) on four servers.",
          "answer": "After the first two calls, each pair knows two facts. The next two exchange disjoint pairs of knowledge.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-02.md",
          "related": [
            1
          ],
          "packages": []
        },
        {
          "title": "Induction",
          "question": "For five servers, first call (4,5), run the four-server schedule, then call (4,5) again.",
          "answer": "The initial call introduces fact five to the smaller problem. The last call brings the entire union back to server five.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-03.md",
          "related": [
            1
          ],
          "packages": []
        },
        {
          "title": "Call counts",
          "question": "Solve C(n) = C(n−1) + 2 for C(4) = 4.",
          "answer": "C(n) = 2n−4 for n at least four. Verify 6 calls at n=5 and 12 at n=8.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-04.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Recurrence review",
          "question": "Expand T(n) = 2T(n/2) + 8n with T(1) = 1 for powers of two.",
          "answer": "Every internal level costs 8n and the leaves cost n. The result is n + 8n log₂ n.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-05.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Uneven growth",
          "question": "Compare 3T(n/2) + n log n with 3T(n/2) + 2n².",
          "answer": "The first grows as n to the power log₂ 3. The quadratic toll dominates the second.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-06.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Parallel rounds",
          "question": "Build three disjoint pairing rounds for eight servers using bit flips 1, 2 and 4 on zero-based IDs.",
          "answer": "After each round the known group doubles. Each unordered pair must be emitted only once.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-07.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Exact search",
          "question": "Encode each server’s known facts as bits. Try a breadth-first search with three servers.",
          "answer": "The first complete state appears after three calls. Avoid transitions that add no facts.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-08.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Overlapping knowledge",
          "question": "Repeat a five-server trace with duplicate initial facts and an empty set.",
          "answer": "The invariant is union of initial facts. The final set need not have five elements.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-09.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Project comparison",
          "question": "Compare total calls with synchronous rounds at 16 servers and justify your choice of objective.",
          "answer": "The recursive schedule uses 28 calls in 26 rounds. Doubling uses 32 calls in four rounds.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/weeks/week-10.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Recurrence practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Proof and complexity practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/coursework/practice.md",
          "related": [
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Server exchange simulation created for study",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/cs521-recursion/practice_project.py",
          "related": [
            4
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs521-recursion",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/cs521-recursion/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/DS"
    },
    {
      "originals": [
        "A1-student-mangesh-raut/A1-UML.png",
        "A1-student-mangesh-raut/Alphabetizer.java",
        "A1-student-mangesh-raut/CircularShifter.java",
        "A1-student-mangesh-raut/Input.java",
        "A1-student-mangesh-raut/MasterControl.java",
        "A1-student-mangesh-raut/Output.java",
        "A2-student-mangesh-raut/A2-uml.png",
        "A2-student-mangesh-raut/Alphabetizer.java",
        "A2-student-mangesh-raut/CircularShifter.java",
        "A2-student-mangesh-raut/Input.java",
        "A2-student-mangesh-raut/MasterControl.java",
        "A2-student-mangesh-raut/Observer.java",
        "A2-student-mangesh-raut/Output.java",
        "A2-student-mangesh-raut/Subject.java",
        "A3-student-mangesh-raut/Alphabetizer.java",
        "A3-student-mangesh-raut/CircularShifter.java",
        "A3-student-mangesh-raut/Input.java",
        "A3-student-mangesh-raut/MasterControl.java",
        "A3-student-mangesh-raut/Message.java",
        "A3-student-mangesh-raut/Observer.java",
        "A3-student-mangesh-raut/Output.java",
        "A3-student-mangesh-raut/Subject.java",
        "A4-student-mangesh-raut/Alphabetizer.java",
        "A4-student-mangesh-raut/CircularShifter.java",
        "A4-student-mangesh-raut/Colleague.java",
        "A4-student-mangesh-raut/Input.java",
        "A4-student-mangesh-raut/MasterControl.java",
        "A4-student-mangesh-raut/Mediator.java",
        "A4-student-mangesh-raut/MediatorMasterControl.java",
        "A4-student-mangesh-raut/Output.java",
        "A5-student-mangesh-raut/Alphabetizer.java",
        "A5-student-mangesh-raut/CircularShifter.java",
        "A5-student-mangesh-raut/Filter.java",
        "A5-student-mangesh-raut/Input.java",
        "A5-student-mangesh-raut/MasterControl.java",
        "A5-student-mangesh-raut/Output.java",
        "A5-student-mangesh-raut/Pipe.java",
        "A6-student-mangesh-raut/Alphabetizer.java",
        "A6-student-mangesh-raut/CircularShifter.java",
        "A6-student-mangesh-raut/Filter.java",
        "A6-student-mangesh-raut/Input.java",
        "A6-student-mangesh-raut/MasterControl.java",
        "A6-student-mangesh-raut/Output.java",
        "A6-student-mangesh-raut/Pipe.java",
        "A6-student-mangesh-raut/PipeList.java",
        "A6-student-mangesh-raut/PipeQueue.java",
        "A7-student-mangesh-raut/Addition.java",
        "A7-student-mangesh-raut/Component.java",
        "A7-student-mangesh-raut/Number.java",
        "A7-student-mangesh-raut/Subtraction.java",
        "A8-student-mangesh-raut/Addition.java",
        "A8-student-mangesh-raut/CalculatorVisitor.java",
        "A8-student-mangesh-raut/Component.java",
        "A8-student-mangesh-raut/Composite.java",
        "A8-student-mangesh-raut/Number.java",
        "A8-student-mangesh-raut/Subtraction.java",
        "A8-student-mangesh-raut/Visitor.java",
        "A8-student-mangesh-raut/a8.png",
        "COURSEWORK.md",
        "Crime Investigation System + Database + Jar Files/.github/ISSUE_TEMPLATE/bug_report.md",
        "Crime Investigation System + Database + Jar Files/.github/ISSUE_TEMPLATE/config.yml",
        "Crime Investigation System + Database + Jar Files/.github/ISSUE_TEMPLATE/feature_request.md",
        "Crime Investigation System + Database + Jar Files/.github/pull_request_template.md",
        "Crime Investigation System + Database + Jar Files/.github/workflows/java-ci.yml",
        "Crime Investigation System + Database + Jar Files/.gitignore",
        "Crime Investigation System + Database + Jar Files/CODE_OF_CONDUCT.md",
        "Crime Investigation System + Database + Jar Files/CONTRIBUTING.md",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.classpath",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.project",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.settings/org.eclipse.jdt.core.prefs",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.vscode/launch.json",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/about.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/case.png",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/contact-us.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/fir.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/officer-logo.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/police.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/welcome.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/CrimeDB_Functions.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/PrinterTask.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AboutUS.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AdminContact.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CaseDisplay.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CriminalDisplay.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/FIRdisplay.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/FormValidator.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Home.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/NewOfficerRegistration.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerCriminals.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerHome.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officercase.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officerlogin.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/StationLogin.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/about.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/case.png",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/contact-us.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/fir.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/officer-logo.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/police.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/welcome.jpg",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/org/eclipse/wb/swing/FocusTraversalOnArray.java",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.rcp.wbp-palette.xml",
        "Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.swing.wbp-palette.xml",
        "Crime Investigation System + Database + Jar Files/Database/crimeinvestigations.sql",
        "Crime Investigation System + Database + Jar Files/GITHUB_REPO_SETUP.md",
        "Crime Investigation System + Database + Jar Files/Jar File/mysql-connector-java-8.0.11.jar",
        "Crime Investigation System + Database + Jar Files/LICENSE",
        "Crime Investigation System + Database + Jar Files/README.md",
        "Crime Investigation System + Database + Jar Files/SECURITY.md",
        "Crime Investigation System + Database + Jar Files/VALIDATION_2026.md",
        "Crime Investigation System + Database + Jar Files/client-network-project/Client/Client.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Client/client.png",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/Alphabetizer.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/CircularShifter.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/Input.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/MasterControl.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/Observer.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/Server.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/ServerConfig.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/ServerPipelineSelfTest.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/Subject.java",
        "Crime Investigation System + Database + Jar Files/client-network-project/Server/server.png",
        "Crime Investigation System + Database + Jar Files/scripts/verify.sh",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/.gitignore",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.classpath",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.project",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.settings/org.eclipse.jdt.core.prefs",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.vscode/launch.json",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/about.jpg",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/case.png",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/contact-us.jpg",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/fir.jpg",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/officer-logo.jpg",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/police.jpg",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/welcome.jpg",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/CrimeDB_Functions.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/PrinterTask.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AboutUS.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AdminContact.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CaseDisplay.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CriminalDisplay.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/FIRdisplay.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Home.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/NewOfficerRegistration.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerCriminals.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerHome.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officercase.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officerlogin.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/StationLogin.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/org/eclipse/wb/swing/FocusTraversalOnArray.java",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.rcp.wbp-palette.xml",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.swing.wbp-palette.xml",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Database/crimeinvestigations.sql",
        "Crime Investigation System/Crime Investigation System + Database + Jar Files/Jar File/mysql-connector-java-8.0.11.jar",
        "Patches/final-disconnect.patch",
        "Patches/final-observer.patch",
        "Patches/indexing.patch",
        "Patches/output-errors.patch",
        "README.md",
        "check_archived_inputs.py",
        "check_coursework.py",
        "final-assignment-student-mangesh-raut/Client/Client.java",
        "final-assignment-student-mangesh-raut/Client/client.png",
        "final-assignment-student-mangesh-raut/Server/Alphabetizer.java",
        "final-assignment-student-mangesh-raut/Server/CircularShifter.java",
        "final-assignment-student-mangesh-raut/Server/Input.java",
        "final-assignment-student-mangesh-raut/Server/MasterControl.java",
        "final-assignment-student-mangesh-raut/Server/Observer.java",
        "final-assignment-student-mangesh-raut/Server/Server.java",
        "final-assignment-student-mangesh-raut/Server/Subject.java",
        "final-assignment-student-mangesh-raut/Server/server.png",
        "practice/MidtermPractice.java",
        "practice/ObserverCheck.java",
        "practice/PipeCheck.java",
        "practice/SessionCheck.java",
        "practice/TreeCheck.java",
        "swing-check/README.md",
        "swing-check/SwingCheck.java",
        "swing-check/legacy.patch",
        "swing-check/photo.patch",
        "swing-check/verify.py"
      ],
      "study": [
        "Alphabetizer.java",
        "CircularShifter.java",
        "FILES.md",
        "IndexDemo.java",
        "Message.java",
        "Observer.java",
        "README.md",
        "Subject.java",
        "coursework/A1/A1-UML.png",
        "coursework/A1/Alphabetizer.java",
        "coursework/A1/CircularShifter.java",
        "coursework/A1/Input.java",
        "coursework/A1/MasterControl.java",
        "coursework/A1/Output.java",
        "coursework/A2/A2-uml.png",
        "coursework/A2/Alphabetizer.java",
        "coursework/A2/CircularShifter.java",
        "coursework/A2/Input.java",
        "coursework/A2/MasterControl.java",
        "coursework/A2/Observer.java",
        "coursework/A2/Output.java",
        "coursework/A2/Subject.java",
        "coursework/A3/Alphabetizer.java",
        "coursework/A3/CircularShifter.java",
        "coursework/A3/Input.java",
        "coursework/A3/MasterControl.java",
        "coursework/A3/Message.java",
        "coursework/A3/Observer.java",
        "coursework/A3/Output.java",
        "coursework/A3/Subject.java",
        "coursework/A4/Alphabetizer.java",
        "coursework/A4/CircularShifter.java",
        "coursework/A4/Colleague.java",
        "coursework/A4/Input.java",
        "coursework/A4/MasterControl.java",
        "coursework/A4/Mediator.java",
        "coursework/A4/MediatorMasterControl.java",
        "coursework/A4/Output.java",
        "coursework/A5/Alphabetizer.java",
        "coursework/A5/CircularShifter.java",
        "coursework/A5/Filter.java",
        "coursework/A5/Input.java",
        "coursework/A5/MasterControl.java",
        "coursework/A5/Output.java",
        "coursework/A5/Pipe.java",
        "coursework/A6/Alphabetizer.java",
        "coursework/A6/CircularShifter.java",
        "coursework/A6/Filter.java",
        "coursework/A6/Input.java",
        "coursework/A6/MasterControl.java",
        "coursework/A6/Output.java",
        "coursework/A6/Pipe.java",
        "coursework/A6/PipeList.java",
        "coursework/A6/PipeQueue.java",
        "coursework/A7/Addition.java",
        "coursework/A7/Component.java",
        "coursework/A7/Number.java",
        "coursework/A7/Subtraction.java",
        "coursework/A8/Addition.java",
        "coursework/A8/CalculatorVisitor.java",
        "coursework/A8/Component.java",
        "coursework/A8/Composite.java",
        "coursework/A8/Number.java",
        "coursework/A8/Subtraction.java",
        "coursework/A8/Visitor.java",
        "coursework/A8/a8.png",
        "coursework/README.md",
        "coursework/final/Client/Client.java",
        "coursework/final/Client/client.png",
        "coursework/final/Server/Alphabetizer.java",
        "coursework/final/Server/CircularShifter.java",
        "coursework/final/Server/Input.java",
        "coursework/final/Server/MasterControl.java",
        "coursework/final/Server/Observer.java",
        "coursework/final/Server/Server.java",
        "coursework/final/Server/Subject.java",
        "coursework/final/Server/server.png",
        "coursework/practice/MidtermPractice.java",
        "coursework/practice/ObserverCheck.java",
        "coursework/practice/PipeCheck.java",
        "coursework/practice/SessionCheck.java",
        "coursework/practice/TreeCheck.java",
        "coursework/project/PhotoCheck.java",
        "coursework/verify.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-00.md",
          "related": [
            58
          ],
          "packages": []
        },
        {
          "title": "A1 decomposition",
          "question": "Write down the input, rotation, sort and output boundaries. Test a blank line.",
          "answer": "A blank line contributes no rotations. Keep it distinct from the end-of-stream signal.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-01.md",
          "related": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "A2 observers",
          "question": "Attach a second listener to collect messages and compare the two delivery sequences.",
          "answer": "Both should see the same rotations in the same delivery order even if final output is sorted later.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-02.md",
          "related": [
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13
          ],
          "packages": []
        },
        {
          "title": "A3 messages",
          "question": "Remove a listener during its first notification and keep another active.",
          "answer": "Iterating a snapshot lets the first listener unsubscribe without skipping the second or invalidating the traversal.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-03.md",
          "related": [
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21
          ],
          "packages": []
        },
        {
          "title": "A4 mediator",
          "question": "Route lines through a coordinator and count how many components must learn about a new output destination.",
          "answer": "Only the routing policy should change. Requiring every producer to name the destination defeats the separation.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-04.md",
          "related": [
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29
          ],
          "packages": []
        },
        {
          "title": "A5 pipe filters",
          "question": "Send two lines, then an explicit finish event through a queue. Trace when sorted output becomes available.",
          "answer": "A global sort buffers the input until completion. An empty queue alone cannot establish that no more input will arrive.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-05.md",
          "related": [
            30,
            31,
            32,
            33,
            34,
            35,
            36
          ],
          "packages": []
        },
        {
          "title": "A6 replaceable storage",
          "question": "Compare list and queue adapters on repeated mixed-case keys.",
          "answer": "Both should implement the same ordering and duplicate policy. An insertion-order list alone does not sort.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-06.md",
          "related": [
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45
          ],
          "packages": []
        },
        {
          "title": "A7 expression tree",
          "question": "Construct the tree for (6 + 4) − 2 and write its postorder traversal.",
          "answer": "The order is 6, 4, +, 2, −. Subtraction must retain its left and right operands.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-07.md",
          "related": [
            46,
            47,
            48,
            49
          ],
          "packages": []
        },
        {
          "title": "A8 visitor",
          "question": "Add a second visitor that prints parentheses instead of evaluating the tree.",
          "answer": "The same structure yields 8 for evaluation and ((6+4)-2) for formatting.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/A8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-08.md",
          "related": [
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57
          ],
          "packages": []
        },
        {
          "title": "Final protocol",
          "question": "Run two independent indexing requests. Close a test connection before the end marker.",
          "answer": "A partial reply must fail visibly. The second request must not include rotations from the first.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-09.md",
          "related": [
            161,
            162,
            163,
            164,
            165,
            166,
            167,
            168,
            169,
            170
          ],
          "packages": []
        },
        {
          "title": "Project review",
          "question": "Design a synthetic record search and cancellation test for the desktop project.",
          "answer": "Record counts and selected IDs should be identical before and after cancellation. Use fake records only.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/project",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/weeks/week-10.md",
          "related": [
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83,
            84,
            85,
            86,
            87,
            88,
            89,
            90,
            91,
            92,
            93,
            94,
            95,
            96,
            97,
            98,
            99,
            100,
            101,
            102,
            103,
            104,
            105,
            106,
            107,
            108,
            109,
            110,
            111,
            112,
            113,
            114,
            115,
            116,
            117,
            118,
            119,
            120,
            121,
            122,
            176,
            177,
            178,
            179,
            180
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Observer practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/01-fall-2021/se575-software-design/coursework/practice/MidtermPractice.java",
          "related": [
            171
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Final client and server assignment",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/final",
          "related": [
            161,
            162,
            163,
            164,
            165,
            166,
            167,
            168,
            169,
            170
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Swing and database project with a photo handling exercise",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework/project",
          "related": [
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83,
            84,
            85,
            86,
            87,
            88,
            89,
            90,
            91,
            92,
            93,
            94,
            95,
            96,
            97,
            98,
            99,
            100,
            101,
            102,
            103,
            104,
            105,
            106,
            107,
            108,
            109,
            110,
            111,
            112,
            113,
            114,
            115,
            116,
            117,
            118,
            119,
            120,
            121,
            122,
            123,
            124,
            125,
            126,
            127,
            128,
            129,
            130,
            131,
            132,
            133,
            134,
            135,
            136,
            137,
            138,
            139,
            140,
            141,
            142,
            143,
            144,
            145,
            146,
            147,
            148,
            149,
            150,
            151,
            152,
            153,
            176,
            177,
            178,
            179,
            180
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/01-fall-2021/se575-software-design/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Fall%202021/SD"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Check.java",
        "LargeSort.java",
        "Papers/502 research paper 1.pdf",
        "Papers/502 research paper 2.pdf",
        "README.md",
        "practice/Practice.java",
        "practice/README.md",
        "student_homework10/Heap.java",
        "student_homework10/heapSort.java",
        "student_homework10/results.xlsx",
        "student_homework3/question1.txt",
        "student_homework3/question2.txt",
        "student_homework3/question3.txt",
        "student_homework3/question4.txt",
        "student_homework4/question1.txt",
        "student_homework4/question2.txt",
        "student_homework4/question3.txt",
        "student_homework4/question4.txt",
        "student_homework5/exponentTimings.java",
        "student_homework5/exponentTimings1.java",
        "student_homework5/student_analysis.txt",
        "student_homework6/bsearch.java",
        "student_homework6/hw6_reflect.txt",
        "student_homework6/lsearch.java",
        "student_homework7/bubbleSort.java",
        "student_homework7/insertionSort.java",
        "student_homework7/mergeSort.java",
        "student_homework7/quicksort.java",
        "student_homework7/results.xlsx",
        "student_homework8/Josephus.java",
        "student_homework8/Queue.java",
        "student_homework8/queueTests.java",
        "student_homework9/BST.java",
        "student_homework9/BSTTester.java",
        "student_homework9/Node.java",
        "student_homework9/analysis.docx",
        "verify.py"
      ],
      "study": [
        "FILES.md",
        "Josephus.java",
        "README.md",
        "coursework/Check.java",
        "coursework/README.md",
        "coursework/improved/hw10/Heap.java",
        "coursework/improved/hw3/question2.txt",
        "coursework/improved/hw4/question4.txt",
        "coursework/improved/hw5/Powers.java",
        "coursework/improved/hw6/bsearch.java",
        "coursework/improved/hw7/Sorts.java",
        "coursework/improved/hw8/Queue.java",
        "coursework/improved/hw9/BST.java",
        "coursework/originals/hw3/question1.txt",
        "coursework/originals/hw3/question2.txt",
        "coursework/originals/hw3/question3.txt",
        "coursework/originals/hw3/question4.txt",
        "coursework/originals/hw4/question1.txt",
        "coursework/originals/hw4/question2.txt",
        "coursework/originals/hw5/exponentTimings.java",
        "coursework/originals/hw5/exponentTimings1.java",
        "coursework/originals/hw6/lsearch.java",
        "coursework/originals/hw8/Josephus.java",
        "coursework/originals/timings.csv",
        "coursework/practice/Practice.java",
        "coursework/practice/README.md",
        "coursework/verify.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-00.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "Boundary inputs",
          "question": "Design a power test for exponent zero and a sum for a single-element range.",
          "answer": "For a nonzero base the zeroth power is one. The inclusive sum from 7 to 7 is seven. These are warm-ups because HW1 is absent.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-01.md",
          "related": [
            6,
            7
          ],
          "packages": []
        },
        {
          "title": "Tracing loops",
          "question": "Trace a loop reversing Apple, one character at a time. State the invariant after k steps.",
          "answer": "The output holds the reversed last k input characters. This preparation does not reconstruct HW2.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-02.md",
          "related": [
            6,
            7
          ],
          "packages": []
        },
        {
          "title": "HW3 arithmetic",
          "question": "Evaluate 3⁴, the inclusive sum from 10 to 17 and the reversed string Apple.",
          "answer": "Expect 81, 108 and elppA. The sum has eight terms of mean 13.5.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-03.md",
          "related": [
            11,
            12,
            13,
            14
          ],
          "packages": []
        },
        {
          "title": "HW4 bit operations",
          "question": "Compare parity of the number of set bits with the least significant bit for 3 and 4.",
          "answer": "Three is odd but has even bit parity. Four is even but has odd bit parity. Test all 256 bytes.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-04.md",
          "related": [
            15,
            16,
            17,
            18
          ],
          "packages": []
        },
        {
          "title": "HW5 powers",
          "question": "Trace exponentiation by squaring for 3¹³. Count the intermediate powers.",
          "answer": "Thirteen is 8 + 4 + 1. Multiply the corresponding powers to obtain 1,594,323. Verify the result before timing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-05.md",
          "related": [
            19,
            20,
            21
          ],
          "packages": []
        },
        {
          "title": "HW6 search",
          "question": "Insert an invalid response before a valid yes or no. Record the current symbol before and after.",
          "answer": "The invalid reply must repeat the same question. End of input returns the completed prefix.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-06.md",
          "related": [
            22,
            23,
            24
          ],
          "packages": []
        },
        {
          "title": "HW7 sorting",
          "question": "Compare four algorithms on sorted, reverse and duplicate-heavy arrays.",
          "answer": "Every result must match the sorted input multiset. A three-way partition groups equal keys without recursing through them.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-07.md",
          "related": [
            25,
            26,
            27,
            28,
            29
          ],
          "packages": []
        },
        {
          "title": "HW8 queues",
          "question": "Rotate one step and remove a player repeatedly from IDs 0 through 4.",
          "answer": "For step two the order is 1, 3, 0, 4, 2. Reduce large rotation counts modulo the remaining population.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-08.md",
          "related": [
            30,
            31,
            32
          ],
          "packages": []
        },
        {
          "title": "HW9 tree deletion",
          "question": "Delete a root that has two children. Test searches for the deleted value and its successor.",
          "answer": "Replace the key with the smallest key in the right subtree, remove the old successor node and check that the size falls by one.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw9",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-09.md",
          "related": [
            33,
            34,
            35,
            36
          ],
          "packages": []
        },
        {
          "title": "HW10 heaps",
          "question": "Insert 7, 2, 7 and 1 into a min-heap with initial capacity zero. Drain the heap.",
          "answer": "The removals are 1, 2, 7, 7. The first growth must allocate at least one slot.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw10",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs502-data-structures/weeks/week-10.md",
          "related": [
            8,
            9,
            10
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Practice on powers and search",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice",
          "related": [
            6,
            7
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Tree, queue and heap practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/practice",
          "related": [
            6,
            7
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Sorting and Josephus comparison. No standalone project located.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework/improved/hw7",
          "related": [
            2,
            25,
            26,
            27,
            28,
            29
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs502-data-structures/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/CS%20502"
    },
    {
      "originals": [
        ".originals/20261217-A3-menu/COURSEWORK.md.orig",
        ".originals/20261217-A3-menu/MasterControl.java.orig",
        ".originals/20261217-A3-menu/verify.py.orig",
        ".originals/20261217-behavior/A1-student-Mangesh-Raut-student-id/CircularShifter.java.orig",
        ".originals/20261217-behavior/A2-student-Mangesh-Raut-student-id/CircularShifter.java.orig",
        ".originals/20261217-behavior/A3-student-Mangesh-Raut-student-id/CircularShifter.java.orig",
        ".originals/20261217-behavior/A4-student-Mangesh-Raut-student-id/CircularShifter.java.orig",
        ".originals/20261217-behavior/A4-student-Mangesh-Raut-student-id/InputFactory.java.orig",
        ".originals/20261217-behavior/A4-student-Mangesh-Raut-student-id/OutputFactory.java.orig",
        ".originals/20261217-behavior/A5-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig",
        ".originals/20261217-behavior/A5-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig",
        ".originals/20261217-behavior/A5-student-Mangesh-Raut-student-id/Warrior.java.orig",
        ".originals/20261217-behavior/A6-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig",
        ".originals/20261217-behavior/A6-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig",
        ".originals/20261217-behavior/A6-student-Mangesh-Raut-student-id/Warrior.java.orig",
        ".originals/20261217-behavior/A7-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig",
        ".originals/20261217-behavior/A7-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig",
        ".originals/20261217-behavior/A7-student-Mangesh-Raut-student-id/Warrior.java.orig",
        ".originals/20261217-behavior/A8-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig",
        ".originals/20261217-behavior/A8-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig",
        ".originals/20261217-behavior/A8-student-Mangesh-Raut-student-id/Warrior.java.orig",
        ".originals/20261217-behavior/COURSEWORK.md.orig",
        ".originals/20261217-behavior/README.md.orig",
        ".originals/20261217-behavior/verify.py.orig",
        ".originals/20261217-diagrams/COURSEWORK.md.orig",
        "A1-student-Mangesh-Raut-student-id/Alphabetizer.java",
        "A1-student-Mangesh-Raut-student-id/CircularShifter.java",
        "A1-student-Mangesh-Raut-student-id/Input.java",
        "A1-student-Mangesh-Raut-student-id/MasterControl.java",
        "A1-student-Mangesh-Raut-student-id/Output.java",
        "A1-student-Mangesh-Raut-student-id/a1.png",
        "A2-student-Mangesh-Raut-student-id/Alphabetizer.java",
        "A2-student-Mangesh-Raut-student-id/CircularShifter.java",
        "A2-student-Mangesh-Raut-student-id/Input.java",
        "A2-student-Mangesh-Raut-student-id/MasterControl.java",
        "A2-student-Mangesh-Raut-student-id/Output.java",
        "A2-student-Mangesh-Raut-student-id/ScannerWrapper.java",
        "A2-student-Mangesh-Raut-student-id/SystemWrapper.java",
        "A2-student-Mangesh-Raut-student-id/a2.png",
        "A3-student-Mangesh-Raut-student-id/Alphabetizer.java",
        "A3-student-Mangesh-Raut-student-id/CircularShifter.java",
        "A3-student-Mangesh-Raut-student-id/Input.java",
        "A3-student-Mangesh-Raut-student-id/InputFromConsole.java",
        "A3-student-Mangesh-Raut-student-id/InputFromFile.java",
        "A3-student-Mangesh-Raut-student-id/MasterControl.java",
        "A3-student-Mangesh-Raut-student-id/Output.java",
        "A3-student-Mangesh-Raut-student-id/OutputToConsole.java",
        "A3-student-Mangesh-Raut-student-id/OutputToFile.java",
        "A3-student-Mangesh-Raut-student-id/ScannerWrapper.java",
        "A3-student-Mangesh-Raut-student-id/SystemWrapper.java",
        "A3-student-Mangesh-Raut-student-id/a3.png",
        "A4-student-Mangesh-Raut-student-id/Alphabetizer.java",
        "A4-student-Mangesh-Raut-student-id/CircularShifter.java",
        "A4-student-Mangesh-Raut-student-id/Input.java",
        "A4-student-Mangesh-Raut-student-id/InputFactory.java",
        "A4-student-Mangesh-Raut-student-id/InputFromConsole.java",
        "A4-student-Mangesh-Raut-student-id/InputFromFile.java",
        "A4-student-Mangesh-Raut-student-id/MasterControl.java",
        "A4-student-Mangesh-Raut-student-id/Output.java",
        "A4-student-Mangesh-Raut-student-id/OutputFactory.java",
        "A4-student-Mangesh-Raut-student-id/OutputToConsole.java",
        "A4-student-Mangesh-Raut-student-id/OutputToFile.java",
        "A4-student-Mangesh-Raut-student-id/OutputType.java",
        "A4-student-Mangesh-Raut-student-id/ScannerWrapper.java",
        "A4-student-Mangesh-Raut-student-id/SystemWrapper.java",
        "A4-student-Mangesh-Raut-student-id/a4.png",
        "A5-student-Mangesh-Raut-student-id/AggressiveWarrior.java",
        "A5-student-Mangesh-Raut-student-id/DefensiveWarrior.java",
        "A5-student-Mangesh-Raut-student-id/Warrior.java",
        "A5-student-Mangesh-Raut-student-id/a5.png",
        "A6-student-Mangesh-Raut-student-id/AggressiveWarrior.java",
        "A6-student-Mangesh-Raut-student-id/DefensiveWarrior.java",
        "A6-student-Mangesh-Raut-student-id/Warrior.java",
        "A6-student-Mangesh-Raut-student-id/a6.png",
        "A7-student-Mangesh-Raut-student-id/AggressiveWarrior.java",
        "A7-student-Mangesh-Raut-student-id/ArmoredWarriorDecorator.java",
        "A7-student-Mangesh-Raut-student-id/DefensiveWarrior.java",
        "A7-student-Mangesh-Raut-student-id/StrongWarriorDecorator.java",
        "A7-student-Mangesh-Raut-student-id/Warrior.java",
        "A7-student-Mangesh-Raut-student-id/WarriorDecorator.java",
        "A7-student-Mangesh-Raut-student-id/a7.png",
        "A8-student-Mangesh-Raut-student-id/AggressiveWarrior.java",
        "A8-student-Mangesh-Raut-student-id/ArmoredWarriorDecorator.java",
        "A8-student-Mangesh-Raut-student-id/AttackCombatState.java",
        "A8-student-Mangesh-Raut-student-id/Combat.java",
        "A8-student-Mangesh-Raut-student-id/CombatContext.java",
        "A8-student-Mangesh-Raut-student-id/CombatState.java",
        "A8-student-Mangesh-Raut-student-id/DefenseCombatState.java",
        "A8-student-Mangesh-Raut-student-id/DefensiveWarrior.java",
        "A8-student-Mangesh-Raut-student-id/InverseCombatState.java",
        "A8-student-Mangesh-Raut-student-id/PowerCombatState.java",
        "A8-student-Mangesh-Raut-student-id/StrongWarriorDecorator.java",
        "A8-student-Mangesh-Raut-student-id/TraditionalCombatState.java",
        "A8-student-Mangesh-Raut-student-id/Warrior.java",
        "A8-student-Mangesh-Raut-student-id/WarriorDecorator.java",
        "A8-student-Mangesh-Raut-student-id/a8.png",
        "COURSEWORK.md",
        "README.md",
        "UML/1/ArbitraryStatisticsServiceWrapper.java",
        "UML/1/Corporation.java",
        "UML/1/Engineers.java",
        "UML/1/Managers.java",
        "UML/1/SampleStaff.java",
        "UML/1/Sorts.java",
        "UML/1/wrapper.png",
        "UML/2/2.png",
        "UML/2/ArbitraryStatisticsServiceWrapper.java",
        "UML/2/Corporation.java",
        "UML/2/Employees.java",
        "UML/2/Engineers.java",
        "UML/2/Managers.java",
        "UML/2/SampleStaff.java",
        "UML/2/Sorts.java",
        "UML/3/3.png",
        "UML/3/ArbitraryStatisticsServiceFactory.java",
        "UML/3/ArbitraryStatisticsServiceWrapper.java",
        "UML/3/Corporation.java",
        "UML/3/Employees.java",
        "UML/3/Engineers.java",
        "UML/3/Managers.java",
        "UML/3/SampleStaff.java",
        "UML/3/Sorts.java",
        "UML/Final/Administrator.java",
        "UML/Final/Calculate.java",
        "UML/Final/Circle.java",
        "UML/Final/Coin.java",
        "UML/Final/CoinBundle.java",
        "UML/Final/Cookie.java",
        "UML/Final/CookieBase.java",
        "UML/Final/CookieChecks.java",
        "UML/Final/CookieContents.java",
        "UML/Final/CookieContext.java",
        "UML/Final/CookieDecorator.java",
        "UML/Final/CookieDetails.java",
        "UML/Final/CookieDistributed.java",
        "UML/Final/CookieShape.java",
        "UML/Final/CookieShapeFactory.java",
        "UML/Final/CookieState.java",
        "UML/Final/CookieTotal.java",
        "UML/Final/CookieVendingMachine.java",
        "UML/Final/Currency.java",
        "UML/Final/CurrencyRefund.java",
        "UML/Final/Deposit.java",
        "UML/Final/Heart.java",
        "UML/Final/ScannerWrapper.java",
        "UML/Final/Star.java",
        "UML/Final/SystemWrapper.java",
        "UML/Final/WaitingForDeposit.java",
        "UML/Final/final.png",
        "UML/SortChecks.java",
        "UML/midterm/ArbitraryStatisticsServiceWrapper.java",
        "UML/midterm/Corporation.java",
        "UML/midterm/Engineers.java",
        "UML/midterm/Managers.java",
        "UML/midterm/Midterm-UML-student-Mangesh-Raut-student-id.png",
        "UML/midterm/PayReport.java",
        "UML/midterm/Sorts.java",
        "UML/midtermfinal/ArbitraryStatisticsServiceWrapper.java",
        "UML/midtermfinal/BubbleSort.java",
        "UML/midtermfinal/Corporation.java",
        "UML/midtermfinal/Employee.java",
        "UML/midtermfinal/Engineers.java",
        "UML/midtermfinal/HeapSort.java",
        "UML/midtermfinal/Managers.java",
        "UML/midtermfinal/ShellSort.java",
        "UML/midtermfinal/Sorting.java",
        "UML/midtermfinal/SortingFactory.java",
        "UML/midtermfinal/Sorts.java",
        "UML/midtermfinal/StrategyChecks.java",
        "UML/midtermfinal/midterm.png",
        "verify.py"
      ],
      "study": [
        "AggressiveWarrior.java",
        "ArmoredWarriorDecorator.java",
        "AttackCombatState.java",
        "Combat.java",
        "CombatContext.java",
        "CombatState.java",
        "DefenseCombatState.java",
        "DefensiveWarrior.java",
        "DesignDemo.java",
        "FILES.md",
        "InverseCombatState.java",
        "PowerCombatState.java",
        "README.md",
        "StrongWarriorDecorator.java",
        "TraditionalCombatState.java",
        "Warrior.java",
        "WarriorDecorator.java",
        "coursework/A1/Alphabetizer.java",
        "coursework/A1/CircularShifter.java",
        "coursework/A1/Input.java",
        "coursework/A1/MasterControl.java",
        "coursework/A1/Output.java",
        "coursework/A1/a1.png",
        "coursework/A2/Alphabetizer.java",
        "coursework/A2/CircularShifter.java",
        "coursework/A2/Input.java",
        "coursework/A2/MasterControl.java",
        "coursework/A2/Output.java",
        "coursework/A2/ScannerWrapper.java",
        "coursework/A2/SystemWrapper.java",
        "coursework/A2/a2.png",
        "coursework/A3/Alphabetizer.java",
        "coursework/A3/CircularShifter.java",
        "coursework/A3/Input.java",
        "coursework/A3/InputFromConsole.java",
        "coursework/A3/InputFromFile.java",
        "coursework/A3/MasterControl.java",
        "coursework/A3/Output.java",
        "coursework/A3/OutputToConsole.java",
        "coursework/A3/OutputToFile.java",
        "coursework/A3/ScannerWrapper.java",
        "coursework/A3/SystemWrapper.java",
        "coursework/A3/a3.png",
        "coursework/A4/Alphabetizer.java",
        "coursework/A4/CircularShifter.java",
        "coursework/A4/Input.java",
        "coursework/A4/InputFactory.java",
        "coursework/A4/InputFromConsole.java",
        "coursework/A4/InputFromFile.java",
        "coursework/A4/MasterControl.java",
        "coursework/A4/Output.java",
        "coursework/A4/OutputFactory.java",
        "coursework/A4/OutputToConsole.java",
        "coursework/A4/OutputToFile.java",
        "coursework/A4/OutputType.java",
        "coursework/A4/ScannerWrapper.java",
        "coursework/A4/SystemWrapper.java",
        "coursework/A4/a4.png",
        "coursework/A5/AggressiveWarrior.java",
        "coursework/A5/DefensiveWarrior.java",
        "coursework/A5/Warrior.java",
        "coursework/A5/a5.png",
        "coursework/A6/AggressiveWarrior.java",
        "coursework/A6/DefensiveWarrior.java",
        "coursework/A6/Warrior.java",
        "coursework/A6/a6.png",
        "coursework/A7/AggressiveWarrior.java",
        "coursework/A7/ArmoredWarriorDecorator.java",
        "coursework/A7/DefensiveWarrior.java",
        "coursework/A7/StrongWarriorDecorator.java",
        "coursework/A7/Warrior.java",
        "coursework/A7/WarriorDecorator.java",
        "coursework/A7/a7.png",
        "coursework/A8/AggressiveWarrior.java",
        "coursework/A8/ArmoredWarriorDecorator.java",
        "coursework/A8/AttackCombatState.java",
        "coursework/A8/Combat.java",
        "coursework/A8/CombatContext.java",
        "coursework/A8/CombatState.java",
        "coursework/A8/DefenseCombatState.java",
        "coursework/A8/DefensiveWarrior.java",
        "coursework/A8/InverseCombatState.java",
        "coursework/A8/PowerCombatState.java",
        "coursework/A8/StrongWarriorDecorator.java",
        "coursework/A8/TraditionalCombatState.java",
        "coursework/A8/Warrior.java",
        "coursework/A8/WarriorDecorator.java",
        "coursework/A8/a8.png",
        "coursework/COURSEWORK.md",
        "coursework/PROVENANCE.md",
        "coursework/README.md",
        "coursework/UML/1/ArbitraryStatisticsServiceWrapper.java",
        "coursework/UML/1/Corporation.java",
        "coursework/UML/1/Engineers.java",
        "coursework/UML/1/Managers.java",
        "coursework/UML/1/SampleStaff.java",
        "coursework/UML/1/Sorts.java",
        "coursework/UML/1/wrapper.png",
        "coursework/UML/2/2.png",
        "coursework/UML/2/ArbitraryStatisticsServiceWrapper.java",
        "coursework/UML/2/Corporation.java",
        "coursework/UML/2/Employees.java",
        "coursework/UML/2/Engineers.java",
        "coursework/UML/2/Managers.java",
        "coursework/UML/2/SampleStaff.java",
        "coursework/UML/2/Sorts.java",
        "coursework/UML/3/3.png",
        "coursework/UML/3/ArbitraryStatisticsServiceFactory.java",
        "coursework/UML/3/ArbitraryStatisticsServiceWrapper.java",
        "coursework/UML/3/Corporation.java",
        "coursework/UML/3/Employees.java",
        "coursework/UML/3/Engineers.java",
        "coursework/UML/3/Managers.java",
        "coursework/UML/3/SampleStaff.java",
        "coursework/UML/3/Sorts.java",
        "coursework/UML/Final/Administrator.java",
        "coursework/UML/Final/Calculate.java",
        "coursework/UML/Final/Circle.java",
        "coursework/UML/Final/Coin.java",
        "coursework/UML/Final/CoinBundle.java",
        "coursework/UML/Final/Cookie.java",
        "coursework/UML/Final/CookieBase.java",
        "coursework/UML/Final/CookieChecks.java",
        "coursework/UML/Final/CookieContents.java",
        "coursework/UML/Final/CookieContext.java",
        "coursework/UML/Final/CookieDecorator.java",
        "coursework/UML/Final/CookieDetails.java",
        "coursework/UML/Final/CookieDistributed.java",
        "coursework/UML/Final/CookieShape.java",
        "coursework/UML/Final/CookieShapeFactory.java",
        "coursework/UML/Final/CookieState.java",
        "coursework/UML/Final/CookieTotal.java",
        "coursework/UML/Final/CookieVendingMachine.java",
        "coursework/UML/Final/Currency.java",
        "coursework/UML/Final/CurrencyRefund.java",
        "coursework/UML/Final/Deposit.java",
        "coursework/UML/Final/Heart.java",
        "coursework/UML/Final/ScannerWrapper.java",
        "coursework/UML/Final/Star.java",
        "coursework/UML/Final/SystemWrapper.java",
        "coursework/UML/Final/WaitingForDeposit.java",
        "coursework/UML/Final/final.png",
        "coursework/UML/SortChecks.java",
        "coursework/UML/midterm/ArbitraryStatisticsServiceWrapper.java",
        "coursework/UML/midterm/Corporation.java",
        "coursework/UML/midterm/Engineers.java",
        "coursework/UML/midterm/Managers.java",
        "coursework/UML/midterm/Midterm-UML.png",
        "coursework/UML/midterm/PayReport.java",
        "coursework/UML/midterm/Sorts.java",
        "coursework/UML/midtermfinal/ArbitraryStatisticsServiceWrapper.java",
        "coursework/UML/midtermfinal/BubbleSort.java",
        "coursework/UML/midtermfinal/Corporation.java",
        "coursework/UML/midtermfinal/Employee.java",
        "coursework/UML/midtermfinal/Engineers.java",
        "coursework/UML/midtermfinal/HeapSort.java",
        "coursework/UML/midtermfinal/Managers.java",
        "coursework/UML/midtermfinal/ShellSort.java",
        "coursework/UML/midtermfinal/Sorting.java",
        "coursework/UML/midtermfinal/SortingFactory.java",
        "coursework/UML/midtermfinal/Sorts.java",
        "coursework/UML/midtermfinal/StrategyChecks.java",
        "coursework/UML/midtermfinal/midterm.png",
        "coursework/baseline/A1/CircularShifter.java",
        "coursework/baseline/A2/CircularShifter.java",
        "coursework/baseline/A3/CircularShifter.java",
        "coursework/baseline/A3/MasterControl.java",
        "coursework/baseline/A4/CircularShifter.java",
        "coursework/baseline/A4/InputFactory.java",
        "coursework/baseline/A4/OutputFactory.java",
        "coursework/baseline/A5/AggressiveWarrior.java",
        "coursework/baseline/A5/DefensiveWarrior.java",
        "coursework/baseline/A5/Warrior.java",
        "coursework/baseline/A6/AggressiveWarrior.java",
        "coursework/baseline/A6/DefensiveWarrior.java",
        "coursework/baseline/A6/Warrior.java",
        "coursework/baseline/A7/AggressiveWarrior.java",
        "coursework/baseline/A7/DefensiveWarrior.java",
        "coursework/baseline/A7/Warrior.java",
        "coursework/baseline/A8/AggressiveWarrior.java",
        "coursework/baseline/A8/DefensiveWarrior.java",
        "coursework/baseline/A8/Warrior.java",
        "coursework/verify.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-00.md",
          "related": [
            96
          ],
          "packages": []
        },
        {
          "title": "A1 file input",
          "question": "Pass a line with tabs and repeated spaces through the indexer. Compare normalized words.",
          "answer": "A line with three words gives three rotations, with no empty words introduced by the separators.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-01.md",
          "related": [
            25,
            26,
            27,
            28,
            29,
            30,
            98,
            99,
            100,
            101,
            102,
            103,
            104
          ],
          "packages": []
        },
        {
          "title": "A2 console input",
          "question": "Enter a blank line followed by a two-word title, then close the input stream.",
          "answer": "A blank title contributes no entries. End of input must finish the index without requesting another line.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-02.md",
          "related": [
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            105,
            106,
            107,
            108,
            109,
            110,
            111,
            112
          ],
          "packages": []
        },
        {
          "title": "A3 input and output",
          "question": "Make a two-by-two table of file and console sources and destinations.",
          "answer": "All four pairings should agree on the sorted text for the same logical input.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-03.md",
          "related": [
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47,
            48,
            49,
            50,
            113,
            114,
            115,
            116,
            117,
            118,
            119,
            120,
            121
          ],
          "packages": []
        },
        {
          "title": "A4 factories",
          "question": "Trace creation of the input and output objects for a bad menu value.",
          "answer": "Reject an invalid choice before opening the destination. A failed request should leave no accidental output file.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-04.md",
          "related": [
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65
          ],
          "packages": []
        },
        {
          "title": "Design review",
          "question": "Draw a wrapper and a factory. Label creation and delegation as separate arrows.",
          "answer": "A factory selects or creates an object. A wrapper forwards calls and can change behavior. One class can have both responsibilities, but they remain distinct.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/midterm",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-05.md",
          "related": [
            150,
            151,
            152,
            153,
            154,
            155,
            156,
            157,
            158,
            159,
            160,
            161,
            162,
            163,
            164,
            165,
            166,
            167,
            168,
            169
          ],
          "packages": []
        },
        {
          "title": "A5 construction",
          "question": "Create an aggressive and a defensive character at the same level. Check the starting attributes.",
          "answer": "At level two, the demonstration gives attack and defense pairs (3,2) and (2,3).",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-06.md",
          "related": [
            66,
            67,
            68,
            69
          ],
          "packages": []
        },
        {
          "title": "A6 builders",
          "question": "Build twice using one builder, then make the next configuration invalid.",
          "answer": "Objects already built should keep their earlier values. A negative defense must fail before creating the next character.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-07.md",
          "related": [
            70,
            71,
            72,
            73
          ],
          "packages": []
        },
        {
          "title": "A7 decorators",
          "question": "Apply armor and strength in both orders. Compare the result with an undecorated object.",
          "answer": "The demo reaches power 19 while the original retains 12.5. Verify attributes as well as total power.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-08.md",
          "related": [
            74,
            75,
            76,
            77,
            78,
            79,
            80
          ],
          "packages": []
        },
        {
          "title": "A8 strategies",
          "question": "Count wins across the five rules in the strategy context. Try changing one strategy.",
          "answer": "A strict majority of five needs three wins. If the number of rules changes, derive the threshold again.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/A8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-09.md",
          "related": [
            81,
            82,
            83,
            84,
            85,
            86,
            87,
            88,
            89,
            90,
            91,
            92,
            93,
            94,
            95
          ],
          "packages": []
        },
        {
          "title": "Vending final",
          "question": "Test a mixed payment that is one cent short, followed by the missing cent.",
          "answer": "A pending sale must not dispense early. At full payment it should dispense exactly once and reset the transaction.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/Final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/cs504-design-patterns/weeks/week-10.md",
          "related": [
            122,
            123,
            124,
            125,
            126,
            127,
            128,
            129,
            130,
            131,
            132,
            133,
            134,
            135,
            136,
            137,
            138,
            139,
            140,
            141,
            142,
            143,
            144,
            145,
            146,
            147,
            148
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Midterm source and revision",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal",
          "related": [
            150,
            151,
            152,
            153,
            154,
            155,
            156,
            157,
            158,
            159,
            160,
            161,
            162,
            163,
            164,
            165,
            166,
            167,
            168,
            169
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Reconstructed vending exercise",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/Final",
          "related": [
            122,
            123,
            124,
            125,
            126,
            127,
            128,
            129,
            130,
            131,
            132,
            133,
            134,
            135,
            136,
            137,
            138,
            139,
            140,
            141,
            142,
            143,
            144,
            145,
            146,
            147,
            148
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Vending implementation and payment tests",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework/UML/Final",
          "related": [
            122,
            123,
            124,
            125,
            126,
            127,
            128,
            129,
            130,
            131,
            132,
            133,
            134,
            135,
            136,
            137,
            138,
            139,
            140,
            141,
            142,
            143,
            144,
            145,
            146,
            147,
            148
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/cs504-design-patterns/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/CS%20504"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "DSCI501-900_Shetty.docx",
        "Homework 1/Prog HW1-completed.ipynb",
        "Homework 1/Prog HW1.ipynb",
        "Homework 2/Prog HW2-completed.ipynb",
        "Homework 2/Prog HW2.ipynb",
        "Homework 3/Prog HW3-completed.ipynb",
        "Homework 3/Prog HW3.ipynb",
        "Homework 4/Prog HW4-completed.ipynb",
        "Homework 4/Prog HW4.ipynb",
        "Homework 4/spam.csv",
        "PRACTICE.md",
        "README.md",
        "check_hw1_3.py",
        "check_hw4.py",
        "check_practice.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/HW1.ipynb",
        "coursework/HW2.ipynb",
        "coursework/HW3.ipynb",
        "coursework/HW4.ipynb",
        "coursework/PRACTICE.md",
        "coursework/README.md",
        "coursework/check_practice.py",
        "coursework/corrected/hw1.py",
        "coursework/corrected/hw2.py",
        "coursework/corrected/hw3.py",
        "coursework/corrected/hw4.py",
        "coursework/original/hw1.py",
        "coursework/original/hw2.py",
        "coursework/original/hw3.py",
        "coursework/original/hw4.py",
        "coursework/verify.py",
        "numerical_checks.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-00.md",
          "related": [
            1
          ],
          "packages": []
        },
        {
          "title": "Vectors and bases",
          "question": "For u = (1,1,0), v = (1,−1,2), express (5,1,4) using u and v.",
          "answer": "The coefficients are 3 and 2. The dot product of u and v is zero, and both are nonzero.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-01.md",
          "related": [
            2,
            3
          ],
          "packages": []
        },
        {
          "title": "Programming HW1",
          "question": "Multiply a matrix by a basis vector and predict the output before using NumPy.",
          "answer": "The first basis vector selects the first column. Multiplication on the left by its transpose selects the first row.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-02.md",
          "related": [
            2,
            3
          ],
          "packages": []
        },
        {
          "title": "Programming HW2",
          "question": "Check the column sums of the transition matrix [[0.8,0.4],[0.2,0.6]] and iterate from [50,50].",
          "answer": "Mass stays 100. At equilibrium the first component is twice the second, giving approximately 66.67 and 33.33.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-03.md",
          "related": [
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Calculus",
          "question": "Approximate the derivative of x² at x=3 with symmetric steps of 0.1 and 0.01.",
          "answer": "Both estimates should be close to 6. For very small steps, subtraction can remove significant digits.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-04.md",
          "related": [
            4,
            5
          ],
          "packages": []
        },
        {
          "title": "Programming HW3",
          "question": "For squared error (prediction − target)², estimate a gradient by perturbing each weight separately.",
          "answer": "The analytical derivative is twice the residual times the derivative of the prediction. A whole-array perturbation tests a direction instead of individual coordinates.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW3.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-05.md",
          "related": [
            6,
            7
          ],
          "packages": []
        },
        {
          "title": "Exam practice",
          "question": "Linearize (xy, x²+y²) at (1,2) for the displacement (0.1,−0.1).",
          "answer": "The linear estimate is (2.1,4.8). The exact output differs by (−0.01,0.02).",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-06.md",
          "related": [
            11
          ],
          "packages": []
        },
        {
          "title": "Probability",
          "question": "Draw three distinct items from ten, four marked. Compute the probability of at least one mark.",
          "answer": "There are 120 unordered samples and 20 unmarked samples. The probability is 5/6.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW3.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-07.md",
          "related": [
            6,
            7
          ],
          "packages": []
        },
        {
          "title": "Programming HW4",
          "question": "Compare accuracy and recall for 947 true negatives, 2 false positives, 22 false negatives and 144 true positives.",
          "answer": "Accuracy is 1091/1115, about 97.85%. Recall is 144/166, about 86.75%. Report both.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-08.md",
          "related": [
            8,
            9,
            10
          ],
          "packages": []
        },
        {
          "title": "Inference",
          "question": "Compute the mean and variance of an average of 100 independent fair dice.",
          "answer": "The mean stays 3.5. Variance falls from 35/12 to 35/1200.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-09.md",
          "related": [
            8,
            9,
            10
          ],
          "packages": []
        },
        {
          "title": "Final practice",
          "question": "Use a known standard deviation of 4 and 100 observations to form a normal 95% interval around 50.8.",
          "answer": "The standard error is 0.4. Multiplying by 1.96 gives 0.784, so the interval runs from 50.016 to 51.584.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/weeks/week-10.md",
          "related": [
            11
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Exam 1 practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md",
          "related": [
            11
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Statistics practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md",
          "related": [
            11
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "HW4 classifier. No separate course project identified.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb",
          "related": [
            8,
            9,
            10
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/dsci501-quantitative-foundations",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/dsci501-quantitative-foundations/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/DSCI%20501"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Course materials/INFO608_McLaurin.docx",
        "Course materials/week 5-6.pptx",
        "Group study/GROUP 5 - GRP-03 - Heuristic Analysis Spreadsheet.xlsx",
        "Group study/GRP-02c Suggested User Survey Outline.docx",
        "Group study/GRP-02d Interview Preparation.docx",
        "Group study/Group 5 - Competitive Analysis.xlsx",
        "Group study/Group 5 - Newegg Coded Results.xlsx",
        "Individual work/DOET-1.docx",
        "Individual work/IND-01 HINTS & Tips for Personas Scenarios Flows.docx",
        "Individual work/Individual-1.docx",
        "Individual work/doet-2.docx",
        "Individual work/doet-3.docx",
        "README.md",
        "Reconstructed final/REFLECTION.md",
        "Reconstructed final/TRANSCRIPT.md",
        "check_study.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/README.md",
        "coursework/design-notes.md",
        "coursework/final.md",
        "coursework/individual.md",
        "coursework/study.md",
        "coursework/verify.py",
        "ratings.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [
        "02-info608-video.zip"
      ],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-00.md",
          "related": [
            1,
            2
          ],
          "packages": []
        },
        {
          "title": "Discoverability",
          "question": "Inspect an unfamiliar filter. Record which cues indicate what can be changed.",
          "answer": "A visible control and an explicit selected count support discovery. A changed result list provides feedback.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-01.md",
          "related": [
            8,
            9,
            10,
            11,
            12
          ],
          "packages": []
        },
        {
          "title": "Mental models",
          "question": "Predict what happens when a shopper returns from a detail page after filtering.",
          "answer": "Compare the expected retained filters with the actual state. Record the mismatch before proposing a redesign.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-02.md",
          "related": [
            8,
            9,
            10,
            11,
            12
          ],
          "packages": []
        },
        {
          "title": "Slips and mistakes",
          "question": "Contrast choosing the adjacent button with deliberately choosing the wrong category.",
          "answer": "The first is an execution slip. The second reflects an incorrect plan. They call for different interventions.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-03.md",
          "related": [
            8,
            9,
            10,
            11,
            12
          ],
          "packages": []
        },
        {
          "title": "Persona and flow",
          "question": "Build a fictional scenario using a budget and two compatibility constraints.",
          "answer": "Keep task constraints separate from demographic guesses. Include an observable success condition.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-04.md",
          "related": [
            8,
            9,
            10,
            11,
            12
          ],
          "packages": []
        },
        {
          "title": "Accessibility",
          "question": "Attempt search, refinement and return using only the keyboard.",
          "answer": "A usable path needs visible focus, predictable tab order and a way to undo a selection.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/design-notes.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-05.md",
          "related": [
            1,
            2
          ],
          "packages": []
        },
        {
          "title": "Competitive review",
          "question": "Compare two sites with identical tasks and scoring anchors.",
          "answer": "Report the rating count alongside the mean. A difference of 0.075 alone cannot establish a meaningful user preference.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-06.md",
          "related": [
            3,
            4,
            5,
            6,
            7
          ],
          "packages": []
        },
        {
          "title": "Survey and interview",
          "question": "Replace “Was the helpful filter easy?” with a neutral prompt and one follow-up.",
          "answer": "Ask “How did you narrow the results?” Then ask what the participant expected to happen next.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-07.md",
          "related": [
            3,
            4,
            5,
            6,
            7
          ],
          "packages": [
            "02-info608-video.zip"
          ]
        },
        {
          "title": "Heuristic analysis",
          "question": "Recompute a five-rater mean from [1,2,missing,2,2].",
          "answer": "The four valid scores average 1.75. Converting missing to zero changes the mean to 1.4.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-08.md",
          "related": [
            3,
            4,
            5,
            6,
            7
          ],
          "packages": [
            "02-info608-video.zip"
          ]
        },
        {
          "title": "Study synthesis",
          "question": "Sort a copy of findings by severity. Compare each row with its source using a stable ID.",
          "answer": "Repeated descriptions may have different ratings. Joining solely by description can silently merge distinct observations.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-09.md",
          "related": [
            3,
            4,
            5,
            6,
            7
          ],
          "packages": [
            "02-info608-video.zip"
          ]
        },
        {
          "title": "Presentation and reflection",
          "question": "Present one finding, a limitation and a follow-up test in 90 seconds.",
          "answer": "A useful conclusion names the observed behavior, states how much evidence supports it and proposes a measurable next step.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/final.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/weeks/week-10.md",
          "related": [
            14,
            15
          ],
          "packages": [
            "02-info608-video.zip"
          ]
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Study design practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/individual.md",
          "related": [
            8,
            9,
            10,
            11,
            12
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Reconstructed presentation and reflection",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/final.md",
          "related": [
            14,
            15
          ],
          "packages": [
            "02-info608-video.zip"
          ]
        },
        {
          "label": "Project",
          "title": "Usability evaluation using fictional observations",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/02-winter-2022/info608-human-computer-interaction/coursework/study.md",
          "related": [
            3,
            4,
            5,
            6,
            7
          ],
          "packages": [
            "02-info608-video.zip"
          ]
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/info608-human-computer-interaction",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/02-winter-2022/info608-human-computer-interaction/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202022/INFO%20608"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Final/Contact.java",
        "Final/Digital.java",
        "Final/Physical.java",
        "Final/final.png",
        "Proj1Final/ExponentResults.txt",
        "Proj1Final/ExponentTimings.java",
        "Proj1Final/readme.rtf",
        "Project2Final/Carwash/Customer.java",
        "Project2Final/Carwash/Helper.java",
        "Project2Final/Carwash/Main.java",
        "Project2Final/Carwash/Statistic.java",
        "Project2Final/Carwash/WashCard.java",
        "Project2Final/Carwash/WashType.java",
        "Project2Final/Carwash/carwash.png",
        "Project2Final/Project2/Backup.java",
        "Project2Final/Project2/Doubleroom.java",
        "Project2Final/Project2/Food.java",
        "Project2Final/Project2/Hotel.java",
        "Project2Final/Project2/HotelTester.java",
        "Project2Final/Project2/Is-Has Relation.png",
        "Project2Final/Project2/Project 2 Planning.docx",
        "Project2Final/Project2/README.txt",
        "Project2Final/Project2/Singleroom.java",
        "Project2Final/Project2/UML diagram of each class/Backup.png",
        "Project2Final/Project2/UML diagram of each class/Doubleroom.png",
        "Project2Final/Project2/UML diagram of each class/Food.png",
        "Project2Final/Project2/UML diagram of each class/Hotel.png",
        "Project2Final/Project2/UML diagram of each class/HotelTester.png",
        "Project2Final/Project2/UML diagram of each class/Singleroom.png",
        "Project2Final/Project2/UML diagram of each class/holder.png",
        "Project2Final/Project2/finalUML.png",
        "Project2Final/Project2/holder.java",
        "Project2Final/Project2/multiple classes in a relationship.png",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/AdvancedHotelSimulation.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Customer.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Helper.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Main.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Statistic.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/WashCard.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/WashType.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Backup.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Doubleroom.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Food.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Hotel.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/HotelTester.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Singleroom.java",
        "Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/holder.java",
        "Project2Final/Project2Final/Carwash/Customer.java",
        "Project2Final/Project2Final/Carwash/Helper.java",
        "Project2Final/Project2Final/Carwash/Main.java",
        "Project2Final/Project2Final/Carwash/Statistic.java",
        "Project2Final/Project2Final/Carwash/WashCard.java",
        "Project2Final/Project2Final/Carwash/WashType.java",
        "Project2Final/Project2Final/Carwash/carwash.png",
        "Project2Final/Project2Final/Project2/AdvancedHotelSimulation.java",
        "Project2Final/Project2Final/Project2/Backup.java",
        "Project2Final/Project2Final/Project2/Doubleroom.java",
        "Project2Final/Project2Final/Project2/Food.java",
        "Project2Final/Project2Final/Project2/Hotel.java",
        "Project2Final/Project2Final/Project2/HotelTester.java",
        "Project2Final/Project2Final/Project2/Is-Has Relation.png",
        "Project2Final/Project2Final/Project2/Project 2 Planning.docx",
        "Project2Final/Project2Final/Project2/README.txt",
        "Project2Final/Project2Final/Project2/Singleroom.java",
        "Project2Final/Project2Final/Project2/UML diagram of each class/Backup.png",
        "Project2Final/Project2Final/Project2/UML diagram of each class/Doubleroom.png",
        "Project2Final/Project2Final/Project2/UML diagram of each class/Food.png",
        "Project2Final/Project2Final/Project2/UML diagram of each class/Hotel.png",
        "Project2Final/Project2Final/Project2/UML diagram of each class/HotelTester.png",
        "Project2Final/Project2Final/Project2/UML diagram of each class/Singleroom.png",
        "Project2Final/Project2Final/Project2/UML diagram of each class/holder.png",
        "Project2Final/Project2Final/Project2/finalUML.png",
        "Project2Final/Project2Final/Project2/holder.java",
        "Project2Final/Project2Final/Project2/multiple classes in a relationship.png",
        "Project2Final/check_flows.py",
        "README.md",
        "Week0/Outline.docx",
        "Week0/Week 0 Assignment(1).docx",
        "Week0/practice.py",
        "Week1/1_student_lab1/Calorie.java",
        "Week1/Week1Meet/Paint.java",
        "Week2/2_student_lab2/TestScoreStatistics.java",
        "Week2/Week2Lab.docx",
        "Week2/Week2Meet/Identity.java",
        "Week2/Week2Meet/Week2Meet.docx",
        "Week2/Week2Meet_Template.docx",
        "Week3/3_student_lab3/BinaryToDec.java",
        "Week3/3_student_lab3/BinarytoDecimalScanner.java",
        "Week3/Week3Lab.docx",
        "Week3/Week3Meet/PaintTakeTwo.java",
        "Week3/Week3Meet/PuzzlePage.java",
        "Week3/Week3Meet/WordScramble.java",
        "Week3/Week3Meet_Template.docx",
        "Week4/4_student_lab4/Driver.java",
        "Week4/4_student_lab4/Ingredients.java",
        "Week4/Week4Lab.docx",
        "Week4/Week4Meet.docx",
        "Week4/Week4Meet/Cafe.java",
        "Week4/Week4Meet/TestPrep.java",
        "Week5/5_student_lab5/Bodega.java",
        "Week5/5_student_lab5/BodegaTester.java",
        "Week5/5_student_lab5/Food.java",
        "Week5/5_student_lab5/inventory.java",
        "Week5/Week5Lab.docx",
        "Week5/Week5Meet/Fuelable.java",
        "Week5/Week5Meet/Pallet.java",
        "Week5/Week5Meet/Truck.java",
        "Week5/Week5Meet/TruckTester.java",
        "Week5/Week5Meet_Template.docx",
        "Week6/6_student_lab6/RandomArray.java",
        "Week6/6_student_lab6/RandomArrayTester.java",
        "Week6/Week6Lab.docx",
        "Week6/Week6Meet/Meeting6.java",
        "Week6/Week6Meet_Template.docx",
        "Week7/7_student_lab7/Currency.java",
        "Week7/7_student_lab7/MusicalInstruments.java",
        "Week7/7_student_lab7/SoundTesting.java",
        "Week7/Week7Lab.docx",
        "Week7/Week7Meet/Meeting7.java",
        "Week7/Week7Meet_Template.docx",
        "Week8/8_student_lab8/Temp.java",
        "Week8/Week8Lab.docx",
        "Week8/Week8Meet/Meeting8.java",
        "Week8/Week8Meet_Template.docx",
        "Week9/9_student_lab9/CreateDoublyLinkedList.java",
        "Week9/Week9Lab.docx",
        "Week9/Week9Meet/Meeting9.java",
        "Week9/Week9Meet_Template.docx",
        "check_archived_powers.py",
        "check_course.py",
        "exponentTimings.java",
        "practice/LabPractice.java",
        "student_midterm/Driver.java",
        "student_midterm/Game.java",
        "student_midterm/gamedriver.txt"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "Recipe.java",
        "coursework/README.md",
        "coursework/Week0/practice.py",
        "coursework/Week1/lab/Calorie.java",
        "coursework/Week1/meeting/Paint.java",
        "coursework/Week2/lab/TestScoreStatistics.java",
        "coursework/Week2/meeting/Identity.java",
        "coursework/Week3/lab/BinaryToDec.java",
        "coursework/Week3/lab/BinarytoDecimalScanner.java",
        "coursework/Week3/meeting/PaintTakeTwo.java",
        "coursework/Week4/lab/Driver.java",
        "coursework/Week4/lab/Ingredients.java",
        "coursework/Week5/lab/Bodega.java",
        "coursework/Week5/lab/BodegaTester.java",
        "coursework/Week5/lab/Food.java",
        "coursework/Week5/lab/inventory.java",
        "coursework/Week5/meeting/Fuelable.java",
        "coursework/Week5/meeting/Pallet.java",
        "coursework/Week5/meeting/Truck.java",
        "coursework/Week5/meeting/TruckTester.java",
        "coursework/Week6/lab/RandomArray.java",
        "coursework/Week6/lab/RandomArrayTester.java",
        "coursework/Week6/meeting/Meeting6.java",
        "coursework/Week7/lab/Currency.java",
        "coursework/Week7/lab/MusicalInstruments.java",
        "coursework/Week7/lab/SoundTesting.java",
        "coursework/Week7/meeting/Meeting7.java",
        "coursework/Week8/lab/Temp.java",
        "coursework/Week8/meeting/Meeting8.java",
        "coursework/Week9/lab/CreateDoublyLinkedList.java",
        "coursework/Week9/meeting/Meeting9.java",
        "coursework/check_archived_powers.py",
        "coursework/final/Contact.java",
        "coursework/final/Digital.java",
        "coursework/final/Physical.java",
        "coursework/midterm/Driver.java",
        "coursework/midterm/Game.java",
        "coursework/practice/LabPractice.java",
        "coursework/project1/ExponentResults.txt",
        "coursework/project1/ExponentTimings.java",
        "coursework/project1/early/exponentTimings.java",
        "coursework/project2/AdvancedHotelSimulation.java",
        "coursework/project2/advancedhotelsimulation/carwash/Main.java",
        "coursework/project2/advancedhotelsimulation/hotel/HotelTester.java",
        "coursework/verify.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-00.md",
          "related": [
            77,
            78,
            79
          ],
          "packages": []
        },
        {
          "title": "Units and rounding",
          "question": "A calculation returns 2.1 units and the item can only be purchased whole. Compare truncation with rounding up.",
          "answer": "Three items cover the requirement. This is a new exercise since the original Week 1 worksheets are missing.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-01.md",
          "related": [
            80,
            81
          ],
          "packages": []
        },
        {
          "title": "Week 2 statistics",
          "question": "Find the minimum, maximum and average of 50, 70 and 90, then add 71.",
          "answer": "The first mean is 70. The new mean is 70.25. Integer division would lose the fraction.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-02.md",
          "related": [
            82,
            83,
            84,
            85,
            86
          ],
          "packages": []
        },
        {
          "title": "Week 3 conversions",
          "question": "Convert 1010 from binary to decimal and back, then calculate the area of a 3 by 4 wall.",
          "answer": "The number is 10 and converts back to 1010. The wall area is 12 square units, so keep its unit separate from the number.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-03.md",
          "related": [
            87,
            88,
            89,
            90,
            91,
            92,
            93
          ],
          "packages": []
        },
        {
          "title": "Week 4 objects",
          "question": "Create two ingredients in the same category with different case and surrounding spaces. Filter and divide by servings.",
          "answer": "The recipe example totals 300 and yields 150 per serving. A blank category is rejected.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-04.md",
          "related": [
            94,
            95,
            96,
            97,
            98,
            99
          ],
          "packages": []
        },
        {
          "title": "Week 5 state",
          "question": "Trace inventory before and after a failed purchase. Test a mixed-case board game selection as a midterm review.",
          "answer": "Rejected transactions preserve stock. Case normalization should change the comparison key without overwriting the display name.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-05.md",
          "related": [
            100,
            101,
            102,
            103,
            104,
            105,
            106,
            107,
            108,
            109
          ],
          "packages": []
        },
        {
          "title": "Week 6 histograms",
          "question": "Distribute 100 readings into bins and check both the tally and mean.",
          "answer": "Bin counts must total 100. A mean computed from bin centers is generally an approximation to the raw mean.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-06.md",
          "related": [
            110,
            111,
            112,
            113,
            114
          ],
          "packages": []
        },
        {
          "title": "Week 7 inheritance",
          "question": "Store two related instruments in a list of a common base type. Predict the method called for each.",
          "answer": "Overridden instance methods dispatch using the runtime object. Test the behavior through a base reference.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-07.md",
          "related": [
            115,
            116,
            117,
            118,
            119,
            120
          ],
          "packages": []
        },
        {
          "title": "Week 8 sorting",
          "question": "Sort [2,−1,3,4] and calculate its mean. Add a second 4 and repeat.",
          "answer": "The original mean is 2. The new mean is 2.4. Deduplication would change the statistic.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-08.md",
          "related": [
            121,
            122,
            123,
            124
          ],
          "packages": []
        },
        {
          "title": "Week 9 linked structures",
          "question": "Sort five names, link neighbors in both directions and traverse from the tail.",
          "answer": "Forward and reverse traversals must be exact inverses. Head.previous and tail.next should be empty.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/Week9",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-09.md",
          "related": [
            125,
            126,
            127,
            128
          ],
          "packages": []
        },
        {
          "title": "Projects and final",
          "question": "Check 2¹⁰ in a powers report. Save and reload a booking and compare physical and digital contacts.",
          "answer": "Expect 1024 in both outputs. Persistence should preserve booking state and contact-specific fields. This is a suggested review week.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs501-programming/weeks/week-10.md",
          "related": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Board game selection",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/midterm",
          "related": [
            133,
            134,
            135
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Contact management",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/final",
          "related": [
            1,
            2,
            3,
            4
          ],
          "packages": []
        },
        {
          "label": "Project 1",
          "title": "Powers and exponent timing",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/project1",
          "related": [
            5,
            6,
            7,
            131
          ],
          "packages": []
        },
        {
          "label": "Project 2",
          "title": "Hotel booking and carwash service",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework/project2",
          "related": [
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs501-programming/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202022/CS%20501"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Final/Raut Mangesh.docx",
        "Final/signal_review.c",
        "Final/thread0.c",
        "README.md",
        "Week2/add.asm",
        "Week2/check_mips.py",
        "Week2/countdown.asm",
        "Week2/nsum.asm",
        "Week2/student_HW2_Project_1  .docx",
        "Week2/student_HW2_Project_1  /a.asm",
        "Week3/student-HW3-Project2/hw3.c",
        "Week4/HW-4-Assignment-3-UNIX  .docx",
        "Week4/student-HW-4-Assignment-3-UNIX  /etox.c",
        "Week5/data.txt",
        "Week5/file",
        "Week5/file.c",
        "Week5/output.txt",
        "Week6/student-HW-6-Project-5-Basic-Processes.docx",
        "Week6/student-HW-6-Project-5-Basic-Processes/chat.c",
        "Week7/HW-7-Project-6-Shell-Part-1-Solution.c",
        "Week7/shellex.c",
        "Week8/shellex.c",
        "Week9/Threads.c",
        "Week9/project9.c",
        "csapp.h",
        "practice/early.c",
        "practice/midterm.py",
        "practice/shell-review.patch",
        "shell_args.h",
        "verify.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "Threads.c",
        "coursework/Final/signal_review.c",
        "coursework/Final/thread0.c",
        "coursework/README.md",
        "coursework/Week2/a.asm",
        "coursework/Week3/hw3.c",
        "coursework/Week4/etox.c",
        "coursework/Week5/file.c",
        "coursework/Week6/chat.c",
        "coursework/Week7/shell_args.h",
        "coursework/Week8/collect.c",
        "coursework/Week9/Threads.c",
        "coursework/Week9/project9.c",
        "coursework/practice/early.c",
        "coursework/practice/midterm.py",
        "coursework/verify.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-00.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "Representation warm-up",
          "question": "Write the byte 255 in hexadecimal and compare it with an end-of-file marker.",
          "answer": "0xff is a valid byte. Keep the result of a character read in an int until the end-of-file check is complete.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/practice",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-01.md",
          "related": [
            26
          ],
          "packages": []
        },
        {
          "title": "MIPS",
          "question": "Trace a countdown from three. Test the boundary when the starting value is zero.",
          "answer": "Decide whether zero is printed. Verify that the branch condition terminates in both cases and compare the register trace with the contract.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-02.md",
          "related": [
            5,
            6,
            7,
            8,
            9,
            10
          ],
          "packages": []
        },
        {
          "title": "Three-digit numbers",
          "question": "Sum the cubes of each digit for every integer from 100 through 999.",
          "answer": "The matches are 153, 370, 371 and 407. Including 999 tests the loop boundary even though it is not a match.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-03.md",
          "related": [
            11
          ],
          "packages": []
        },
        {
          "title": "Series approximation",
          "question": "Evaluate the exponential series at x=1 through the term of degree 20.",
          "answer": "Expect about 2.7182818285. There are 21 terms including the constant. Reject a negative degree.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-04.md",
          "related": [
            12,
            13
          ],
          "packages": []
        },
        {
          "title": "Binary files",
          "question": "Read a file containing a zero byte, a space and the value 255. Give it a filename containing spaces.",
          "answer": "Verify all three bytes with a byte count. A zero in the data is not a terminator for binary I/O.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-05.md",
          "related": [
            14,
            15,
            16,
            17
          ],
          "packages": []
        },
        {
          "title": "Process communication",
          "question": "Run a local two-endpoint chat test with a pair of named pipes. Send two lines together.",
          "answer": "Each complete line should be delivered once. A read can return multiple lines or only part of one.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week6",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-06.md",
          "related": [
            18,
            19
          ],
          "packages": []
        },
        {
          "title": "Pipelines",
          "question": "Draw the flow from an input file through two programs into a result file.",
          "answer": "Only the first stage should take the redirected input. Only the last stage should own the output. Close unused pipe ends.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week7",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-07.md",
          "related": [
            20,
            21
          ],
          "packages": []
        },
        {
          "title": "Background work",
          "question": "Compare starting a background reader with blocking until it returns. Use a bounded handshake.",
          "answer": "The foreground must remain responsive. A completion signal establishes ordering more reliably than a fixed sleep.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week8",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-08.md",
          "related": [
            22
          ],
          "packages": []
        },
        {
          "title": "Threads",
          "question": "Count the two byte buffers in the public lab, then change one file to a missing path.",
          "answer": "The valid pair gives 1,259 bytes. An unreadable input is an error, not a successful partial count.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week9",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-09.md",
          "related": [
            23,
            24
          ],
          "packages": []
        },
        {
          "title": "Final review",
          "question": "Divide integers 0 through 1023 among 16 threads. Repeat for a count not divisible by 16.",
          "answer": "The first sum is 523,776. Distribute the remainder or use adjacent proportional endpoints to cover every value exactly once.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Final",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/cs503-systems-basics/weeks/week-10.md",
          "related": [
            1,
            2,
            3
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Supplemental midterm exercises",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/practice",
          "related": [
            27
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Threaded summation and final review",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Final",
          "related": [
            1,
            2,
            3
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Named pipes, shells, local chat and threaded file counting",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework/Week9",
          "related": [
            18,
            19,
            20,
            21,
            22,
            23,
            24
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/cs503-systems-basics/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202022/CS%20503"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Course materials/INFO 648 Spring 2022 Syllabus 031822(1).docx",
        "Course materials/Reflective_Evaluation_Fall2021.docx",
        "Course materials/Student paper example Program Evaluation Annotated Bibliography.docx",
        "Data review/ALLOCATIONS.md",
        "Data review/DATASET-REVIEW.html",
        "Data review/Data Sets Review short paper(1).docx",
        "Data review/Dataset.docx",
        "Data review/Datasets Review Rubric template.docx",
        "Data review/Healthcare Data Set Review example #1.docx",
        "Data review/Healthcare Data Set Review example #2.docx",
        "Data review/allocations.csv",
        "Data review/check_allocations.py",
        "Data review/weekly.csv",
        "Discussions/DB4.docx",
        "Discussions/DISCUSSION-PRACTICE.md",
        "Discussions/Forum- DB#3 (Week 5) Safety, Quality & Value; EBM & Guidelines .docx",
        "Discussions/db-5.docx",
        "Papers/Annotated Bibliography.docx",
        "Papers/Artificial Intelligence in Healthcare.docx",
        "Papers/BIBLIOGRAPHY-SUPPLEMENT.md",
        "Papers/Briefing Paper final.docx",
        "Papers/Briefing Paper.docx",
        "Papers/CPT.docx",
        "Papers/CPT.pptx",
        "Papers/WRITING-SUPPLEMENT.html",
        "README.md",
        "Team work/Group project info 648.pptx",
        "Team work/INFO-648 Team Purple.docx",
        "Team work/Peer Assessment form INFO 648.md",
        "Team work/Rehearsal.pptx",
        "Team work/Rubric for team project.docx",
        "Team work/TEAM-SUPPLEMENT.md",
        "Team work/Team Project v3.docx",
        "Team work/Tips for Working as a Team.docx",
        "Team work/rehearsal.py",
        "verify.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "allocations.py",
        "coursework/ALLOCATIONS.md",
        "coursework/DATASET-REVIEW.html",
        "coursework/DISCUSSION-PRACTICE.md",
        "coursework/README.md",
        "coursework/WRITING-SUPPLEMENT.html",
        "coursework/allocations.csv",
        "coursework/bibliography.md",
        "coursework/check_allocations.py",
        "coursework/discussions.md",
        "coursework/project.md",
        "coursework/reflection.md",
        "coursework/verify.py",
        "coursework/weekly.csv",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-00.md",
          "related": [
            1,
            2,
            3
          ],
          "packages": []
        },
        {
          "title": "Introduction and DB1",
          "question": "Describe a change from paper documentation to an electronic workflow. Identify one new source of error.",
          "answer": "Copying an earlier entry can preserve outdated information. A useful comparison considers both speed and review quality.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-01.md",
          "related": [
            15
          ],
          "packages": []
        },
        {
          "title": "Briefing paper",
          "question": "Turn a study abstract into a claim, a description of its population and one limitation.",
          "answer": "Separate the outcome measured by the authors from a recommendation you infer. Identify the evidence a decision maker still needs.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/WRITING-SUPPLEMENT.html",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-02.md",
          "related": [
            21,
            22
          ],
          "packages": []
        },
        {
          "title": "Standards and DB2",
          "question": "Map a structured terminology field to an order-entry workflow. Locate the point where a person checks it.",
          "answer": "A valid code may still describe the wrong action. Record both the terminology version and the human review step.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-03.md",
          "related": [
            15,
            23,
            24
          ],
          "packages": []
        },
        {
          "title": "Standards report",
          "question": "Compare a code system with the format used to transmit a message.",
          "answer": "The code describes meaning. The message structure defines where that meaning travels. Use fictional values for the exercise.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/WRITING-SUPPLEMENT.html",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-04.md",
          "related": [
            23,
            24
          ],
          "packages": []
        },
        {
          "title": "DB3 and proposal",
          "question": "Draft a team question with a defined population, task and outcome.",
          "answer": "For example, count report corrections before and after adding duplicate checks. Keep the time windows and denominator comparable.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-05.md",
          "related": [
            16,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35
          ],
          "packages": []
        },
        {
          "title": "Mid-course reflection",
          "question": "Identify one assumption in a team proposal and a small experiment that could disprove it.",
          "answer": "A missing-data assumption can be tested by counting expected versus observed region-week pairs. No original reflection is inferred.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-06.md",
          "related": [
            2
          ],
          "packages": []
        },
        {
          "title": "Dataset review",
          "question": "Compute totals from the two-region exercise, then remove one report.",
          "answer": "The valid comparison is a drop from 40 to 32. The incomplete week must fail validation before computing a percentage.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/DATASET-REVIEW.html",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-07.md",
          "related": [
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13
          ],
          "packages": []
        },
        {
          "title": "DB4 telehealth",
          "question": "Define the denominator for a remote-visit completion rate. Account for failed connections.",
          "answer": "Counting only connected visits omits access failures. Report attempted, connected and completed visits separately.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/discussions.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-08.md",
          "related": [
            14
          ],
          "packages": []
        },
        {
          "title": "Team project",
          "question": "Budget 9 minutes across 15 narrated slides. Compare the average with a full rehearsal.",
          "answer": "Nine minutes allows 36 seconds per slide on average. The local rehearsal has 551.57 seconds of narration. Timing excludes any live questions.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/project.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-09.md",
          "related": [
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35
          ],
          "packages": []
        },
        {
          "title": "DB5 and reflection",
          "question": "Write one evidence-based peer comment and one change you would make before repeating your project.",
          "answer": "Name the observed claim, explain its supporting evidence and identify a limitation. Keep individual evaluation records private.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/weeks/week-10.md",
          "related": [
            2,
            17
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Mid-course reflection exercise",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md",
          "related": [
            2
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Project review and reflection. No separate exam listed",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/reflection.md",
          "related": [
            2,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Team presentation study and weekly allocation analysis",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/03-spring-2022/info648-healthcare-informatics/coursework/project.md",
          "related": [
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/info648-healthcare-informatics",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/03-spring-2022/info648-healthcare-informatics/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Spring%202022/INFO%20648"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Handouts/CS_521_Final_2022.tex",
        "Handouts/CS_521_hw1_2022.tex",
        "Handouts/CS_521_hw2_2022.tex",
        "Handouts/CS_521_hw3_2022.tex",
        "Handouts/CS_521_hw4_2022.tex",
        "HeavyHitters.java",
        "MIDTERM-PRACTICE.md",
        "README.md",
        "build.py",
        "build/CS_521_Final_2022.pdf",
        "build/CS_521_hw1_2022.pdf",
        "build/CS_521_hw2_2022.pdf",
        "build/CS_521_hw3_2022.pdf",
        "build/CS_521_hw4_2022.pdf",
        "check_listings.py",
        "mat.h",
        "practice.py",
        "verify.py"
      ],
      "study": [
        "FILES.md",
        "HeavyHitters.java",
        "README.md",
        "coursework/MIDTERM-PRACTICE.md",
        "coursework/README.md",
        "coursework/final.md",
        "coursework/hw3.md",
        "coursework/hw4.md",
        "coursework/review.md",
        "coursework/verify.py",
        "practice.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-00.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "HW1 induction",
          "question": "Prove the sum of the first n odd integers is n² using the next term.",
          "answer": "The base case is one. Adding 2n+1 to n² produces (n+1)². State which value is assumed and which is proved.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-01.md",
          "related": [
            2,
            11
          ],
          "packages": []
        },
        {
          "title": "Growth comparison",
          "question": "Compare (log₂ n)² and n at n=16 and n=256.",
          "answer": "They meet at 16. At 256 the squared logarithm is 64. Sample values illustrate growth, but an eventual bound still needs proof.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-02.md",
          "related": [
            2,
            11
          ],
          "packages": []
        },
        {
          "title": "HW2 partitioning",
          "question": "Partition [4,2,4,1,5,4] around 4 using less-than, equal and greater-than regions.",
          "answer": "The region sizes are 2, 3 and 1. Recursing on the equal region would waste work.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-03.md",
          "related": [
            3,
            12
          ],
          "packages": []
        },
        {
          "title": "Selection",
          "question": "Use the deterministic selector to find the middle value of [7,1,9,1,3].",
          "answer": "Sorting gives [1,1,3,7,9]. The zero-based rank 2 is 3. Include duplicate values in your tests.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-04.md",
          "related": [
            3,
            12
          ],
          "packages": []
        },
        {
          "title": "Midterm practice",
          "question": "Expand T(n)=4T(n/4)+4n+4. Count the levels with nonconstant work.",
          "answer": "Each level contributes order n including all subproblems. There are log₄ n internal levels, giving order n log n.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/MIDTERM-PRACTICE.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-05.md",
          "related": [
            7
          ],
          "packages": []
        },
        {
          "title": "HW3 trees",
          "question": "Construct a search tree from preorder 8, 3, 1, 6, 10. List the inorder output.",
          "answer": "The sorted order is 1, 3, 6, 8, 10. In a valid preorder, once the right subtree begins no later key can be below the root.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw3.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-06.md",
          "related": [
            4,
            13
          ],
          "packages": []
        },
        {
          "title": "Graph traversal",
          "question": "Compare edges A→B, B→C, A→C with the same graph plus C→A.",
          "answer": "The first is acyclic even with two paths to C. A return to an active ancestor in the second graph closes a cycle.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw3.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-07.md",
          "related": [
            4,
            13
          ],
          "packages": []
        },
        {
          "title": "HW4 spanning trees",
          "question": "Apply Kruskal to edges AB=1, BC=2, AC=3 and CD=4.",
          "answer": "Keep AB and BC, skip AC because it closes a cycle, then take CD. The total is 7.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw4.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-08.md",
          "related": [
            5,
            14
          ],
          "packages": []
        },
        {
          "title": "Shortest paths",
          "question": "For A→B of cost 7, A→C of cost 2 and C→B of cost 3, reconstruct a shortest path to B.",
          "answer": "A→C→B costs 5. Compare both the distance and the predecessor sequence.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/hw4.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-09.md",
          "related": [
            5,
            14
          ],
          "packages": []
        },
        {
          "title": "Final review",
          "question": "Order compile dependencies and find the inclusive half-frequency winners of [1,2,1,2].",
          "answer": "A valid order places each prerequisite first. Both 1 and 2 occur twice. The outer-product C example is separate from graph ordering.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/final.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/weeks/week-10.md",
          "related": [
            1,
            10
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Supplemental practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/MIDTERM-PRACTICE.md",
          "related": [
            7
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Final topic review and student work",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/final.md",
          "related": [
            1,
            10
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Implementation exercises. No separate project identified.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/cs521-algorithms/coursework/review.md",
          "related": [
            6,
            17
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/cs521-algorithms",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/cs521-algorithms/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Summer%202022/CS521"
    },
    {
      "originals": [
        "Assignment 1/module A/A1_module_A.ipynb",
        "Assignment 1/module B/A1_module_B.ipynb",
        "Assignment 1/module C/A1_module_C-completed.ipynb",
        "Assignment 1/module C/A1_module_C.ipynb",
        "Assignment 2/A2-module-A.ipynb",
        "Assignment 2/module-A/A2-module-A-completed.ipynb",
        "Assignment 2/module-A/A2-module-A.ipynb",
        "Assignment 2/module-A/check_counts.py",
        "Assignment 2/module-A/img/A10-expected-output.png",
        "Assignment 2/module-A/img/A11-expected-output.png",
        "Assignment 2/module-A/img/A12-expected-output.png",
        "Assignment 2/module-A/img/A14-expected-output.png",
        "Assignment 2/module-A/img/A2-expected-output.png",
        "Assignment 2/module-A/img/A3-expected-output.png",
        "Assignment 2/module-A/img/A5-expected-output.png",
        "Assignment 2/module-A/img/A8-expected-output.png",
        "Assignment 2/module-A/img/A9-expected-output.png",
        "Assignment 2/module-B/A2-module-B-completed.ipynb",
        "Assignment 2/module-B/A2-module-B.ipynb",
        "Assignment 2/module-B/img/B11-expected-output.png",
        "Assignment 2/module-B/img/B13-expected-output.png",
        "Assignment 2/module-B/img/B18-expected-output.png",
        "Assignment 2/module-B/img/B7-expected-output.png",
        "Assignment 2/module-B/img/B8-expected-output.png",
        "Assignment 2/module-B/img/B9-expected-output.png",
        "Assignment 2/module-C/A2-module-C-completed.ipynb",
        "Assignment 2/module-C/A2-module-C.ipynb",
        "Assignment 2/module-C/img/c5-expected-output.png",
        "Assignment 2/module-D/A2-module-D-completed.ipynb",
        "Assignment 2/module-D/A2-module-D.ipynb",
        "Assignment 3/module A/A3_module_A-completed.ipynb",
        "Assignment 3/module A/A3_module_A.ipynb",
        "Assignment 3/module A/img/A10-expected-output.png",
        "Assignment 3/module A/img/A2-expected-output.png",
        "Assignment 3/module A/img/A3-expected-output.png",
        "Assignment 3/module A/img/A5-expected-output.png",
        "Assignment 3/module A/img/A9-expected-output.png",
        "Assignment 3/module A/img/SVM_margin.png",
        "Assignment 3/module B/A3_module_B-completed.ipynb",
        "Assignment 3/module B/A3_module_B.ipynb",
        "Assignment 4/A4-module-A-answer-key.ipynb",
        "Assignment 4/A4-module-B-answer-key.ipynb",
        "Assignment 4/module-A/module-A-completed.ipynb",
        "Assignment 4/module-A/module-A.ipynb",
        "Assignment 4/module-B/module-B-completed.ipynb",
        "Assignment 4/module-B/module-B-holdout.ipynb",
        "Assignment 4/module-B/module-B.ipynb",
        "COURSEWORK.md",
        "DSCI511 - Term Project/DSCI511 Project.ipynb",
        "DSCI511 - Term Project/README.txt",
        "DSCI511 - Term Project/Term Project Presentation.pptx",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/DSCI-521 Summer 2022 Emotion Detection From Text.pptx",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/DSCI_521_Group_Project_2022.ipynb",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/Readme.txt",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/check_emotion.py",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/emotion_cleaner.py",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/emotion_review.ipynb",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/grouped_emotions.py",
        "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/project-1.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/DSCI_521_Project_Scoping_Kriti_Cynthia_Ansumana.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/Phase_1_Report.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/data_exhibition.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/ca_missing.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/data.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/gender_dist.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/heart_disease_dist.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/sample_pop.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/thal_missing.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/Phase_1_Report.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/data_exhibition.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/ca_missing.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/data.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/gender_dist.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/heart_disease_dist.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/sample_pop.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/thal_missing.png",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Project Scoping.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project-1.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project-unpacked/project/ProjectScoping_&_EDA.ipynb",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project-unpacked/project/data/stroke.csv",
        "DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project/ProjectScoping_&_EDA.ipynb",
        "DSCI_521_Group_Project/josh separate project/DSCI 521 Emotion Detection.pptx",
        "DSCI_521_Group_Project/josh separate project/DSCI_521_Group_Project.ipynb",
        "DSCI_521_Group_Project/josh separate project/README.txt",
        "Guides/ANSWERS.md",
        "Guides/ASSESSMENTS.md",
        "Guides/PROJECT-REVIEW.md",
        "Guides/REFERENCE.md",
        "Matplotlib-figures/2A-01-cell-11.png",
        "Matplotlib-figures/2A-02-cell-16.png",
        "Matplotlib-figures/2A-03-cell-33.png",
        "Matplotlib-figures/2A-04-cell-47.png",
        "Matplotlib-figures/2A-05-cell-52.png",
        "Matplotlib-figures/2A-06-cell-58.png",
        "Matplotlib-figures/2A-07-cell-63.png",
        "Matplotlib-figures/2A-08-cell-66.png",
        "Matplotlib-figures/2A-09-cell-77.png",
        "Matplotlib-figures/2B-01-cell-30.png",
        "Matplotlib-figures/2B-02-cell-35.png",
        "Matplotlib-figures/2B-03-cell-38.png",
        "Matplotlib-figures/2B-04-cell-47.png",
        "Matplotlib-figures/2B-05-cell-57.png",
        "Matplotlib-figures/2B-06-cell-78.png",
        "Matplotlib-figures/2C-01-cell-26.png",
        "Matplotlib-figures/3A-01-cell-13.png",
        "Matplotlib-figures/3A-02-cell-18.png",
        "Matplotlib-figures/3A-03-cell-27.png",
        "Matplotlib-figures/3A-04-cell-42.png",
        "Matplotlib-figures/3A-05-cell-49.png",
        "Matplotlib-figures/4A-01-cell-10.png",
        "Matplotlib-figures/4A-02-cell-15.png",
        "Matplotlib-figures/4A-03-cell-15.png",
        "Matplotlib-figures/4A-04-cell-15.png",
        "Matplotlib-figures/Emotion-01-cell-9.png",
        "Matplotlib-figures/Emotion-02-cell-13.png",
        "Matplotlib-figures/Emotion-03-cell-17.png",
        "Matplotlib-figures/Emotion-04-cell-18.png",
        "Matplotlib-figures/Emotion-05-cell-19.png",
        "Matplotlib-figures/Emotion-06-cell-26.png",
        "Matplotlib-figures/Emotion-07-cell-53.png",
        "Matplotlib-figures/Emotion-08-cell-55.png",
        "Matplotlib-figures/Emotion-09-cell-56.png",
        "Matplotlib-figures/Emotion-10-cell-57.png",
        "Matplotlib-figures/Emotion-11-cell-59.png",
        "Matplotlib-figures/Emotion-12-cell-61.png",
        "Matplotlib-figures/Emotion-13-cell-62.png",
        "Matplotlib-figures/Emotion-14-cell-63.png",
        "Matplotlib-figures/index.html",
        "README.md",
        "assignment-requirements.txt",
        "check_answers.py",
        "check_reference.py",
        "emotion-requirements.txt",
        "practice_assessments.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/Assignment1.ipynb",
        "coursework/Assignment2.ipynb",
        "coursework/Assignment3.ipynb",
        "coursework/Assignment4.ipynb",
        "coursework/README.md",
        "coursework/a1a_locations.py",
        "coursework/a1b_context.py",
        "coursework/a1c_similarity.py",
        "coursework/a2a_series.py",
        "coursework/a2b_pay.py",
        "coursework/a2c_graph.py",
        "coursework/a2d_baskets.py",
        "coursework/a3a_separator.py",
        "coursework/a3b_probability.py",
        "coursework/a4a_projection.py",
        "coursework/a4b_sentiment.py",
        "coursework/degrees.png",
        "coursework/emotion.py",
        "coursework/practice.py",
        "coursework/requirements.txt",
        "coursework/valence.png",
        "coursework/verify.py",
        "overlap.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [
        "04-dsci521-data.zip",
        "04-dsci521-video.zip"
      ],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-00.md",
          "related": [
            84,
            85,
            86,
            87,
            129
          ],
          "packages": []
        },
        {
          "title": "Module 1A",
          "question": "Compare count vectors (10,20) and (20,40) before and after normalizing by their totals.",
          "answer": "The counts differ but the proportions agree. Choose counts for volume and proportions for composition.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-01.md",
          "related": [
            0
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Module 1B",
          "question": "Build a word-to-position index for “red blue red green”. Return one word of context on each side of red.",
          "answer": "The zero-based hits are 0 and 2. Clip the first window at the start instead of wrapping to the final word.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-02.md",
          "related": [
            1
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Module 1C",
          "question": "Exclude one query row from a similarity calculation. Test when the best match is the last remaining row.",
          "answer": "Apply the same mask to row IDs and features. Otherwise a correct similarity can be assigned to the wrong item.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-03.md",
          "related": [
            2,
            3
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Module 2A",
          "question": "Compute a daily weighted mean for scores 2 and 8 with counts 3 and 1.",
          "answer": "The weighted mean is 3.5. Averaging the two scores directly gives 5 and ignores the counts. A date alone cannot explain a change.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-04.md",
          "related": [
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Module 2B",
          "question": "Filter overtime and salary fields independently. Include one worker with salary but no overtime.",
          "answer": "Salary summaries should retain that worker unless the question explicitly limits the population to overtime recipients.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-05.md",
          "related": [
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Modules 2C and 2D",
          "question": "Use baskets [a,b], [a,b,c] and [a,c]. Calculate support for {a,b} and confidence of the rule b→a.",
          "answer": "The pair occurs in two of three baskets. Both baskets containing b also contain a. Deduplicate items within each basket.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-06.md",
          "related": [
            25,
            26,
            27,
            28,
            29
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Modules 3A and 3B",
          "question": "Check the denominator behind a group rate. Distinguish disjoint events from independent events.",
          "answer": "Two positive-probability events that never coincide cannot be independent. Their joint probability is zero while their product is positive.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment3.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-07.md",
          "related": [
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Module 4A",
          "question": "Fit dimensionality reduction on training digits only. Choose the fewest components reaching 95% explained variance.",
          "answer": "Use cumulative explained variance on the training data. Apply the fitted transform to held-out digits without refitting.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-08.md",
          "related": [
            40,
            42,
            43
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Module 4B",
          "question": "Contrast a vocabulary fitted on all texts with one fitted on the training split alone.",
          "answer": "An unseen feature cannot enter the second vocabulary. Compare the same held-out labels, keeping the split fixed.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/Assignment4.ipynb",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-09.md",
          "related": [
            41,
            44,
            45,
            46
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "title": "Emotion project",
          "question": "Group duplicate texts before splitting, then repeat the audit using feature vectors.",
          "answer": "In the local analysis 36 held-out vectors still matched training vectors. Excluding them moved accuracy from 33.07% to 33.05%. A small change still merits disclosure.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/emotion.py",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/weeks/week-10.md",
          "related": [
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58
          ],
          "packages": [
            "04-dsci521-data.zip",
            "04-dsci521-video.zip"
          ]
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Recipe analysis practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/practice.py",
          "related": [
            133
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "label": "Final",
          "title": "Feature evaluation practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/practice.py",
          "related": [
            133
          ],
          "packages": [
            "04-dsci521-data.zip"
          ]
        },
        {
          "label": "Project",
          "title": "Emotion classification and grouped holdout study",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/04-summer-2022/dsci521-data-analysis/coursework/emotion.py",
          "related": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": [
            "04-dsci521-data.zip",
            "04-dsci521-video.zip"
          ]
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/dsci521-data-analysis",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/04-summer-2022/dsci521-data-analysis/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Summer%202022/DSCI521"
    },
    {
      "originals": [
        "Assignments/A1.docx",
        "Assignments/A2.docx",
        "Assignments/A3 New.docx",
        "Assignments/A3.docx",
        "Assignments/a1-review.sql",
        "Assignments/a1.sql",
        "Assignments/a1answers.sql",
        "Assignments/a2-review.sql",
        "Assignments/a2.sql",
        "Assignments/a2answers.sql",
        "Assignments/a3.txt",
        "Assignments/a3answers.docx",
        "Assignments/check_schedules.py",
        "Assignments/check_sql.py",
        "Assignments/check_university.py",
        "Assignments/set_a1.sql",
        "Assignments/university.html",
        "Assignments/university.png",
        "Assignments/university.sql",
        "Assignments/university_example.sql",
        "COURSEWORK.md",
        "README.md"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "catalog.sql",
        "check.py",
        "coursework/README.md",
        "coursework/a1-review.sql",
        "coursework/a1.sql",
        "coursework/a2-review.sql",
        "coursework/a2.sql",
        "coursework/a3-original.txt",
        "coursework/a3.txt",
        "coursework/check_schedules.py",
        "coursework/check_university.py",
        "coursework/model.md",
        "coursework/practice.md",
        "coursework/shop.sql",
        "coursework/traces.txt",
        "coursework/university.sql",
        "coursework/university_example.sql",
        "coursework/verify.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-00.md",
          "related": [
            15
          ],
          "packages": []
        },
        {
          "title": "A1 selection",
          "question": "Search a fictional product description for a singular bottle as well as plural bottles. Add a negative example.",
          "answer": "Both bottle and bottles should match the intended rule. Decide whether bottleneck belongs before writing a substring condition.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a1.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-01.md",
          "related": [
            0,
            4,
            5,
            6
          ],
          "packages": []
        },
        {
          "title": "A1 joins",
          "question": "Join orders to their lines. Compare the count of order IDs with the count of distinct IDs.",
          "answer": "An order with three lines repeats its ID three times. Choose the unit of analysis before counting.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a1-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-02.md",
          "related": [
            0,
            4,
            5,
            6
          ],
          "packages": []
        },
        {
          "title": "A1 arithmetic",
          "question": "Compute a total from two prices of 199 cents and one of 250 cents. Format only at the end.",
          "answer": "The total is 648 cents. If applying fractional discounts, state whether rounding occurs per line or per order.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a1-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-03.md",
          "related": [
            0,
            4,
            5,
            6
          ],
          "packages": []
        },
        {
          "title": "A2 grouping",
          "question": "Create two customers with the same display name. Give each a different order.",
          "answer": "Two customer IDs must yield two groups. Grouping solely by name merges unrelated customers.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a2.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-04.md",
          "related": [
            1,
            7,
            8,
            9
          ],
          "packages": []
        },
        {
          "title": "A2 missing values",
          "question": "Compare COUNT(*) and COUNT(product.id) for a category with no products after a left join.",
          "answer": "The first gives one placeholder row. The second gives zero products. SUM of the missing column needs an explicit default.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a2-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-05.md",
          "related": [
            1,
            7,
            8,
            9
          ],
          "packages": []
        },
        {
          "title": "A2 ranking",
          "question": "Construct two cities tied for the highest number of customers and a third with missing city data.",
          "answer": "Return both leaders if the specification allows ties. Decide whether unknown locations form a separate group.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a2-review.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-06.md",
          "related": [
            1,
            7,
            8,
            9
          ],
          "packages": []
        },
        {
          "title": "A3 conflicts",
          "question": "Compare R1(A), W2(A), R2(B), W1(B). Draw an arrow for each conflicting order.",
          "answer": "The operations on A give 1→2. The operations on B give 2→1. A directed cycle prevents conflict serializability.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a3-original.txt",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-07.md",
          "related": [
            2,
            3,
            10,
            11
          ],
          "packages": []
        },
        {
          "title": "A3 serial orders",
          "question": "Switch the final two operations in the previous schedule and recompute the graph.",
          "answer": "The conflict on B now points from 1 to 2, agreeing with A. A topological ordering gives transaction 1 followed by 2.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/a3.txt",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-08.md",
          "related": [
            2,
            3,
            10,
            11
          ],
          "packages": []
        },
        {
          "title": "University model",
          "question": "Distinguish a course from a section offered in a particular term. Model an enrollment.",
          "answer": "The same catalog number can have several sections. A student and a specific section jointly identify the enrollment.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/model.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-09.md",
          "related": [
            16,
            17,
            18,
            19
          ],
          "packages": []
        },
        {
          "title": "Constraint review",
          "question": "Test a positive enrollment, a duplicate enrollment and a nonexistent section in independent transactions.",
          "answer": "A valid row succeeds. Uniqueness rejects the duplicate, and a foreign key rejects the missing section. Roll back test data between cases.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/university.sql",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/weeks/week-10.md",
          "related": [
            16,
            17,
            18,
            19
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Query practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/practice.md",
          "related": [
            0,
            1,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Transaction schedule practice. No original exam located",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/practice.md",
          "related": [
            2,
            3,
            10,
            11
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "University database extension for practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs500-databases/coursework/university_example.sql",
          "related": [
            16,
            17,
            18,
            19
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs500-databases",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs500-databases/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202023/CS500"
    },
    {
      "originals": [
        "COURSEWORK.md",
        "Project/Graphical User Interfaces(EvaluationReport).docx",
        "Project/REVIEW.md",
        "README.md",
        "a0/run.py",
        "a0/static/img/goat1-sm.jpg",
        "a0/static/lib/bootstrap/LICENSE.txt",
        "a0/static/lib/bootstrap/bootstrap.min.css",
        "a0/static/lib/bootstrap/bootstrap.min.css.map",
        "a0/static/lib/bootstrap/bootstrap.min.js",
        "a0/static/lib/bootstrap/bootstrap.min.js.map",
        "a0/static/lib/jquery/LICENSE.txt",
        "a0/static/lib/jquery/jquery.min.js",
        "a0/static/lib/jquery/jquery.min.map",
        "a0/templates/base.html",
        "a0/templates/home.html",
        "a1/data/data.txt",
        "a1/run.py",
        "a1/static/css/base.css",
        "a1/static/img/bike-icon.svg",
        "a1/static/img/bikes/euromini.jpg",
        "a1/static/img/bikes/huffy.jpg",
        "a1/static/img/bikes/mongoose.jpg",
        "a1/static/img/bikes/razor.jpg",
        "a1/static/img/bikes/roadmaster.jpg",
        "a1/static/img/bikes/shaofu.jpg",
        "a1/static/img/bikes/sixthreezero.jpg",
        "a1/static/img/bikes/swagtron.jpg",
        "a1/static/img/bikes/tricycle.jpg",
        "a1/static/img/bikes/unicycle.jpg",
        "a1/static/img/goat0.png",
        "a1/static/img/goat1.jpg",
        "a1/static/img/philly.jpg",
        "a1/static/lib/bootstrap/LICENSE.txt",
        "a1/static/lib/bootstrap/bootstrap.min.css",
        "a1/static/lib/bootstrap/bootstrap.min.css.map",
        "a1/static/lib/bootstrap/bootstrap.min.js",
        "a1/static/lib/bootstrap/bootstrap.min.js.map",
        "a1/static/lib/jquery/LICENSE.txt",
        "a1/static/lib/jquery/jquery.min.js",
        "a1/static/lib/jquery/jquery.min.map",
        "a1/static/lib/popper/LICENSE.txt",
        "a1/static/lib/popper/popper.min.js",
        "a1/static/lib/popper/popper.min.js.map",
        "a1/templates/about.html",
        "a1/templates/base.html",
        "a1/templates/bikes.html",
        "a1/templates/home.html",
        "a2/bikes.db",
        "a2/db.py",
        "a2/dev/bikes.csv",
        "a2/dev/create_db.txt",
        "a2/dev/rebuild.sql",
        "a2/run.py",
        "a2/static/css/base.css",
        "a2/static/img/bike-icon.svg",
        "a2/static/img/bikes/euromini.jpg",
        "a2/static/img/bikes/huffy.jpg",
        "a2/static/img/bikes/mongoose.jpg",
        "a2/static/img/bikes/razor.jpg",
        "a2/static/img/bikes/roadmaster.jpg",
        "a2/static/img/bikes/shaofu.jpg",
        "a2/static/img/bikes/sixthreezero.jpg",
        "a2/static/img/bikes/swagtron.jpg",
        "a2/static/img/bikes/tricycle.jpg",
        "a2/static/img/bikes/unicycle.jpg",
        "a2/static/img/philly.jpg",
        "a2/static/js/rentView.js",
        "a2/static/lib/bootstrap/LICENSE.txt",
        "a2/static/lib/bootstrap/bootstrap.min.css",
        "a2/static/lib/bootstrap/bootstrap.min.css.map",
        "a2/static/lib/bootstrap/bootstrap.min.js",
        "a2/static/lib/bootstrap/bootstrap.min.js.map",
        "a2/static/lib/jquery/LICENSE.txt",
        "a2/static/lib/jquery/jquery.min.js",
        "a2/static/lib/jquery/jquery.min.map",
        "a2/static/lib/popper/LICENSE.txt",
        "a2/static/lib/popper/popper.min.js",
        "a2/static/lib/popper/popper.min.js.map",
        "a2/templates/about.html",
        "a2/templates/base.html",
        "a2/templates/home.html",
        "a2/templates/rent.html",
        "a2/test_rent.py",
        "check_browser.cjs",
        "check_browser.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/README.md",
        "coursework/a0/run.py",
        "coursework/a0/templates/base.html",
        "coursework/a0/templates/home.html",
        "coursework/a1/run.py",
        "coursework/a1/static/css/base.css",
        "coursework/a1/templates/about.html",
        "coursework/a1/templates/base.html",
        "coursework/a1/templates/bikes.html",
        "coursework/a1/templates/home.html",
        "coursework/a2/db.py",
        "coursework/a2/run.py",
        "coursework/a2/static/css/base.css",
        "coursework/a2/static/js/rentView.js",
        "coursework/a2/templates/about.html",
        "coursework/a2/templates/base.html",
        "coursework/a2/templates/home.html",
        "coursework/a2/templates/rent.html",
        "coursework/a2/test_rent.py",
        "coursework/evaluation.md",
        "coursework/verify.py",
        "index.html",
        "station.js",
        "test.js",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-00.md",
          "related": [
            0
          ],
          "packages": []
        },
        {
          "title": "A0 interaction",
          "question": "Activate a control with the keyboard. Observe both the visible label and keyboard focus.",
          "answer": "A visible response does not guarantee usable keyboard interaction. Track which element receives the next key.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a0",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-01.md",
          "related": [
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15
          ],
          "packages": []
        },
        {
          "title": "A0 semantics",
          "question": "Review every link and button. Replace any empty navigation action with meaningful text or a real destination.",
          "answer": "A button changes state. A link should provide a destination. An empty link can unexpectedly scroll the page.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a0",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-02.md",
          "related": [
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15
          ],
          "packages": []
        },
        {
          "title": "A1 catalog",
          "question": "Build a small catalog with name, frame size and availability. Compare two entries with different measurement units.",
          "answer": "Attach the unit to the heading or each value. Bare numbers cannot establish that the frame sizes are comparable.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-03.md",
          "related": [
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47
          ],
          "packages": []
        },
        {
          "title": "A1 responsive layout",
          "question": "Test the catalog at 320, 390, 768 and 1280 CSS pixels. Check navigation at each width.",
          "answer": "The page should fit the viewport and preserve labels and controls. A collapsed menu needs an accessible toggle.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-04.md",
          "related": [
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47
          ],
          "packages": []
        },
        {
          "title": "A2 inventory",
          "question": "Starting at three, attempt four rentals and then four returns.",
          "answer": "Expect 2,1,0,0 followed by 1,2,3,3. The final action in each direction must leave the stock unchanged.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-05.md",
          "related": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": []
        },
        {
          "title": "A2 persistence",
          "question": "Compare state after a page reload between an in-memory interface and a database-backed version.",
          "answer": "Local variables reset when the page reloads. Stored quantities should be loaded again from the authoritative source.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-06.md",
          "related": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": []
        },
        {
          "title": "A2 concurrency",
          "question": "Two clients see one bike left. Sketch how the server can guarantee only one success.",
          "answer": "Use an atomic conditional decrement where stock is positive. The affected-row count distinguishes the winner from the stale request.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-07.md",
          "related": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": []
        },
        {
          "title": "Evaluation protocol",
          "question": "Ask a tester to rent and return a bike without naming the button. Define success in advance.",
          "answer": "The task ends when the original count is restored. Observe errors, focus changes and completion time without coaching.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-08.md",
          "related": [
            1,
            2
          ],
          "packages": []
        },
        {
          "title": "Project review",
          "question": "Inspect the controls at zero stock using the keyboard. Observe where focus goes after the last available rental.",
          "answer": "The current button remains reachable. The unavailable state is conveyed programmatically and the handler must refuse the action.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-09.md",
          "related": [
            1,
            2,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": []
        },
        {
          "title": "Final reflection",
          "question": "Separate a finding from a prediction. Identify one behavior that still needs a real device test.",
          "answer": "A headless browser can measure overflow. It cannot establish a participant’s comfort or the quality of a specific screen reader’s announcements.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/weeks/week-10.md",
          "related": [
            1,
            2
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Interface practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md",
          "related": [
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Rental flow practice. No original exam located",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework/a2",
          "related": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Reconstructed evaluation and rental application",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs530-user-interfaces/coursework/evaluation.md",
          "related": [
            1,
            2,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83
          ],
          "packages": []
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs530-user-interfaces/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202023/CS530"
    },
    {
      "originals": [
        "A1/Screenshot 2023-03-30 at 7.22.40 AM.png",
        "A1/dis.c",
        "A2/Screenshot 2023-03-30 at 7.23.07 AM.png",
        "A2/devprog.c",
        "A2/dis.c",
        "A2/quantum.h",
        "A2/test1.b",
        "A3/alloc.c",
        "A4/kbd.c",
        "A5/devskel.c",
        "COURSEWORK.md",
        "README.md",
        "Written work/CS543 Final.docx",
        "Written work/Midterm OS.docx",
        "Written work/Problem Set 1 CS543.docx",
        "Written work/Problem Set 2 CS543.docx",
        "Written work/p2.png",
        "check_coursework.py",
        "exam_controller.c",
        "integration/README.md",
        "integration/build.py",
        "integration/build.txt",
        "integration/check.b",
        "integration/course.sha256",
        "integration/debian.sha256",
        "integration/extended.txt",
        "integration/guest-init",
        "integration/host_checks.c",
        "integration/host_checks.py",
        "integration/native.sh",
        "integration/pc.py",
        "integration/pc.txt",
        "test_written.py"
      ],
      "study": [
        "FILES.md",
        "README.md",
        "coursework/A1/dis.c.patch",
        "coursework/A2/devprog.c.patch",
        "coursework/A2/dis.c.patch",
        "coursework/A2/quantum.h",
        "coursework/A2/test1.b",
        "coursework/A3/alloc.c.patch",
        "coursework/A4/kbd.c.patch",
        "coursework/A5/mirror.inc",
        "coursework/README.md",
        "coursework/integration/build.txt",
        "coursework/integration/check.b",
        "coursework/integration/extended.txt",
        "coursework/integration/host_checks.c",
        "coursework/integration/host_checks.py",
        "coursework/integration/pc.txt",
        "coursework/integration/results.sha256",
        "coursework/verify.py",
        "coursework/written.md",
        "exam_controller.c",
        "test_written.py",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [
        "05-cs543-inferno.zip",
        "05-cs543-video.zip"
      ],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-00.md",
          "related": [
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": []
        },
        {
          "title": "A1 build time",
          "question": "Convert 90,061 seconds since an epoch to a UTC time of day by taking the remainder modulo 86,400.",
          "answer": "The remainder is 3,661 seconds or 01:01:01. A build timestamp is distinct from a process start time.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-01.md",
          "related": [
            0,
            1
          ],
          "packages": []
        },
        {
          "title": "A2 scheduling",
          "question": "Grow a time slice by half, rounding the increment upward. Start at one and apply a ceiling of 9,000.",
          "answer": "The first values are 1, 2, 3, 5, 8. Rounding downward leaves one unchanged. Enforce the cap after growth.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-02.md",
          "related": [
            2,
            3,
            4,
            5,
            6
          ],
          "packages": []
        },
        {
          "title": "Problem set 1",
          "question": "Model two workers taking locks X and Y in opposite orders. Can rejecting the last request alone clear a deadlock?",
          "answer": "No. Each may still hold the lock needed by the other. Use a consistent acquisition order or release resources on rollback.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-03.md",
          "related": [
            14
          ],
          "packages": []
        },
        {
          "title": "A3 allocation",
          "question": "Remove the indexed block from a ring of three free blocks of equal size.",
          "answer": "Advance the index to another member. When the final block leaves, clear the slot. Check both the ring and its parent tree.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-04.md",
          "related": [
            7
          ],
          "packages": []
        },
        {
          "title": "Midterm review",
          "question": "Represent a compare-and-swap that observes 3, expects 2 and proposes 7.",
          "answer": "The memory stays 3 on failure. Keep the observed value available so the caller can decide whether to retry.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-05.md",
          "related": [
            13
          ],
          "packages": []
        },
        {
          "title": "Problem set 2",
          "question": "Estimate average rotational delay for 3,600 and 10,000 revolutions per minute.",
          "answer": "Half a revolution takes 30,000 divided by RPM milliseconds. The respective delays are 8.33 and 3 milliseconds before seek or transfer.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-06.md",
          "related": [
            15,
            16
          ],
          "packages": []
        },
        {
          "title": "A4 keyboard",
          "question": "Type asdf with one keyboard layout, toggle to Dvorak and type the same physical keys. Toggle back.",
          "answer": "The Dvorak mapping produces aoeu. Verify uppercase separately and ensure the second toggle restores asdf.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-07.md",
          "related": [
            8
          ],
          "packages": [
            "05-cs543-inferno.zip"
          ]
        },
        {
          "title": "A5 mirrored storage",
          "question": "Trace a successful bind followed by a duplicate-path bind. Decide what the next read should use.",
          "answer": "Reject the second request and keep the last valid pair. Two different names may still refer to one file.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-08.md",
          "related": [
            9
          ],
          "packages": [
            "05-cs543-inferno.zip",
            "05-cs543-video.zip"
          ]
        },
        {
          "title": "A5 project",
          "question": "Consider a failed second write after a successful first write. Explain what the reader could observe.",
          "answer": "The files can diverge. Path lifetime checks prevent stale references but cannot provide crash recovery. A recovery protocol needs durable state.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/integration",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-09.md",
          "related": [
            9,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": [
            "05-cs543-inferno.zip",
            "05-cs543-video.zip"
          ]
        },
        {
          "title": "Final controller",
          "question": "Calculate how many sectors a two-byte read at offset 511 requires when sectors contain 512 bytes.",
          "answer": "The read covers offsets 511 and 512 in two sectors. A zero-byte read needs no transfer. Test the final byte of the disk separately.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/weeks/week-10.md",
          "related": [
            12,
            18
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Worked operating systems topics",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/coursework/written.md",
          "related": [
            13
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Controller model and worked final topics",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/05-winter-2023/cs543-operating-systems/exam_controller.c",
          "related": [
            12,
            18
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "A5 mirrored storage. No distinct capstone located.",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework/A5",
          "related": [
            9,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31
          ],
          "packages": [
            "05-cs543-inferno.zip",
            "05-cs543-video.zip"
          ]
        }
      ],
      "guide": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems",
      "files": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/05-winter-2023/cs543-operating-systems/coursework",
      "archive": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/archive/Winter%202023/CS543"
    },
    {
      "originals": [
        "Automatic-results/auto-page1.png",
        "Automatic-results/auto-page2.png",
        "Automatic-results/corners1.csv",
        "Automatic-results/corners2.csv",
        "COURSEWORK.md",
        "Final Project CV583/Automatic borders for Image 1.png",
        "Final Project CV583/Automatic borders for Image 2.png",
        "Final Project CV583/Detected Peaks for Image 1.png",
        "Final Project CV583/Detected Peaks for Image 2.png",
        "Final Project CV583/Edge Image 1.png",
        "Final Project CV583/Edge Image 2.png",
        "Final Project CV583/Hough Transform for Line Image 1.png",
        "Final Project CV583/Hough Transform for Line Image 2.png",
        "Final Project CV583/Manual borders for Image 1.png",
        "Final Project CV583/Manual borders for Image 2.png",
        "Final Project CV583/README.txt",
        "Final Project CV583/Rectified Image 1.png",
        "Final Project CV583/Rectified Image 2.png",
        "Final Project CV583/automatic_borders.py",
        "Final Project CV583/check_geometry.py",
        "Final Project CV583/finalproject.latex",
        "Final Project CV583/finalprojectimage1.m",
        "Final Project CV583/finalprojectimage2.m",
        "Final Project CV583/input1.png",
        "Final Project CV583/input2.png",
        "Final Project CV583/rectifyPage.m",
        "Guides/ASSESSMENTS.md",
        "Guides/FINAL.md",
        "Guides/HW1-3.md",
        "Guides/HW4-5.md",
        "HW1/Blue_Channel_Histogram.jpg",
        "HW1/Green_Channel_Histogram.jpg",
        "HW1/HW1.tex",
        "HW1/Readme HW1.txt",
        "HW1/Red_Channel_Histogram.jpg",
        "HW1/binary_25_t.jpg",
        "HW1/binary_50_t.jpg",
        "HW1/binary_75_t.jpg",
        "HW1/gamma_0.2.jpg",
        "HW1/gamma_1.jpg",
        "HW1/gamma_50.jpg",
        "HW1/grayscale histogram.jpg",
        "HW1/grayscale.jpg",
        "HW1/hue_image.jpg",
        "HW1/hw1.m",
        "HW1/input_1.jpg",
        "HW1/mappings.jpg",
        "HW2/3X3 sigma-2.png",
        "HW2/5X5 sigma-3.png",
        "HW2/7X7 sigma-4.png",
        "HW2/9X9 sigma-1.png",
        "HW2/Gradient magnititude image.png",
        "HW2/HW2.m",
        "HW2/HW2.tex",
        "HW2/Hysterisis edge image.png",
        "HW2/Readme HW2.txt",
        "HW2/Smoothed image.png",
        "HW2/circles1.gif",
        "HW2/hysteresis.png",
        "HW2/input_1_example.jpg",
        "HW2/magnitude-filter.png",
        "HW2/magnitude.png",
        "HW2/nms_mag.png",
        "HW2/non-maximum suppression.png",
        "HW2/original_grayscale_image.jpg",
        "HW2/part1.png",
        "HW2/part3.png",
        "HW2/x-filter.png",
        "HW2/x.png",
        "HW2/y-filter.png",
        "HW2/y.png",
        "HW3/Dectected circle.png",
        "HW3/HW3.m",
        "HW3/HW3.tex",
        "HW3/Readme HW3.txt",
        "HW3/check_circles.py",
        "HW3/circles.gif",
        "HW3/line of part 3.png",
        "HW3/part2.png",
        "HW3/part3.png",
        "HW3/part4.png",
        "HW3/part5.png",
        "HW3/part6.png",
        "HW3/testMajorCircles.m",
        "HW4/HW4.m",
        "HW4/HW4.tex",
        "HW4/ReadMe HW4.txt",
        "HW4/check_archive.py",
        "HW4/computeEnergy.m",
        "HW4/energy.png",
        "HW4/image1 350 300.png",
        "HW4/image1 550 350.png",
        "HW4/image2 350 300.png",
        "HW4/image2 550 350.png",
        "HW4/input_1.png",
        "HW4/input_2.png",
        "HW4/masks.png",
        "HW4/optimalSeam.m",
        "HW4/removeSeam.m",
        "HW4/resizeSamples.m",
        "HW4/seam.png",
        "HW4/seamCarvingVideo.m",
        "HW4/testHW4.m",
        "HW5/CarData/Evaluator.java",
        "HW5/CarData/Evaluator_Scale.java",
        "HW5/CarData/README.txt",
        "HW5/CarData/grayscale_histograms.mat",
        "HW5/CarData/trueLocations.txt",
        "HW5/CarData/trueLocations_Scale.txt",
        "HW5/Gists.png",
        "HW5/Grayscale Histogram.png",
        "HW5/HW5.m",
        "HW5/HW5.tex",
        "HW5/HW5ReadMe.txt",
        "HW5/check_inputs.py",
        "HW5/evaluate_scenes.py",
        "HW5/feature_vectors.mat",
        "HW5/labels.mat",
        "HW5/new graph.png",
        "HW5/theory.m",
        "Hough-results/auto-page1.png",
        "Hough-results/auto-page2.png",
        "Hough-results/corners1.csv",
        "Hough-results/corners2.csv",
        "MATLAB-results/Gradient.png",
        "MATLAB-results/Grayscale.png",
        "MATLAB-results/page1.png",
        "MATLAB-results/page2.png",
        "MATLAB-results/verification.txt",
        "Octave-results/page1.png",
        "Octave-results/page2.png",
        "Octave-results/verification.txt",
        "README.md",
        "build/HW1.pdf",
        "build/HW2.pdf",
        "build/HW3.pdf",
        "build/HW4.pdf",
        "build/HW5.pdf",
        "build/finalproject.pdf",
        "build_reports.py",
        "check_practice.py",
        "run-octave",
        "supplements/build.py",
        "supplements/testPanels.m",
        "supplements/worked.pdf",
        "supplements/worked.tex",
        "verifyCourse.m",
        "verifyNative.m"
      ],
      "study": [
        "FILES.md",
        "HW4.m",
        "README.md",
        "computeEnergy.m",
        "coursework/Final Project CV583/automatic_borders.py",
        "coursework/Final Project CV583/check_geometry.py",
        "coursework/Final Project CV583/finalprojectimage1.m",
        "coursework/Final Project CV583/finalprojectimage2.m",
        "coursework/Final Project CV583/rectifyPage.m",
        "coursework/Guides/ASSESSMENTS.md",
        "coursework/HW1/hw1.m",
        "coursework/HW2/HW2.m",
        "coursework/HW3/HW3.m",
        "coursework/HW3/check_circles.py",
        "coursework/HW3/testMajorCircles.m",
        "coursework/HW4/HW4.m",
        "coursework/HW4/check_archive.py",
        "coursework/HW4/computeEnergy.m",
        "coursework/HW4/optimalSeam.m",
        "coursework/HW4/removeSeam.m",
        "coursework/HW4/resizeSamples.m",
        "coursework/HW4/seamCarvingVideo.m",
        "coursework/HW4/testHW4.m",
        "coursework/HW5/HW5.m",
        "coursework/HW5/check_inputs.py",
        "coursework/HW5/evaluate_scenes.py",
        "coursework/HW5/theory.m",
        "coursework/README.md",
        "coursework/check_practice.py",
        "coursework/supplements/testPanels.m",
        "coursework/verify.py",
        "coursework/verifyCourse.m",
        "coursework/verifyNative.m",
        "coursework/verifySynthetic.m",
        "optimalSeam.m",
        "removeSeam.m",
        "resizeSamples.m",
        "sampleImage.m",
        "testHW4.m",
        "weeks/week-00.md",
        "weeks/week-01.md",
        "weeks/week-02.md",
        "weeks/week-03.md",
        "weeks/week-04.md",
        "weeks/week-05.md",
        "weeks/week-06.md",
        "weeks/week-07.md",
        "weeks/week-08.md",
        "weeks/week-09.md",
        "weeks/week-10.md"
      ],
      "packages": [
        "06-cs583-images.zip",
        "06-cs583-video.zip"
      ],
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
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-00.md",
          "related": [
            4
          ],
          "packages": []
        },
        {
          "title": "HW1 intensity",
          "question": "Compare thresholding an 8-bit image at 128 with thresholding a normalized image.",
          "answer": "Use 128/255 for the same cutoff after normalization. State whether equality belongs to the foreground.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-01.md",
          "related": [
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            133
          ],
          "packages": []
        },
        {
          "title": "HW1 color",
          "question": "Shift hue by 50 degrees in normalized HSV. Test a starting angle of 340 degrees.",
          "answer": "Add 50/360 and wrap modulo one. The resulting angle is 30 degrees. Compare saturation and value separately.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW1",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-02.md",
          "related": [
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            133
          ],
          "packages": []
        },
        {
          "title": "HW2 smoothing",
          "question": "Apply a normalized Gaussian to a constant patch, then compute the interior Sobel response.",
          "answer": "The constant interior stays constant, so its gradient should vanish. Border padding can introduce artificial responses at the edges.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-03.md",
          "related": [
            47,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            134
          ],
          "packages": []
        },
        {
          "title": "HW2 edges",
          "question": "Place weak responses next to a strong edge and add a disconnected weak pixel. Run hysteresis.",
          "answer": "Connected weak responses survive. The isolated weak response should disappear. Repeat with a chain longer than one pixel.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW2",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-04.md",
          "related": [
            47,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            134
          ],
          "packages": []
        },
        {
          "title": "HW3 Hough voting",
          "question": "Generate a line and a circle of known geometry. Compare a detected peak with its known parameters.",
          "answer": "Compare circles by center and radius. For lines, account for the equivalence of opposite normals with opposite signed distances.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW3",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-05.md",
          "related": [
            71,
            72,
            73,
            74,
            75,
            76,
            77,
            78,
            79,
            80,
            81,
            82,
            83,
            135
          ],
          "packages": []
        },
        {
          "title": "HW4 dynamic programming",
          "question": "For the energy rows [5,1,6], [1,9,2], [9,2,7], [6,8,1], find the cheapest connected vertical path.",
          "answer": "One-based columns 2,1,2,3 give cost 5. Confirm by enumerating all legal paths on the tiny array.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-06.md",
          "related": [
            84,
            85,
            86,
            87,
            88,
            89,
            90,
            91,
            92,
            93,
            94,
            95,
            96,
            97,
            98,
            99,
            100,
            101,
            102,
            136
          ],
          "packages": [
            "06-cs583-video.zip"
          ]
        },
        {
          "title": "HW4 video",
          "question": "Remove one seam per iteration and emit a frame before each removal. Stop at one remaining column.",
          "answer": "A 1,600-column input produces 1,599 frames. A 926-column input produces 925. Pad the display frame independently of the working image.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW4",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-07.md",
          "related": [
            84,
            85,
            86,
            87,
            88,
            89,
            90,
            91,
            92,
            93,
            94,
            95,
            96,
            97,
            98,
            99,
            100,
            101,
            102,
            136
          ],
          "packages": [
            "06-cs583-video.zip"
          ]
        },
        {
          "title": "HW5 classification",
          "question": "Compare grayscale and gradient histograms using the same training and validation image lists.",
          "answer": "The local car checks yielded 65.43% and 92.86% respectively. Keep these historical measurements distinct from results on generated samples.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-08.md",
          "related": [
            103,
            104,
            105,
            106,
            107,
            108,
            109,
            110,
            111,
            112,
            113,
            114,
            115,
            116,
            117,
            118,
            119,
            137
          ],
          "packages": [
            "06-cs583-images.zip"
          ]
        },
        {
          "title": "HW5 clustering",
          "question": "Test a graph partition after reversing the sign of the splitting eigenvector.",
          "answer": "Cluster names can swap without changing membership. Compare pairs assigned together rather than the literal numeric labels.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/HW5",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-09.md",
          "related": [
            103,
            104,
            105,
            106,
            107,
            108,
            109,
            110,
            111,
            112,
            113,
            114,
            115,
            116,
            117,
            118,
            119,
            137
          ],
          "packages": [
            "06-cs583-images.zip"
          ]
        },
        {
          "title": "Final project",
          "question": "Order four page corners, rectify to a rectangle and map the output back to the source. Compare two border detectors.",
          "answer": "Small projection error verifies the geometry. It does not prove that the chosen corners correspond to the physical page. Inspect both the outline and the rectified result.",
          "resource": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/Final%20Project%20CV583",
          "page": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/weeks/week-10.md",
          "related": [
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            27,
            138
          ],
          "packages": []
        }
      ],
      "tests": [
        {
          "label": "Midterm",
          "title": "Detection practice",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/blob/main/06-spring-2023/cs583-computer-vision/coursework/Guides/ASSESSMENTS.md",
          "related": [
            26
          ],
          "packages": []
        },
        {
          "label": "Final",
          "title": "Final project. No separate written exam located",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/Final%20Project%20CV583",
          "related": [
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            27,
            138
          ],
          "packages": []
        },
        {
          "label": "Project",
          "title": "Two-page rectification and border-selection experiments",
          "url": "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/tree/main/06-spring-2023/cs583-computer-vision/coursework/Final%20Project%20CV583",
          "related": [
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            27,
            138
          ],
          "packages": []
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
  ],
  "shared": [
    "archive/COMPARISON.md",
    "archive/DOWNLOADS.md",
    "archive/Fall 2021/ORIGINALS.md",
    "archive/Fall 2021/README.md",
    "archive/Fall 2021/verify.py",
    "archive/LOCAL-CHECKS.md",
    "archive/README.md",
    "archive/SHA256SUMS",
    "archive/Spring 2022/README.md",
    "archive/Spring 2023/README.md",
    "archive/Summer 2022/README.md",
    "archive/Tools/check_notebooks.py",
    "archive/Tools/check_quarters.py",
    "archive/Tools/render_course_figures.py",
    "archive/Tools/requirements-coursework.txt",
    "archive/Winter 2022/README.md",
    "archive/Winter 2023/README.md",
    "archive/run-coursework"
  ],
  "assets": {
    "01-fall-2021/coop500-career-development/FILES.md": {
      "key": "d8db4a593f61beb772080824fd9c95a7f85a9b816f372f1bcadb467c9b952210",
      "size": 889
    },
    "01-fall-2021/coop500-career-development/README.md": {
      "key": "50dfc4683f1b41a68245b5900dd8370777aa41445a7f069e13b59bca26a99ce3",
      "size": 3415
    },
    "01-fall-2021/coop500-career-development/coursework/README.md": {
      "key": "d8a34e48522d9090860154e3a1f5cdf34d28f2ad341b2d079b75073c2cb97c4a",
      "size": 2025
    },
    "01-fall-2021/coop500-career-development/coursework/application.md": {
      "key": "691f0847b467472fbd6d59ba795f086d16b6176c31da5ecca2dcb4b310734086",
      "size": 1486
    },
    "01-fall-2021/coop500-career-development/coursework/interview.md": {
      "key": "cdc40afeb2ed5180f4ccb8d439494fa79ef29736d5181bd27c078a3ff4fab62e",
      "size": 1531
    },
    "01-fall-2021/coop500-career-development/coursework/introduction.txt": {
      "key": "7441d83bc516634263fe6c2dbf40668b4a5d59bcbcb26b418878f571dbaeb7c7",
      "size": 327
    },
    "01-fall-2021/coop500-career-development/coursework/profile.md": {
      "key": "c192faa34bfafb36377dc965b8291e6d8619e5e292901f4e2acec7d30dbc0b63",
      "size": 1103
    },
    "01-fall-2021/coop500-career-development/coursework/resume-template.md": {
      "key": "a820ddd6039736a212571235f0be19a5768bc5ba3049798a9d4346f986329e08",
      "size": 1499
    },
    "01-fall-2021/coop500-career-development/coursework/verify.py": {
      "key": "9145bf16e410be2011759a5425e8703c6028661f49b6feedd815bc80852b0eca",
      "size": 1708
    },
    "01-fall-2021/coop500-career-development/example.txt": {
      "key": "3eae9cf54372be3ce96ab0de7f05c4ec76f9a8d15a6760a889dd76973907a4f0",
      "size": 348
    },
    "01-fall-2021/coop500-career-development/pitch.py": {
      "key": "8c83f255ba6c61fd84f9901e4e7f5306681775c146e0bca20833c1b0f96becd8",
      "size": 643
    },
    "01-fall-2021/coop500-career-development/weeks/week-00.md": {
      "key": "edfe3c521290b8aeffc116f7be16adb4d7f116f335a6b78ebc2620c05f2f79cd",
      "size": 537
    },
    "01-fall-2021/coop500-career-development/weeks/week-01.md": {
      "key": "f91ef4a24b87d0df3dc61c52054131bfa7c31d856452d580187cfb9e890e278f",
      "size": 583
    },
    "01-fall-2021/coop500-career-development/weeks/week-02.md": {
      "key": "161a365bd402d7634cf32a22fe41987229aacd66ec60ff67f1545238f6787536",
      "size": 586
    },
    "01-fall-2021/coop500-career-development/weeks/week-03.md": {
      "key": "79bff52b935711281bc9338fab0ac1f8b6eecfa5087d522cf90e870f99943656",
      "size": 591
    },
    "01-fall-2021/coop500-career-development/weeks/week-04.md": {
      "key": "8ca2d6ddc15453def56a1ae04517f8f4930cbb99b8c1a2ccd0187cf6f28e8ffc",
      "size": 608
    },
    "01-fall-2021/coop500-career-development/weeks/week-05.md": {
      "key": "6d6f7463a46a3378d0b09e04a0e09ad3a973bff3ab6769bdfced60d53773dc9a",
      "size": 584
    },
    "01-fall-2021/coop500-career-development/weeks/week-06.md": {
      "key": "33d1f93162f3556abbdd8aa9e117f3df027dc1f13bd916f50f36a27492823057",
      "size": 591
    },
    "01-fall-2021/coop500-career-development/weeks/week-07.md": {
      "key": "c2496eac25dca0d0c05578f4cbf55bca2b9826f61a3d124df520dae10742069e",
      "size": 594
    },
    "01-fall-2021/coop500-career-development/weeks/week-08.md": {
      "key": "125b78d386598f28f7a4910808da93bf8df107e3f4d15538199fe7ec9f8c8c8b",
      "size": 573
    },
    "01-fall-2021/coop500-career-development/weeks/week-09.md": {
      "key": "145154598a785d222e23c4c19402e23434594e42671a24115212f64f956287cd",
      "size": 573
    },
    "01-fall-2021/coop500-career-development/weeks/week-10.md": {
      "key": "e524835ae5ba908ec4566db5b3cb14055836d12150a07d4be388bbddda1a60c9",
      "size": 561
    },
    "01-fall-2021/cs510-artificial-intelligence/FILES.md": {
      "key": "feb8bb97197f0c3f1b963f45e9fcbeae54287de02c1be7a27a5f169b8a9cd038",
      "size": 2471
    },
    "01-fall-2021/cs510-artificial-intelligence/README.md": {
      "key": "1719531c6d9b3d077ff87832f53588598540bcbb3485883a4aff62d7164df7b0",
      "size": 3348
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/README.md": {
      "key": "5b06e79a2e8e548a5e6ca6c33cb6294c99919e50c296b4abe12dde89ef6f6136",
      "size": 3498
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/Part 1/RubiksCube.py": {
      "key": "d42222aec5c936069ba50e0668007568e7af346e60ffeb2b4a76af4e8e69aa4c",
      "size": 11676
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/Part 1/run.sh": {
      "key": "f871ce3cf342e482f2fa0b787064f7178443e29d7b560fc67ee8a077b0230e64",
      "size": 84
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/Part 2/Cube.py": {
      "key": "76bf63fc2161941498f796b1b5eb90d8bb5840c82e90ee1b4901dd6330af40e3",
      "size": 9780
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/Part 2/RubiksCube.py": {
      "key": "66e000cb90c1a547f15a4d4b77ad77f7030dc4fdbffcb665d38721c7fd3a0926",
      "size": 4033
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/Part 2/Solutions.py": {
      "key": "ce2887fcc81768f98ac2292393e4a459118a6955d83ca947599358be910bedad",
      "size": 7994
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/Part 2/run.sh": {
      "key": "f871ce3cf342e482f2fa0b787064f7178443e29d7b560fc67ee8a077b0230e64",
      "size": 84
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/cube/test_cube.py": {
      "key": "da1954449001baa5d201352728804c6f02ade9e334cffb7116fd9c896d3447f5",
      "size": 5276
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/othello/agent.py": {
      "key": "bc5dbe183b9a2c12c550b24234c6af30a13878728769eeeff556d7083467e0e1",
      "size": 2495
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/othello/game.py": {
      "key": "43588b2eb3979dae822625257915a76eafb2a6c7f02c903d4e7338f2cea07015",
      "size": 909
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/othello/main.py": {
      "key": "9db8f0e357e7eed1f9d36d572a9a4fb430b5176462e8bc6f767f4013e1eb2ca9",
      "size": 942
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/othello/rules.py": {
      "key": "ae413ce6a48c1c66589ddf05c5f2b46531fb71dac61cdbd0b197d4a4a87ed0c7",
      "size": 2690
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/othello/run.sh": {
      "key": "0a7e9faf74fcfd8e5077d4885009960ed93c8200a6cc02c1a790a42933652bb1",
      "size": 70
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/othello/test_othello.py": {
      "key": "dfcb325f778cb86cfeb80a35ee12051f6778aae49e55977f42edc16dcc0d50ff",
      "size": 2526
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/practice.md": {
      "key": "eb804b69d4cd5df0f8bee123b13d32ce43ab97b6c0ea467c54aa5a62c3528b48",
      "size": 3110
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/project.md": {
      "key": "259d03f18c98e114e997165b82c29db1cb09935f2bdf3dfe20c2e0d828c5a56a",
      "size": 3044
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/bayes_template.py": {
      "key": "3cb1b966f9a3ae835470a4fb97eea368d5d46865af8b37d9d425d9b1ac75ed6a",
      "size": 2552
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/best_classifier.py": {
      "key": "cb9e911965d1a5f171fd295d351141252f6d6d411b065a224e6c305e56267971",
      "size": 363
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/check_corpus.py": {
      "key": "8d2ca607fc1c125338bafc83b4b0cefe45b4e3d3e1daf3467cf4df0030a2f449",
      "size": 570
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/check_holdout.py": {
      "key": "d19b5078d082e9705125a36c1712c9b6018ec55c01e0dc981c134d34f6fc66dc",
      "size": 1670
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/demo.py": {
      "key": "0ff160c9dc9552f6284e49c5afccf22b12a5d2b19c1c4803bd4d4e98575b2324",
      "size": 1301
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/evaluate.py": {
      "key": "a00f1734ed73f4f33ffea7991beae683a0b64258780adcda08dcf2514b00928f",
      "size": 766
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/review_metrics.py": {
      "key": "db9db3016aad072294129510b960064370c21df8dff0397d0f08f0e717d0c7d1",
      "size": 854
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/run.sh": {
      "key": "2463ea76dfa322abb8d503d57096fbf839717980db65347cf16d8a933174f287",
      "size": 82
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/reviews/test_models.py": {
      "key": "0628b64c2e5b659c05ea8f43144aa008467a067b25701d543de802f4bbe42e02",
      "size": 4567
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/verify.py": {
      "key": "326dbdd5d4d8060a1fb684684c47e7c96f1848049767a2a038ec94ed5fe19462",
      "size": 463
    },
    "01-fall-2021/cs510-artificial-intelligence/coursework/watson.md": {
      "key": "ec04b0cc8d976f0c18724d6af81c0363c71a250f8c2674d955a53fe44f59e41e",
      "size": 1937
    },
    "01-fall-2021/cs510-artificial-intelligence/sentiment.py": {
      "key": "2873c7c5a7b00946eba0ab986bbf3bd48ac4a0e3c7ed424295b98829fa9ced7b",
      "size": 1445
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-00.md": {
      "key": "c60271f185ed9133ce1481ecd85f4832d275b0d0894897cb12a9e3fdf493e415",
      "size": 536
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-01.md": {
      "key": "09020a21d54fff5a9f7f1a7bd198e5e32abe804d3eb61eae80b32f8560575364",
      "size": 551
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-02.md": {
      "key": "2ffb8f3b800137ee454420e541a6c2b1f1f51e5967f2543746c7e6b4fabb11b7",
      "size": 543
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-03.md": {
      "key": "9064bd1d02d3ac71f671b05bd9b94330daed1466b15fee6bdaf97d4731adb093",
      "size": 569
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-04.md": {
      "key": "df44b06a28db1fdcca4c06857b1a5cc7648b5488157324458c39f61ef708cc40",
      "size": 632
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-05.md": {
      "key": "30842273da5b375b4eff228873360dc8d52f327193a4835516ae453805b64575",
      "size": 534
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-06.md": {
      "key": "62096e24687fa3c822d1b20b72f89a454f9d929600ead01c5627dcd63737735f",
      "size": 562
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-07.md": {
      "key": "db678daa2e7ba2681dab58ddf219a4d32fb4a4320d80d31f6d62ae687f6b8ced",
      "size": 553
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-08.md": {
      "key": "d66f0314059d519bd31139c97aee9426fbd75e81ea22ad50f4fe8a131bc8615e",
      "size": 573
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-09.md": {
      "key": "554a1e8ffaa889f9b2134bb90d9dacf006757ebd06f3cccddbdbd7d82aad42e9",
      "size": 594
    },
    "01-fall-2021/cs510-artificial-intelligence/weeks/week-10.md": {
      "key": "f731d38faf87c6604b8946205c6dc0050c5eafdc35cdca813cc8a48143b14fd6",
      "size": 540
    },
    "01-fall-2021/cs521-recursion/FILES.md": {
      "key": "5e4a4697f21999da291a493705b201c2cf41de728caf52d9276d96f40db6d4ba",
      "size": 684
    },
    "01-fall-2021/cs521-recursion/README.md": {
      "key": "ea9f275937f83d26ed036d02ad959d38492663f754f0252577a4f731169e185b",
      "size": 3330
    },
    "01-fall-2021/cs521-recursion/check_recitation.py": {
      "key": "b2c488f41b0ab47cb9c1bf51d769985ab4169b557cf14ab4cf10e85b65629f24",
      "size": 2400
    },
    "01-fall-2021/cs521-recursion/coursework/README.md": {
      "key": "41702d039ddfb4d1130a570fbcf0a2e31a11e0803986c5c1d0f350ed7cc96ccd",
      "size": 2744
    },
    "01-fall-2021/cs521-recursion/coursework/notes.md": {
      "key": "7896104a57ebbac27fa21d0ad33f5c4af8e51133032d6cbae0eeb2036aa6051c",
      "size": 3382
    },
    "01-fall-2021/cs521-recursion/coursework/practice.md": {
      "key": "050aa2aacf5ceadf3632182a0690b6b500379903e577d060f31e2fc5e6c440a7",
      "size": 6306
    },
    "01-fall-2021/cs521-recursion/coursework/verify.py": {
      "key": "d08d8866a029cdc6bf5452364b5dfc493b8aa9fb72fbfbb8c28cab556d0c9ce9",
      "size": 1206
    },
    "01-fall-2021/cs521-recursion/practice_project.py": {
      "key": "868406a68fc4757dabf251a0e2cd58cd7fe0737afec87b80ebfdf761b7d50f47",
      "size": 3127
    },
    "01-fall-2021/cs521-recursion/test_practice.py": {
      "key": "f37eb186c881cf551336ec882023b48198549974a597f9c3f09a20d389311621",
      "size": 3527
    },
    "01-fall-2021/cs521-recursion/weeks/week-00.md": {
      "key": "e0a8ac90a5ffc4e8f2ac72174f9cb4b5916427d868514ebe62336edeab13552b",
      "size": 527
    },
    "01-fall-2021/cs521-recursion/weeks/week-01.md": {
      "key": "c1d9d349646e6528bfd8f5e13de21fe3aa00ae842896c3232f1c431fac9c5f88",
      "size": 576
    },
    "01-fall-2021/cs521-recursion/weeks/week-02.md": {
      "key": "3af3413801d9161072b05b56e8ead2b7b12aae35597ca65022f01675f7f00b64",
      "size": 560
    },
    "01-fall-2021/cs521-recursion/weeks/week-03.md": {
      "key": "727b8c83c8009633482ca1a75b8bdf7702e89f9f882ecf9b5fb72164a58ddbd2",
      "size": 614
    },
    "01-fall-2021/cs521-recursion/weeks/week-04.md": {
      "key": "f58e6ff8652273f808f74683587424ac7c023de7cb3414902fb43e53cfb694f9",
      "size": 518
    },
    "01-fall-2021/cs521-recursion/weeks/week-05.md": {
      "key": "9547650667cef4624864ca875637cc12bc036aedde2a1971f433ff53fe68d313",
      "size": 562
    },
    "01-fall-2021/cs521-recursion/weeks/week-06.md": {
      "key": "95d7661c8d46e6be12c593929686cb4caf887cdc2baf5647458c4ec3acd66c2f",
      "size": 540
    },
    "01-fall-2021/cs521-recursion/weeks/week-07.md": {
      "key": "e9973a1185d5764290bef9ef6c2ec976b67c3f8873bc63d6d84a54bac7609202",
      "size": 599
    },
    "01-fall-2021/cs521-recursion/weeks/week-08.md": {
      "key": "c1d5cf50f48ab1ccc52ea72091352c8c7595c4fdab5ed5dbb737f2bd16de80a2",
      "size": 593
    },
    "01-fall-2021/cs521-recursion/weeks/week-09.md": {
      "key": "03c85b4865a19bd78e00ef747a03d72e141a0d2710c664c1411408aeca64edde",
      "size": 580
    },
    "01-fall-2021/cs521-recursion/weeks/week-10.md": {
      "key": "ad0d6de358688cbda0216fb28c0271eba55688bb40adc13f07cac082196daeb6",
      "size": 584
    },
    "01-fall-2021/se575-software-design/Alphabetizer.java": {
      "key": "16e8a9a28fceb44be44040fdc33da98112e69bbdd5af42022086e717a2498959",
      "size": 688
    },
    "01-fall-2021/se575-software-design/CircularShifter.java": {
      "key": "a0bb9af701adc4799fe6e28986bf2e755e2f29472c93f4659e85332ae38522fa",
      "size": 813
    },
    "01-fall-2021/se575-software-design/FILES.md": {
      "key": "6c8a8a22bfc34d697e4dd4b95c52a7458ca11d83015f3281699cd96fa6dcaae2",
      "size": 6262
    },
    "01-fall-2021/se575-software-design/IndexDemo.java": {
      "key": "0b3951aeb7726dfd1e6154d9d5e23014f5a8a8ae19bb1aff724e5724542c1592",
      "size": 1293
    },
    "01-fall-2021/se575-software-design/Message.java": {
      "key": "6477e99ba5db94ec5434a56de6c5a1679f2368d40dfa1eff19dea2ffd7ce0ede",
      "size": 415
    },
    "01-fall-2021/se575-software-design/Observer.java": {
      "key": "3609f8a7975fa28527962708923567fac54c1a24e91dde12de800d3874e71a53",
      "size": 68
    },
    "01-fall-2021/se575-software-design/README.md": {
      "key": "71d4a9f04fc7b70219788c10ac720ecc6c6c1182b809375c0c81b8d4673cae4a",
      "size": 3147
    },
    "01-fall-2021/se575-software-design/Subject.java": {
      "key": "0df2563176c6f4f1ea350949cd77c1c2ce67a9fe893f13feacd65b08a30cca82",
      "size": 434
    },
    "01-fall-2021/se575-software-design/coursework/A1/A1-UML.png": {
      "key": "e71fcbf502797417d553d5c44406d034845deb72a994c3a062edfee9afb75404",
      "size": 96980
    },
    "01-fall-2021/se575-software-design/coursework/A1/Alphabetizer.java": {
      "key": "ac48348673d291db5874b9b9b605b5c793b9925344e4737526050427bb083fc6",
      "size": 340
    },
    "01-fall-2021/se575-software-design/coursework/A1/CircularShifter.java": {
      "key": "b2f34a55d563b45efaafdeb52d11007d7317e251762ee9cb9c19c15ee08e9742",
      "size": 789
    },
    "01-fall-2021/se575-software-design/coursework/A1/Input.java": {
      "key": "4c554a9864385568c17e22a5737d81b204df792d5a3179b0b8c3485dff23c3d0",
      "size": 434
    },
    "01-fall-2021/se575-software-design/coursework/A1/MasterControl.java": {
      "key": "8f1b7edcf5042609e05768ca40d7b482fc5b56fea9a2c704c7f72b0de7825eb6",
      "size": 628
    },
    "01-fall-2021/se575-software-design/coursework/A1/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "01-fall-2021/se575-software-design/coursework/A2/A2-uml.png": {
      "key": "8ac8c37423dbcbdebd0147bcb8e6caecd1bb4cfe8e1ec149cfd176b0f5ea6c5b",
      "size": 202777
    },
    "01-fall-2021/se575-software-design/coursework/A2/Alphabetizer.java": {
      "key": "8149dd41c0c3f97e6484762432651d1a349e12ff7b9eff5010da5f26e1b4ac92",
      "size": 445
    },
    "01-fall-2021/se575-software-design/coursework/A2/CircularShifter.java": {
      "key": "b9774f0230d8fc8ac532051356a6d2f3780a2e5289ec281cf9955dfb8f5436c6",
      "size": 617
    },
    "01-fall-2021/se575-software-design/coursework/A2/Input.java": {
      "key": "17c73706f06ba782cf1b73247cb7f132f7031b81b9c6958521d568a9c16ed451",
      "size": 340
    },
    "01-fall-2021/se575-software-design/coursework/A2/MasterControl.java": {
      "key": "ff41f1e96c03326d183343213ae967780dd3f4379133fc3b2a659cb7dafe079b",
      "size": 560
    },
    "01-fall-2021/se575-software-design/coursework/A2/Observer.java": {
      "key": "4178096cea9eb5446282eae63778c87d093bcab715546e675cee35fc71efd699",
      "size": 69
    },
    "01-fall-2021/se575-software-design/coursework/A2/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "01-fall-2021/se575-software-design/coursework/A2/Subject.java": {
      "key": "656dd09a944121b28ee93fad8eb467a366e80bc6b5be9e0e13ba110e99abb20d",
      "size": 452
    },
    "01-fall-2021/se575-software-design/coursework/A3/Alphabetizer.java": {
      "key": "f42c2485b1b85cf6be9eb1e987010d8f38b588233957ddd3f4aecba65429276d",
      "size": 687
    },
    "01-fall-2021/se575-software-design/coursework/A3/CircularShifter.java": {
      "key": "b90afa8a0c83b9cb34ce714c0641367a5c537376d4c9630faa98196abd49e682",
      "size": 812
    },
    "01-fall-2021/se575-software-design/coursework/A3/Input.java": {
      "key": "0698e0024fb8404ebe38d5b5c15b6a4e597c09206a681ac5edbfdb253ecbeb79",
      "size": 472
    },
    "01-fall-2021/se575-software-design/coursework/A3/MasterControl.java": {
      "key": "b4e5473d3ac682de13d7985310baa0f3f995a93023d584b7f549dc40f13e7a65",
      "size": 538
    },
    "01-fall-2021/se575-software-design/coursework/A3/Message.java": {
      "key": "04fb73ff50931c6de027cb9f0b213237bf0de990bca7c01799cdb04bda6be6f1",
      "size": 414
    },
    "01-fall-2021/se575-software-design/coursework/A3/Observer.java": {
      "key": "6cd4e6b00f861cbccc417e526fb2eb9a3997429702ddbb982b990e1d0a5a5983",
      "size": 71
    },
    "01-fall-2021/se575-software-design/coursework/A3/Output.java": {
      "key": "995b0d2c958ee28444d5c488489f9696651547bde1a2cf0daff1003d81a44429",
      "size": 498
    },
    "01-fall-2021/se575-software-design/coursework/A3/Subject.java": {
      "key": "6c93df4211b840ea35eae9be7683d51f2e657a7a724104507e80b7399b92ab45",
      "size": 455
    },
    "01-fall-2021/se575-software-design/coursework/A4/Alphabetizer.java": {
      "key": "a7077cddfe5641a645c9d7b14317e3cd039b62caf266c8d0d7af267aa6ee51c3",
      "size": 429
    },
    "01-fall-2021/se575-software-design/coursework/A4/CircularShifter.java": {
      "key": "c7520dc4631587e909b288f1f4b91544a7c426509853d5b4ea532089ee0ffd74",
      "size": 595
    },
    "01-fall-2021/se575-software-design/coursework/A4/Colleague.java": {
      "key": "d181acb2cc0e3787d36dfa0b0ca915e838c96e63cae6d8fcf2aef5f5890fcfa7",
      "size": 62
    },
    "01-fall-2021/se575-software-design/coursework/A4/Input.java": {
      "key": "4d6bd8539e191f939acb8e406bac0991bdd417cde74b4da393665d9fb7291fd5",
      "size": 601
    },
    "01-fall-2021/se575-software-design/coursework/A4/MasterControl.java": {
      "key": "51126679f7c6da8b9d3838a290ddeac798ff1d46a24929a87a907957d386885d",
      "size": 164
    },
    "01-fall-2021/se575-software-design/coursework/A4/Mediator.java": {
      "key": "318742a0185dd8b683e429da06781441a8e8a06d805e723142566039c96d59ea",
      "size": 221
    },
    "01-fall-2021/se575-software-design/coursework/A4/MediatorMasterControl.java": {
      "key": "5c67fbf9e9f56c566ce7c543d73cba4c34610c28a6be065a02d2bbb3d61edafc",
      "size": 809
    },
    "01-fall-2021/se575-software-design/coursework/A4/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "01-fall-2021/se575-software-design/coursework/A5/Alphabetizer.java": {
      "key": "aa2cc695a54cbc328e9077ec65cc6ac693cf26687bd3327dbd315e2cb050bd93",
      "size": 487
    },
    "01-fall-2021/se575-software-design/coursework/A5/CircularShifter.java": {
      "key": "42868092a0ce457abf6ce517053f16dcb239847c4177f3e99ea72118c48d09cb",
      "size": 1171
    },
    "01-fall-2021/se575-software-design/coursework/A5/Filter.java": {
      "key": "19c175949df4cda4b9d882ddabe0842a49d5ad7ee2527edf46eb96eac9266ef9",
      "size": 560
    },
    "01-fall-2021/se575-software-design/coursework/A5/Input.java": {
      "key": "b3b440932feae5a6090d366737b7430822638ca1b093fd592926ad6193593e8b",
      "size": 523
    },
    "01-fall-2021/se575-software-design/coursework/A5/MasterControl.java": {
      "key": "4c957e9efd449bfaaf38c15156684dd2ae67a8556432cd652c749abb6d590147",
      "size": 684
    },
    "01-fall-2021/se575-software-design/coursework/A5/Output.java": {
      "key": "17627237d8b65f02abdeb35130040af93ec53acc52b5bee7d62f547eaadc8a4c",
      "size": 500
    },
    "01-fall-2021/se575-software-design/coursework/A5/Pipe.java": {
      "key": "4c68e5377694036ad8f9e10ce21d8ccbbfb57119e736c67dca0ab748c16863ae",
      "size": 536
    },
    "01-fall-2021/se575-software-design/coursework/A6/Alphabetizer.java": {
      "key": "aa2cc695a54cbc328e9077ec65cc6ac693cf26687bd3327dbd315e2cb050bd93",
      "size": 487
    },
    "01-fall-2021/se575-software-design/coursework/A6/CircularShifter.java": {
      "key": "6b252a5915b3988b6d025cad842f87348937518d9111b273fb0eeed14cbba7d3",
      "size": 1116
    },
    "01-fall-2021/se575-software-design/coursework/A6/Filter.java": {
      "key": "19c175949df4cda4b9d882ddabe0842a49d5ad7ee2527edf46eb96eac9266ef9",
      "size": 560
    },
    "01-fall-2021/se575-software-design/coursework/A6/Input.java": {
      "key": "c9c04810daf3e60649a3c97a0ccf7621ef7b1dfc6361e343c3a3f96274b1e5e9",
      "size": 524
    },
    "01-fall-2021/se575-software-design/coursework/A6/MasterControl.java": {
      "key": "7c0858450f758d23c903c30780d6f6d21f2c1510061072ed47efe2b76a89df0e",
      "size": 681
    },
    "01-fall-2021/se575-software-design/coursework/A6/Output.java": {
      "key": "17627237d8b65f02abdeb35130040af93ec53acc52b5bee7d62f547eaadc8a4c",
      "size": 500
    },
    "01-fall-2021/se575-software-design/coursework/A6/Pipe.java": {
      "key": "718e35399349a6a243408dcf26b2d57b5affded8817c818f0929ea2cbb7747b0",
      "size": 234
    },
    "01-fall-2021/se575-software-design/coursework/A6/PipeList.java": {
      "key": "188732e471b9efad5384cd365b4de63ea4567b273a933cc9877c53424f858954",
      "size": 556
    },
    "01-fall-2021/se575-software-design/coursework/A6/PipeQueue.java": {
      "key": "bea57ed05e80662a40b14e1e9d90b28d053f3c14bd64b91934b2e57d62398a1a",
      "size": 531
    },
    "01-fall-2021/se575-software-design/coursework/A7/Addition.java": {
      "key": "7f21a28c3399bbd8b8e0112fbc4643a5963749d987f63565d4a486d5d2f2e51f",
      "size": 330
    },
    "01-fall-2021/se575-software-design/coursework/A7/Component.java": {
      "key": "fa714daba871b182fdb0770bca0538d8f65df3870a9a49f165c0772af522025e",
      "size": 73
    },
    "01-fall-2021/se575-software-design/coursework/A7/Number.java": {
      "key": "abd3b57daaa16aa30998130a52bff8cde3a9499549730ac02ab47cfdbe664ad6",
      "size": 229
    },
    "01-fall-2021/se575-software-design/coursework/A7/Subtraction.java": {
      "key": "7b079e056daf8e9f502d348240ec2eb55a202cfcaf9f5685d4d46e1081d92ab6",
      "size": 341
    },
    "01-fall-2021/se575-software-design/coursework/A8/Addition.java": {
      "key": "b3ec70b16acb15b2e1e9d1e97cc2988dcbe54b592c8649bfa16beb3db10b2d30",
      "size": 227
    },
    "01-fall-2021/se575-software-design/coursework/A8/CalculatorVisitor.java": {
      "key": "f26fdc394b512e0e6d9c827541db61d5ebe159685416262a8adb4a4ae1013e70",
      "size": 408
    },
    "01-fall-2021/se575-software-design/coursework/A8/Component.java": {
      "key": "90d011ef5aec2157828683cbf37b532c9004b74c0c525c64068e0be115159e21",
      "size": 70
    },
    "01-fall-2021/se575-software-design/coursework/A8/Composite.java": {
      "key": "ebc1a42089d44769d3febaef6fcb3ad11e77dba63dad7b6aed708c8c9ed4ea92",
      "size": 261
    },
    "01-fall-2021/se575-software-design/coursework/A8/Number.java": {
      "key": "20ba4bf3564823c1e36e00eeffdba6a66d2fa4919572af414a035dfc6a603f56",
      "size": 333
    },
    "01-fall-2021/se575-software-design/coursework/A8/Subtraction.java": {
      "key": "e23764f4d8a61b2975fdef3719b25fa46544ebb258924174eaa2d03bfb06a0d9",
      "size": 235
    },
    "01-fall-2021/se575-software-design/coursework/A8/Visitor.java": {
      "key": "87c6bea37319e04e468bff30a94338c9c4281838d55f61f30770068b0d35aa8d",
      "size": 150
    },
    "01-fall-2021/se575-software-design/coursework/A8/a8.png": {
      "key": "a2cb8503a787d6fb11fe049fe82cf88af9e088668e90c6cf9d5aa2c99e144480",
      "size": 782412
    },
    "01-fall-2021/se575-software-design/coursework/README.md": {
      "key": "4b709b210eae74c66880442734345da86bdb96af394b4362ebdd67eba8d2ff10",
      "size": 3295
    },
    "01-fall-2021/se575-software-design/coursework/final/Client/Client.java": {
      "key": "2eb14fa350f5524ee9fbb72d2d6f2275cac7cd8989d1e061944b576dc8a56305",
      "size": 1548
    },
    "01-fall-2021/se575-software-design/coursework/final/Client/client.png": {
      "key": "199033717c19d8e248ee9b029a32eea1975bd9352729b8685489504b193d8f93",
      "size": 63576
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/Alphabetizer.java": {
      "key": "c634cc170254ad015ce2c969da8b6d678909af769fe58f76c1cea3206820a10d",
      "size": 568
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/CircularShifter.java": {
      "key": "3ba212d343fb2d70a5511a63d3470a4e8602c2273a231c35ed034cfb2d66b74f",
      "size": 681
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/Input.java": {
      "key": "812648d96907ea808936a95d14298674b6f82fdd01d579a25c4b9da53133a360",
      "size": 218
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/MasterControl.java": {
      "key": "4e44ed3603b43feb66fdac7a636672550fb1e58ce6d86fcc7891a5cde9400630",
      "size": 463
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/Observer.java": {
      "key": "cb0b2721658e12cdc1641164c626de570ac12d06a48e298d821e8094c2a27ed8",
      "size": 65
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/Server.java": {
      "key": "e78adb7e8f6302987e1465e74af8e54d4e2ec67c2015c133ccf2e5de0a0dc246",
      "size": 2563
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/Subject.java": {
      "key": "02936d57780430c389b25903b760cc6089bab487095d793e029b16b195aa6237",
      "size": 394
    },
    "01-fall-2021/se575-software-design/coursework/final/Server/server.png": {
      "key": "50f8242843f35c979173eb97fb7ba9b472670e0fe4582f8f929b4ecd771b3aa9",
      "size": 397920
    },
    "01-fall-2021/se575-software-design/coursework/practice/MidtermPractice.java": {
      "key": "2c034195b79494159183d709bab1c144547c2cbbe8b468a0c30663d135281eae",
      "size": 1331
    },
    "01-fall-2021/se575-software-design/coursework/practice/ObserverCheck.java": {
      "key": "5723ba093ef6f889eb132b2f03e4e450d33034339f13cd0fed431e6019fa67cc",
      "size": 512
    },
    "01-fall-2021/se575-software-design/coursework/practice/PipeCheck.java": {
      "key": "9c1730f73716017337066b4a2335fc3ca78ac8f0f65019456e5681d5f092d230",
      "size": 332
    },
    "01-fall-2021/se575-software-design/coursework/practice/SessionCheck.java": {
      "key": "067073f1b047a496ac4273542137dedf3dc84101e81cd21e1f83a16ab86b6a50",
      "size": 1623
    },
    "01-fall-2021/se575-software-design/coursework/practice/TreeCheck.java": {
      "key": "3da87d22f145b284150654ff80ce9a919fde7a2554a9d5943de322b75356a575",
      "size": 1148
    },
    "01-fall-2021/se575-software-design/coursework/project/PhotoCheck.java": {
      "key": "3804fcda570c9b19544f2abbbceb3c71f38c6ad5314aa6d2306d1d5cf1a445e1",
      "size": 1666
    },
    "01-fall-2021/se575-software-design/coursework/verify.py": {
      "key": "3ac79cc1e4b0647cc87a624895e6dc7696fc171620ca5198db34ee96b79bc1b5",
      "size": 7703
    },
    "01-fall-2021/se575-software-design/weeks/week-00.md": {
      "key": "9f0f89cd0703b8d9b0f03b7d8c66f70811dc07be5aeadfdc281c83c2f23f3cd1",
      "size": 533
    },
    "01-fall-2021/se575-software-design/weeks/week-01.md": {
      "key": "2a03cbf2de5338da7ab9d0a8a7fff8ff71edf4f807201a05bf10f57de6c6e799",
      "size": 534
    },
    "01-fall-2021/se575-software-design/weeks/week-02.md": {
      "key": "efa9c1f1e24bb3f6ab3faa38dc09f7d3fd7b7817ff1c356db089f29274df2908",
      "size": 549
    },
    "01-fall-2021/se575-software-design/weeks/week-03.md": {
      "key": "9e4d76ab9719896d59896ac5051fdb0c20d08374c35fcc31bc2d0002d4130229",
      "size": 552
    },
    "01-fall-2021/se575-software-design/weeks/week-04.md": {
      "key": "5bbc8186ba1706663f7194497058a06534cd82ac12c8fed11e122bdead9ebb29",
      "size": 582
    },
    "01-fall-2021/se575-software-design/weeks/week-05.md": {
      "key": "18410c47b3e02efda326d262c8333570bba08c3d569cb09a65efba7c3af9a7dd",
      "size": 594
    },
    "01-fall-2021/se575-software-design/weeks/week-06.md": {
      "key": "17c24f85f1c32dc92de0299a46959d6803198ca12d6e48383660c11b3d4c2b04",
      "size": 542
    },
    "01-fall-2021/se575-software-design/weeks/week-07.md": {
      "key": "e68f388bd29db84f9fe64e8cc2740224db1b27f367f379c0e09e1c76dc4e0231",
      "size": 525
    },
    "01-fall-2021/se575-software-design/weeks/week-08.md": {
      "key": "fb8e4b58a2ad3e8e706ed7ba856434bae722553e59b7dcba5e386447545ab4b3",
      "size": 512
    },
    "01-fall-2021/se575-software-design/weeks/week-09.md": {
      "key": "ff4467831519414ce6093f9d6ec71226cf22f8202fa36cb1cc04d502a81207a7",
      "size": 555
    },
    "01-fall-2021/se575-software-design/weeks/week-10.md": {
      "key": "ecd0f4effff1d24b7f0e112976333bd65193ba734374ed12e351bb9456d696a6",
      "size": 540
    },
    "02-winter-2022/cs502-data-structures/FILES.md": {
      "key": "6661f7ad331fb7c5549e7a5a889dce25cbc504e62c28bdcf24b52d84e1e58d3c",
      "size": 2492
    },
    "02-winter-2022/cs502-data-structures/Josephus.java": {
      "key": "2a844e7ce5ebe81b48ba17e4774035ecc1aebc56c82dc6ceab33f44d3f0c3718",
      "size": 1328
    },
    "02-winter-2022/cs502-data-structures/README.md": {
      "key": "2fe3f0d453c6ee2a975c05806842c4e55f134a635470d584a23173a55f873216",
      "size": 3221
    },
    "02-winter-2022/cs502-data-structures/coursework/Check.java": {
      "key": "8a9858800509650f8d02455926f2e3ff3cae4a98dadb67b0b4aaeb957ee215df",
      "size": 2171
    },
    "02-winter-2022/cs502-data-structures/coursework/README.md": {
      "key": "bd557f50ae1196b85993623e77c329824d155f0f916464770ae5143c64ec8a2a",
      "size": 3954
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw10/Heap.java": {
      "key": "f975463d311f2e8f324b3a72818de955b1a4c02d2a76bf932061d12dddfe0d4a",
      "size": 1253
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw3/question2.txt": {
      "key": "455717e4bdf252659a5085e13f8de160e09897e252fc0a4205b4dae6d284d216",
      "size": 281
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw4/question4.txt": {
      "key": "19ee141e2483a4146dda28cfff0d3eeeac371e80a22a8040793d35d2b5d43230",
      "size": 349
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw5/Powers.java": {
      "key": "a9ad97a6347ade5b3f7f614a7429e7d7058434039b0a9c05fa642118f395e637",
      "size": 534
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw6/bsearch.java": {
      "key": "e7966f99a82a16878ce8a9cb72834319221cdac765a181f1aefba7145f9c4510",
      "size": 1549
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw7/Sorts.java": {
      "key": "b07240a530938729fc215be0b306a2e0922f9cd43d44d23981f3311aeca82226",
      "size": 2158
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw8/Queue.java": {
      "key": "05944aa06e084de9af306e36a341352551d02d4acf65edba58aaa238fb239fe5",
      "size": 309
    },
    "02-winter-2022/cs502-data-structures/coursework/improved/hw9/BST.java": {
      "key": "e0e3aeb1bcf3e78e14a0a155acdb480924f2bd9f25b5eb0c059760f9329048bb",
      "size": 1691
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw3/question1.txt": {
      "key": "3a24608e9f7bcdae81ab04b30e040ce59f9dd21652cee929fd7a77218a2a2849",
      "size": 706
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw3/question2.txt": {
      "key": "185b4855a3179e1bf0623b1ea2e627057893f7e03a974e21b9b3276232d4af2c",
      "size": 694
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw3/question3.txt": {
      "key": "da6e1a2cd030731ef5646b314f23db2c9d76b0104150d0b0239648ef0cf742f9",
      "size": 593
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw3/question4.txt": {
      "key": "45eaf86256803e43c159113a85ce930dbd6de0a4cd05514acc9ab2279009b0fe",
      "size": 718
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw4/question1.txt": {
      "key": "11ac263f8a3fb5271f7d879633bf6cc7f53b6b2189745d4612b1cf33ab0f3c9d",
      "size": 904
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw4/question2.txt": {
      "key": "48df2c98877d1d3de83951c6afce4bea059a142bb53c9ec0e832b6286521bd91",
      "size": 1015
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw5/exponentTimings.java": {
      "key": "acc60ff710c1ddd12c05b09e7b01e6a81a7e79e1133f5b6da026c8aadd7143bd",
      "size": 3966
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw5/exponentTimings1.java": {
      "key": "f2823461e9defcf445b4540040bcc2afcf11674c681984ae1842ca82f8d9c754",
      "size": 2361
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw6/lsearch.java": {
      "key": "4280f07187e844fd92165f0e27aaa13179dde17fbdaffbeddcfa45efa47843a8",
      "size": 1102
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/hw8/Josephus.java": {
      "key": "9e0c34a615b6f132d60f47f6f1c54e723bdb8dc992d20fee6fc1b00c843029f3",
      "size": 1446
    },
    "02-winter-2022/cs502-data-structures/coursework/originals/timings.csv": {
      "key": "9a25835e1b4e76bdf8b440752b903c08fef7e540898c1645e9f7621fe50cbab3",
      "size": 477
    },
    "02-winter-2022/cs502-data-structures/coursework/practice/Practice.java": {
      "key": "039eb6fd70283f2a597430a94c3bcfe2f248e66e1131c83b5badf53394d8d7db",
      "size": 3488
    },
    "02-winter-2022/cs502-data-structures/coursework/practice/README.md": {
      "key": "b9b8c101a0eb741c2ba35161c39aace9da9b36af8678602958edf79dadee96c0",
      "size": 3599
    },
    "02-winter-2022/cs502-data-structures/coursework/verify.py": {
      "key": "d1447d9d6d6f7ca31ca369a118ac3000a6816bfb8f8b95cd0575d3f7f8b11f90",
      "size": 7958
    },
    "02-winter-2022/cs502-data-structures/weeks/week-00.md": {
      "key": "c6fbdbfc6b2cf6e72097c24ae1bec021023e3200329be60ab4497beb76c03de7",
      "size": 499
    },
    "02-winter-2022/cs502-data-structures/weeks/week-01.md": {
      "key": "9e89384001484a5576a8d458a1d729b6360cba41a6249e0a53cbe67a868ea04c",
      "size": 593
    },
    "02-winter-2022/cs502-data-structures/weeks/week-02.md": {
      "key": "a7dd2e403f228f78e55a231f968b97bfcbd3bebb79aa2b4448796ff2000231ee",
      "size": 577
    },
    "02-winter-2022/cs502-data-structures/weeks/week-03.md": {
      "key": "6e1d9f4e43eda55e9d7d038cf55632e9b5726ff2c806d79db1181f80964f63d5",
      "size": 531
    },
    "02-winter-2022/cs502-data-structures/weeks/week-04.md": {
      "key": "414891e3f47a2e95f96dc56a8ebbbdecbde235b1d1d968b7f11e2e1b4305953f",
      "size": 573
    },
    "02-winter-2022/cs502-data-structures/weeks/week-05.md": {
      "key": "39b26cbae5ad459cc2f5e58b1d9a63083863d9515a26e187f86dd3a29063a17f",
      "size": 571
    },
    "02-winter-2022/cs502-data-structures/weeks/week-06.md": {
      "key": "422a921e6ca4259498c1e90595d063d29a77d25ba4085547d1181b7884fb0dc7",
      "size": 574
    },
    "02-winter-2022/cs502-data-structures/weeks/week-07.md": {
      "key": "2b34dae8d6b5d28413afc7e3f571505d99e1772b89ceff065c8304b4d39a40d8",
      "size": 580
    },
    "02-winter-2022/cs502-data-structures/weeks/week-08.md": {
      "key": "07d21990afd91607598ac8edb8e8384cf746f161a7ac6f4a1d3a7878d1e1bbf2",
      "size": 557
    },
    "02-winter-2022/cs502-data-structures/weeks/week-09.md": {
      "key": "b45e7dd84cf94097ccf9e56d3e9a3daafb8c45cd846d8b6450631c950de914c0",
      "size": 612
    },
    "02-winter-2022/cs502-data-structures/weeks/week-10.md": {
      "key": "591736d69045346dd5e5507aa860e29790d9cd9c412662c79d2cd94d4b746b35",
      "size": 526
    },
    "02-winter-2022/cs504-design-patterns/AggressiveWarrior.java": {
      "key": "f153dadd09be7ac73e22e21c919630427b9be9dae273dbcb2c0f61782aeeaa9f",
      "size": 645
    },
    "02-winter-2022/cs504-design-patterns/ArmoredWarriorDecorator.java": {
      "key": "ae357c33099abd99b0355cc82665145585ff710e732e0b71d06881aa41f84a3d",
      "size": 162
    },
    "02-winter-2022/cs504-design-patterns/AttackCombatState.java": {
      "key": "d320c7e4f984489762086219e68761d78da16ec9f120abfd9eed61790bebe73d",
      "size": 266
    },
    "02-winter-2022/cs504-design-patterns/Combat.java": {
      "key": "fc2e8c29e41453733b5bc07c150bf713418dcedd5db6b6dd9cb53d6e9d335df0",
      "size": 530
    },
    "02-winter-2022/cs504-design-patterns/CombatContext.java": {
      "key": "52b61c9fad5a854221654bed2ffa4ead24142c98a9debbcf0ec204d2255b4e08",
      "size": 427
    },
    "02-winter-2022/cs504-design-patterns/CombatState.java": {
      "key": "f38f4435fa859dbbe976e297220ff3be2a4d2fe78e8d31189a1733f74ed0aaec",
      "size": 98
    },
    "02-winter-2022/cs504-design-patterns/DefenseCombatState.java": {
      "key": "c005e1342bdde3e79c0c03f5384ced8a99be32cffb253cb38a1ff6c5f8e7cdd3",
      "size": 263
    },
    "02-winter-2022/cs504-design-patterns/DefensiveWarrior.java": {
      "key": "878560235e1c8ec16a54936eaa45324519d64417264ce80e8de5d9f39b2e2048",
      "size": 642
    },
    "02-winter-2022/cs504-design-patterns/DesignDemo.java": {
      "key": "2582ed353f00230b37c9007aae1dff85cf5be73733f154f42fbbf24972b9e014",
      "size": 2064
    },
    "02-winter-2022/cs504-design-patterns/FILES.md": {
      "key": "001f199e30c0aa2e397ea58d3997e79890d7a6715a20fccebe725ef974038acf",
      "size": 14806
    },
    "02-winter-2022/cs504-design-patterns/InverseCombatState.java": {
      "key": "aac97465cec4f7deed1b714e2d5b3f12da6481b716b5405a0719938516f4954b",
      "size": 263
    },
    "02-winter-2022/cs504-design-patterns/PowerCombatState.java": {
      "key": "f6ccd02b7fa3d6e4a236dc978d9eac8ae4a90b7dffd4ffb170e2ada4e4f2fb6e",
      "size": 257
    },
    "02-winter-2022/cs504-design-patterns/README.md": {
      "key": "d8ea83ece037cd092bc9240517365b1bbdb272d84793002271ed44275552baa5",
      "size": 3212
    },
    "02-winter-2022/cs504-design-patterns/StrongWarriorDecorator.java": {
      "key": "e28ead386794293c979786c2fb49286bc137a5b3e753a1f9ce5e8539841d40b7",
      "size": 159
    },
    "02-winter-2022/cs504-design-patterns/TraditionalCombatState.java": {
      "key": "e08fc50111fee671d6999818e3b2e4c9f4cc6371fa234476e05b63ad8a2e688d",
      "size": 266
    },
    "02-winter-2022/cs504-design-patterns/Warrior.java": {
      "key": "e09c852e6fc5ae8e40011f77e89b75f8a7fd587d33bfcb3bd08cbf1a3742e48f",
      "size": 1721
    },
    "02-winter-2022/cs504-design-patterns/WarriorDecorator.java": {
      "key": "5b2240329f652987b1c0f05d4724883b47a7f6081676ca4767cb95de00009049",
      "size": 587
    },
    "02-winter-2022/cs504-design-patterns/coursework/A1/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "02-winter-2022/cs504-design-patterns/coursework/A1/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "02-winter-2022/cs504-design-patterns/coursework/A1/Input.java": {
      "key": "4c554a9864385568c17e22a5737d81b204df792d5a3179b0b8c3485dff23c3d0",
      "size": 434
    },
    "02-winter-2022/cs504-design-patterns/coursework/A1/MasterControl.java": {
      "key": "8f1b7edcf5042609e05768ca40d7b482fc5b56fea9a2c704c7f72b0de7825eb6",
      "size": 628
    },
    "02-winter-2022/cs504-design-patterns/coursework/A1/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "02-winter-2022/cs504-design-patterns/coursework/A1/a1.png": {
      "key": "4caf00c8cb5e6a40a7a598c5e1c30a346b027616272eab6f31bab35da86fdba6",
      "size": 114923
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/Input.java": {
      "key": "e6360f8e92103bb70b6500d587dbbf6caa1886bf2313e76ac2cab5ac5c857d92",
      "size": 441
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/MasterControl.java": {
      "key": "d288e9ec93e55db5f0794235747c493fa41b83336f427608ce1b31da2282f971",
      "size": 768
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/Output.java": {
      "key": "99d55e974eb755ba16feb624aff93d818ebfb221a1a1da306a73d6ae159a273a",
      "size": 193
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/ScannerWrapper.java": {
      "key": "66f981c0d66af307b4d79a738f97eed6c596d18cc40dabd4ae6eea3a7b7684ad",
      "size": 295
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "02-winter-2022/cs504-design-patterns/coursework/A2/a2.png": {
      "key": "6178a99dcb7c14ebb045999f40bb96c170c7c4d486f35c820c761708ae7965e0",
      "size": 193507
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/Input.java": {
      "key": "8cbaa6b6234878e66b0e933c05be8d8c5e03d85e187a0922874987ab02824d35",
      "size": 80
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/InputFromConsole.java": {
      "key": "f7a5532980a46e9e8a85fb0eb933dfaf1d44a6e03692766a1ed4a796a4b17501",
      "size": 655
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/InputFromFile.java": {
      "key": "2ae2486b35a17ea287d85f005a588023a0768449b52e20a31f9dad2bc7da9240",
      "size": 602
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/MasterControl.java": {
      "key": "0c678c9e625fe5fb6049e350ddcce6039ed352565bc7a44b6bf319d346892511",
      "size": 1573
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/Output.java": {
      "key": "4f4bb2c1c154d465c05bd951586d007fc9dde937a2a6e04340c8f8b84ea2e267",
      "size": 93
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/OutputToConsole.java": {
      "key": "8648e416f49dde1ff03881574d3abe0b09cf32768905eff16ab0f1e5615b19b7",
      "size": 318
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/OutputToFile.java": {
      "key": "ac16de268cf7d6c1d93458f22a9fb2461dcdf9f8d7ee91f4968e681da52386a3",
      "size": 526
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/ScannerWrapper.java": {
      "key": "66f981c0d66af307b4d79a738f97eed6c596d18cc40dabd4ae6eea3a7b7684ad",
      "size": 295
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "02-winter-2022/cs504-design-patterns/coursework/A3/a3.png": {
      "key": "8f26c873fdce409769cd9cb3ae8ee0da63f9c72d2de09a65f3a6d49627ac3724",
      "size": 295953
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/Input.java": {
      "key": "8cbaa6b6234878e66b0e933c05be8d8c5e03d85e187a0922874987ab02824d35",
      "size": 80
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/InputFactory.java": {
      "key": "52e304c14d8b9b76abe009a92fda4520ae101bbef27f03b46d74e9c2c3a2cbdf",
      "size": 542
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/InputFromConsole.java": {
      "key": "f7a5532980a46e9e8a85fb0eb933dfaf1d44a6e03692766a1ed4a796a4b17501",
      "size": 655
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/InputFromFile.java": {
      "key": "2ae2486b35a17ea287d85f005a588023a0768449b52e20a31f9dad2bc7da9240",
      "size": 602
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/MasterControl.java": {
      "key": "bc301d1817997cb06701655c588f2e130a355a7278244c15af2523f53ec966cd",
      "size": 1251
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/Output.java": {
      "key": "4f4bb2c1c154d465c05bd951586d007fc9dde937a2a6e04340c8f8b84ea2e267",
      "size": 93
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/OutputFactory.java": {
      "key": "554e41f076f5d09888a033bde8084bc40bd1a7871d62d2e403a133587a7c473b",
      "size": 458
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/OutputToConsole.java": {
      "key": "7c2149f0a2acb29791b09ee961bd9c03234b052e567ccf75cca32f4556822dae",
      "size": 329
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/OutputToFile.java": {
      "key": "ac16de268cf7d6c1d93458f22a9fb2461dcdf9f8d7ee91f4968e681da52386a3",
      "size": 526
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/OutputType.java": {
      "key": "42de4c87d97d4bdf2f842225fb5619b6704ab425dec8a669d23ee72706f5931d",
      "size": 352
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/ScannerWrapper.java": {
      "key": "66f981c0d66af307b4d79a738f97eed6c596d18cc40dabd4ae6eea3a7b7684ad",
      "size": 295
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "02-winter-2022/cs504-design-patterns/coursework/A4/a4.png": {
      "key": "84d5acb4df3dfbb79921c69917856a2d1677074df6746319c270749b922a56a0",
      "size": 415011
    },
    "02-winter-2022/cs504-design-patterns/coursework/A5/AggressiveWarrior.java": {
      "key": "0c32f7f950cf4e0ef3b0d14b88e854f8654106d2ed84e8d39dc55609ac1fdadd",
      "size": 317
    },
    "02-winter-2022/cs504-design-patterns/coursework/A5/DefensiveWarrior.java": {
      "key": "4d8844cf1002e668b58f5abf69f9eb5939a49a78ee64777df968464532164050",
      "size": 313
    },
    "02-winter-2022/cs504-design-patterns/coursework/A5/Warrior.java": {
      "key": "d42f12e0f96389308b0f171e69f5d4fb822a165b47dcb039b013f29a1326cc4b",
      "size": 1448
    },
    "02-winter-2022/cs504-design-patterns/coursework/A5/a5.png": {
      "key": "d75bb161a7f62fe714d90e9da0d3abd083f2a59f829fb3ffca98ef025ed9abd2",
      "size": 114062
    },
    "02-winter-2022/cs504-design-patterns/coursework/A6/AggressiveWarrior.java": {
      "key": "bdd8f63f06335542aedd4ed7815da509e3cabfa84b50941b29750813a267ff59",
      "size": 550
    },
    "02-winter-2022/cs504-design-patterns/coursework/A6/DefensiveWarrior.java": {
      "key": "50fafafee0b4dbac21f756708bd99e54bc878a663d22b59b83df92a52a9dd42b",
      "size": 547
    },
    "02-winter-2022/cs504-design-patterns/coursework/A6/Warrior.java": {
      "key": "0c6f9aef39af38c7c759c549597299c35364c534e066cf183e5acbbc42a014be",
      "size": 1693
    },
    "02-winter-2022/cs504-design-patterns/coursework/A6/a6.png": {
      "key": "571a84cded9f0ea7d0207a66fe3a71d647157f76dc10e6e5aec4183eb191d5a4",
      "size": 140448
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/AggressiveWarrior.java": {
      "key": "a75e14c3549202b3ac380656b44354b2fe5a6c591361b3d5822b1e8240fef74f",
      "size": 644
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/ArmoredWarriorDecorator.java": {
      "key": "f0ac58156897145ed555cf2e27cca9a628cd48a7e173ec9945510f57476d42eb",
      "size": 163
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/DefensiveWarrior.java": {
      "key": "facd0beb08999917b504fbec92b7ba3980eeb3dd77f0bee3c41124a86c4a340d",
      "size": 641
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/StrongWarriorDecorator.java": {
      "key": "1874e4bcccbaa515377324821477618683bc8d116433b9478ae21929bf0883ea",
      "size": 160
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/Warrior.java": {
      "key": "0ce3c3f1940447aa9c25aa958cd1a4df4433f9af13d75beb3fa11388b8adb06c",
      "size": 1720
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/WarriorDecorator.java": {
      "key": "960258b2433928beee2f939a2bc1cb19b50094663506fbaaa2d8d38a9faf38cb",
      "size": 592
    },
    "02-winter-2022/cs504-design-patterns/coursework/A7/a7.png": {
      "key": "25a2746fe23881af26becacde4b0eff21b7182bbd65bdce13eed15e882e2b700",
      "size": 217958
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/AggressiveWarrior.java": {
      "key": "a75e14c3549202b3ac380656b44354b2fe5a6c591361b3d5822b1e8240fef74f",
      "size": 644
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/ArmoredWarriorDecorator.java": {
      "key": "f0ac58156897145ed555cf2e27cca9a628cd48a7e173ec9945510f57476d42eb",
      "size": 163
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/AttackCombatState.java": {
      "key": "8592a617920e9e5bf494ebbbc9274bc8aed47d01611a01a17d5bbbfe96c8d6d5",
      "size": 267
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/Combat.java": {
      "key": "fc2e8c29e41453733b5bc07c150bf713418dcedd5db6b6dd9cb53d6e9d335df0",
      "size": 530
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/CombatContext.java": {
      "key": "52b61c9fad5a854221654bed2ffa4ead24142c98a9debbcf0ec204d2255b4e08",
      "size": 427
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/CombatState.java": {
      "key": "a8e806ebf8b91e85886b0ee54bae5027349e834aa7d12210bae2ebfaf4bd33ec",
      "size": 99
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/DefenseCombatState.java": {
      "key": "0374397d6f7819bc2ba6bee85e4687bcc4cc2076a69cf0a62019dd6173e41c40",
      "size": 264
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/DefensiveWarrior.java": {
      "key": "facd0beb08999917b504fbec92b7ba3980eeb3dd77f0bee3c41124a86c4a340d",
      "size": 641
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/InverseCombatState.java": {
      "key": "c7458ffebe976766939ba30698e83e06a79769590f2dae32a6b6987b2eeb47ea",
      "size": 264
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/PowerCombatState.java": {
      "key": "d250fcc409511e75ecefd47c50300f32ed610aa104b79c1c7e5854e2e1e5fdcb",
      "size": 258
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/StrongWarriorDecorator.java": {
      "key": "1874e4bcccbaa515377324821477618683bc8d116433b9478ae21929bf0883ea",
      "size": 160
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/TraditionalCombatState.java": {
      "key": "622d18902d97d9590723059f5bf3c6df230eeda893512a4d6dd66abfd50236d9",
      "size": 267
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/Warrior.java": {
      "key": "0ce3c3f1940447aa9c25aa958cd1a4df4433f9af13d75beb3fa11388b8adb06c",
      "size": 1720
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/WarriorDecorator.java": {
      "key": "5b2240329f652987b1c0f05d4724883b47a7f6081676ca4767cb95de00009049",
      "size": 587
    },
    "02-winter-2022/cs504-design-patterns/coursework/A8/a8.png": {
      "key": "adcb52c6c5f7193d8703e85d89210a8085774c2b4225dc40781b93ceb7f36dce",
      "size": 420565
    },
    "02-winter-2022/cs504-design-patterns/coursework/COURSEWORK.md": {
      "key": "a2bffa9e765e9a39668909f0ebb7ad80f7a85cb051ef1d9cf9b55b6db1fbdd50",
      "size": 5135
    },
    "02-winter-2022/cs504-design-patterns/coursework/PROVENANCE.md": {
      "key": "6c3e488f1fc428e458bcad366f4b215335c09434bfcc9b5ad7280e92ef8fc512",
      "size": 8860
    },
    "02-winter-2022/cs504-design-patterns/coursework/README.md": {
      "key": "5670d559932986fb7e85bedc651fe6e5466dcee02160861caf3033ab972e5ec0",
      "size": 5478
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/Corporation.java": {
      "key": "6e07b1b749dca349c186cf06902e64f55a48679a89e97790a369d873484d7b26",
      "size": 1928
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/Engineers.java": {
      "key": "6ef0794e27a44788d90a0e8c8dcefc7d67ae8afda27f17614ead43fd19931ded",
      "size": 368
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/Managers.java": {
      "key": "f3a3d7c3b5bcd741bf7fc9e84e7d0f592dc345f39ae17831c808e0c5a3ed91ee",
      "size": 362
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/SampleStaff.java": {
      "key": "743e67087ef86a5a33c5b86378678195980aa90dff1cca08a0ddf3f650f0b2e0",
      "size": 883
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/1/wrapper.png": {
      "key": "ed7396b32c66e7f2552eb2c4b8da46aa3345c0ddf4d64924bcced06033ee56cd",
      "size": 187530
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/2.png": {
      "key": "374f8768d7a7ddd3e09d4021016b1a9c36a2d546eb6da4447e2773bede637011",
      "size": 191263
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/Corporation.java": {
      "key": "172896b43f9d26acbf366ade72a2cb2db7fa3bb110e6ebd764829bebe67e4bf9",
      "size": 1890
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/Employees.java": {
      "key": "a89b21a7550b837177d12181fea787a474180a379d1305a53fcec63f38a103a7",
      "size": 97
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/Engineers.java": {
      "key": "b042d32c2d02544bb829c051648ddd7a146688665d9f8b35459e053bb863d55a",
      "size": 532
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/Managers.java": {
      "key": "251e737cdfce8703b213eec2749a1a1c158583ddeffd2613c6c04fa111526651",
      "size": 527
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/SampleStaff.java": {
      "key": "743e67087ef86a5a33c5b86378678195980aa90dff1cca08a0ddf3f650f0b2e0",
      "size": 883
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/2/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/3.png": {
      "key": "4767d118fdc384f00eab51f149dbdc5d6ea5e0ae74f8bf78a80a7c6c14fd7289",
      "size": 245011
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/ArbitraryStatisticsServiceFactory.java": {
      "key": "0cc9b1b3685af522100ddf1df24989800361b081cfddf647e4a95ac9467ed430",
      "size": 605
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/Corporation.java": {
      "key": "0a44e19ac66905a9dd91c0da4fa7b7a1687fbb49e237bbdb1521ffc65477314c",
      "size": 2083
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/Employees.java": {
      "key": "a89b21a7550b837177d12181fea787a474180a379d1305a53fcec63f38a103a7",
      "size": 97
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/Engineers.java": {
      "key": "b042d32c2d02544bb829c051648ddd7a146688665d9f8b35459e053bb863d55a",
      "size": 532
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/Managers.java": {
      "key": "251e737cdfce8703b213eec2749a1a1c158583ddeffd2613c6c04fa111526651",
      "size": 527
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/SampleStaff.java": {
      "key": "743e67087ef86a5a33c5b86378678195980aa90dff1cca08a0ddf3f650f0b2e0",
      "size": 883
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/3/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Administrator.java": {
      "key": "aad94a1a026fdbd49f08e1e661119caf4c42e09e24f1f655b716c68395040f1a",
      "size": 1089
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Calculate.java": {
      "key": "787bf6dee17e3491e955899fbebdf31c227224f2acad702da0431c3d7aca9358",
      "size": 294
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Circle.java": {
      "key": "0e9237082496fffbd786c34e21b248ff594cab50ffb3d94ee11e80ef8c44d274",
      "size": 181
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Coin.java": {
      "key": "da13cd4604cab1527cec47459f0ef328609dedf18e1e1ff06071e08d0fe6782c",
      "size": 739
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CoinBundle.java": {
      "key": "91f4206341eaa8e48de810581eb20051557368ccff9e92a601e1244920e8c469",
      "size": 650
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Cookie.java": {
      "key": "599c3a010389f4ad0c1a9dc8542b53577183a026ebefc3df70346f9c60a03dc3",
      "size": 1463
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieBase.java": {
      "key": "42bad9aa26ab4868c0cee5b5de84fc5b15f496f6b18a2528897fdfca8163861d",
      "size": 1177
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieChecks.java": {
      "key": "bc57a1a8cc1657d76c753418bf0ba3b0371b146aafea71e0baccd07acd7bd11f",
      "size": 2155
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieContents.java": {
      "key": "666da0774636dfeab864390e06f736b96733832c77f275e7ba446b9b2ab7ac9a",
      "size": 1276
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieContext.java": {
      "key": "1bd529e64ce0fb5fd5865cc5416acd269a8a16e6a7f25f22cb0b4a294b915055",
      "size": 540
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieDecorator.java": {
      "key": "b767618acd774f806b3f21399afb0bd17e0472784b71c9d3c23b2e30d3010e37",
      "size": 611
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieDetails.java": {
      "key": "566f534beec0d72a0b0f3c7d2fdb831c9ffd6c5a71f351df4bd4cab72064500e",
      "size": 71
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieDistributed.java": {
      "key": "a9f72480d83216b4047866ce8b5085d058ec8a338f31eb47b9378471502125d0",
      "size": 171
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieShape.java": {
      "key": "25355f618eefc9e90679ea4de37e0fae56bae0a499dd7a0eb2643cdf0873720d",
      "size": 295
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieShapeFactory.java": {
      "key": "b91c229fd185c5ac4b99e1e90c0715af13b47185ebc3f519433dfb6a3ff417cd",
      "size": 305
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieState.java": {
      "key": "0bec24d2c18b68c8f1c81be6b0bc61554fd2defde1c1d2bf64bfcb55b75941e6",
      "size": 98
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieTotal.java": {
      "key": "0ef8f57cb361a28ce60e8531388d77707c065d6b2e59ee516e0abf3b8f151ee0",
      "size": 735
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CookieVendingMachine.java": {
      "key": "7c7073b574f27039be9fb846d87595535e70b82349e77e0493654595af55e241",
      "size": 2532
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Currency.java": {
      "key": "a4d4bde342b44cb4cf13b14ac26d6dd9e6ff58cc44c635627a2ed95f412750d2",
      "size": 99
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/CurrencyRefund.java": {
      "key": "e47e1038fb5a44f1e21beb244438e8aeb1aa314cc9923229d5bcd5ab9aa52e74",
      "size": 170
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Deposit.java": {
      "key": "552c2d766125cd73440a6f04f0cfbbdbff7f62601ffdd4a09a923301f92df1c6",
      "size": 953
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Heart.java": {
      "key": "3745f7cdf484a78d4bbb23449128b5868eb1b9f52c177f8d671b7ef7f39c8292",
      "size": 178
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/ScannerWrapper.java": {
      "key": "cbde0a6e6bb27ee86cd59dad4faee6fcf911b0e161d69de520a7014cdc1562db",
      "size": 420
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/Star.java": {
      "key": "0ed9b6a547da594351ff55e0db14140226601539b135a24026f7027e2aa32168",
      "size": 175
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/WaitingForDeposit.java": {
      "key": "d84b555d6d4a42c6d039e036e000c91d1226a1ad1bd16d67c14af9dc74230b6e",
      "size": 209
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/Final/final.png": {
      "key": "49c043645a5dfccb9e751760989d3f4cca31d6a83740254849fe29ad89e33bca",
      "size": 1007597
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/SortChecks.java": {
      "key": "03b160d93fcd3e06071083a79f53b7675995a30f46428281b95414c1e83eb37d",
      "size": 759
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/ArbitraryStatisticsServiceWrapper.java": {
      "key": "61c102a5db265fcdd2ed50a42cfa031da2d59eb61cc3b78882beb61471156539",
      "size": 135
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/Corporation.java": {
      "key": "caa4377a0077789c5cb3ba1a0cdf2e6dce31a290d4e58e782ffc1df6c7e3675e",
      "size": 962
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/Engineers.java": {
      "key": "3a2b3f30de7030a32cf8031c0052f577ac58688e09af8c1f4281bb2ee163a7ed",
      "size": 245
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/Managers.java": {
      "key": "763e82b010f94ddceef5ff279c154c3736adb1fa806985096562e4287378608c",
      "size": 240
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/Midterm-UML.png": {
      "key": "d4ac2921c2d0541126fa190c11e3837741532b813ab80c8e214e87ffa45b9bf3",
      "size": 96736
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/PayReport.java": {
      "key": "325a498dfb937bc30a6543a7b590b436947e4befde8142bdd8b2aeac15776ee4",
      "size": 745
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midterm/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/BubbleSort.java": {
      "key": "7cafd0e371457be476d4e624acfc707c262366fe32e1187e3427af00d5e76196",
      "size": 192
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/Corporation.java": {
      "key": "8f7ecc195e2750c37bac318eafdffbcf0f1d3b7f2af701f1ba504d811487dc84",
      "size": 816
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/Employee.java": {
      "key": "607056ff94bc689349f80c8207e7841321ef9858ab32efef3ac158e2fdc877da",
      "size": 395
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/Engineers.java": {
      "key": "a6748c14acc555df359e3b04162d1312b360b1d8eabd4bedca89c2dc87eea582",
      "size": 261
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/HeapSort.java": {
      "key": "c451b8a428b7e42d95c59977250b661ec0b99ca3bbf5be31d49a5bb1d42fbe12",
      "size": 188
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/Managers.java": {
      "key": "26d0dac7cc646cdbc21cc16ae20bc407f1c0184a46fdb964c46f1c1da00b53cf",
      "size": 258
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/ShellSort.java": {
      "key": "91b0ad10497370e8676742b59262264a32e4b23b7b1aa479650f045830ebb1f9",
      "size": 190
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/Sorting.java": {
      "key": "86dd08fdcc9e390b1229d5802962780450374f0e7fa8d441bb6d7b264a1e6c49",
      "size": 98
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/SortingFactory.java": {
      "key": "746f9a07f7f74ee39ce66f9e9771f2b6d98e22139f65c90ef5e9e4e152e8042b",
      "size": 327
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/StrategyChecks.java": {
      "key": "92a31bd0499d7bbe752c6d0cd3ed8cef14bd3c149993b5b5d0250dc486573b1d",
      "size": 815
    },
    "02-winter-2022/cs504-design-patterns/coursework/UML/midtermfinal/midterm.png": {
      "key": "943297c980105ee051429abca81df791f4f07f4689a62ad840e0cfdefc93239a",
      "size": 231018
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A1/CircularShifter.java": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A2/CircularShifter.java": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A3/CircularShifter.java": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A3/MasterControl.java": {
      "key": "af78f1612aff48d3d750572e63748cbbc2d5c55f5657b606acc11425c2002262",
      "size": 1396
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A4/CircularShifter.java": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A4/InputFactory.java": {
      "key": "e93a20f6b52f91ed8d017261542d8b0ae608d98e432aa0307affabcdfb0928e8",
      "size": 506
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A4/OutputFactory.java": {
      "key": "e81e10757832a6b2d31287ac205d865b39c4a2ce756fbf9fe03c04aa5a599c97",
      "size": 307
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A5/AggressiveWarrior.java": {
      "key": "00aa8549de6ef0e7d780d70f69c07e3845c50154b1323e5620feb029f5680bd8",
      "size": 287
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A5/DefensiveWarrior.java": {
      "key": "71835925656ce081f1eb24995ec156edf52d6d76fb779539df131fa872c9345a",
      "size": 283
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A5/Warrior.java": {
      "key": "dbfe635bc9c7071a17fa3ca79128779711ecb0648b4aca237131b8995eca62fd",
      "size": 1120
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A6/AggressiveWarrior.java": {
      "key": "4af5d1cfb8da062b6eff00018ddf81a01bd9b72ff83da88580177414332298b1",
      "size": 520
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A6/DefensiveWarrior.java": {
      "key": "cb19c56f51bfd422d95c5a2309a0afa75bbe406dabfd628d072d3faf1a4f459f",
      "size": 517
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A6/Warrior.java": {
      "key": "43d5d51e3f79323591348b847974ee88c092e6d7c905e00858dfafd9e34d2cc8",
      "size": 1365
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A7/AggressiveWarrior.java": {
      "key": "8b18d5da52127fcfe470bcccdb61fbda0dbdd53a6fac4ea93a13bc1337b17fc0",
      "size": 614
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A7/DefensiveWarrior.java": {
      "key": "9aa23c9d87f6179decac8a6f87b620d1f4f1c9ade0dc117af600c4b2bdf825f1",
      "size": 611
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A7/Warrior.java": {
      "key": "3e84fffa184bd2f5e9d7a756221159ee906a5a7428bb20706bccad6f3f6c84b8",
      "size": 1392
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A8/AggressiveWarrior.java": {
      "key": "8b18d5da52127fcfe470bcccdb61fbda0dbdd53a6fac4ea93a13bc1337b17fc0",
      "size": 614
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A8/DefensiveWarrior.java": {
      "key": "9aa23c9d87f6179decac8a6f87b620d1f4f1c9ade0dc117af600c4b2bdf825f1",
      "size": 611
    },
    "02-winter-2022/cs504-design-patterns/coursework/baseline/A8/Warrior.java": {
      "key": "3e84fffa184bd2f5e9d7a756221159ee906a5a7428bb20706bccad6f3f6c84b8",
      "size": 1392
    },
    "02-winter-2022/cs504-design-patterns/coursework/verify.py": {
      "key": "8671dd98cadc018b010a27f83baf173c1e7130370dc09e860e3a07523b989299",
      "size": 9059
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-00.md": {
      "key": "ecc028097b13324d3a3b0ca6d5291eec027b3dfbb90a01e74a53dbfe553043e5",
      "size": 523
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-01.md": {
      "key": "3699b287e92f149a28e28c3503b85e86dced592a6db1586f0cf15872e5143719",
      "size": 552
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-02.md": {
      "key": "24ed5fdd79c5b49c772d659edee339e44a093ee797c82e9f6f6e9cf6de761cfb",
      "size": 553
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-03.md": {
      "key": "ecc3a6f4376bab5219893d845c9883d5a8315fdc47fa92816ba51171be81714d",
      "size": 520
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-04.md": {
      "key": "ed2413040e31bc947330470c5f09e824ae363f8c5134401be0f5b6c5cb730c67",
      "size": 548
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-05.md": {
      "key": "56bbb3bf35bcbd2e05dc284410cc812196c4fd53ec1cc4f1b3e9b1935fa72911",
      "size": 618
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-06.md": {
      "key": "4bd29565c3a9c5b71cd58f1966bf32473a5f874d316bfcff978b92dc5360a6ce",
      "size": 545
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-07.md": {
      "key": "260e5358cbeaebc4eb33589114eb3919d8b76dc58a51b0863c4452414655d456",
      "size": 558
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-08.md": {
      "key": "39117819dfc1b60cf0764533b7914fef3e31a267150ad870c9c91ad2c16038a8",
      "size": 555
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-09.md": {
      "key": "9e9d8fef0aef44b4fc38d70af3a6c86c485bce12decc9e436b84972267e46194",
      "size": 555
    },
    "02-winter-2022/cs504-design-patterns/weeks/week-10.md": {
      "key": "e5d12d39d496e56327250124c09ec2d29c2e4b3ae924a66cd31bafbd952fe96e",
      "size": 545
    },
    "02-winter-2022/dsci501-quantitative-foundations/FILES.md": {
      "key": "8c5c1d9b0ee2e4deb0a39deb7090273274eba05343afbf5a14f7773952b3498f",
      "size": 1461
    },
    "02-winter-2022/dsci501-quantitative-foundations/README.md": {
      "key": "0acadef446aca774023dd9ae1552e8d744886d5a9e80489aa5b12006144f40e7",
      "size": 3391
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/HW1.ipynb": {
      "key": "b6e152f22f57f98a992ffca69e6ba9d432a0a0aeb427628f01d99091501ec326",
      "size": 6128
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/HW2.ipynb": {
      "key": "8d0e500b2fb42aa2edc357babb7666e13312a39cf7d4214c868013fa1e6b6d1f",
      "size": 5986
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/HW3.ipynb": {
      "key": "a94385d75e84a88f47b7d559ea465925e4aa84426167cba02fc043699b5f8f44",
      "size": 6542
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/HW4.ipynb": {
      "key": "929147126a2e24d61315979126bb6602d44ef06699629a87e0b8a0c7a691b2c8",
      "size": 5950
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/PRACTICE.md": {
      "key": "d8fe6f963a7be1d3ba90aa11348f85bbdf3f1460c57b50d2bc679700eaede22d",
      "size": 6212
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/README.md": {
      "key": "d4435173c39d29a8ee151eb1a4cceddf7fae55f5eac74d1435cb99cff8f04f2c",
      "size": 3587
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/check_practice.py": {
      "key": "748c7b08472fbb46223f3d99eb82349e43603590bd6640c355c9e0cafb1cbdcb",
      "size": 2475
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/corrected/hw1.py": {
      "key": "cc8bc737b952230f0a2ded739afa9f4bcfc230aadd7ead128c2118eedd5aa9d5",
      "size": 1411
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/corrected/hw2.py": {
      "key": "314e6258426dad72ca673deeffe3d4f7bd828383f54374dbfdb0e0279e8a2ab7",
      "size": 1196
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/corrected/hw3.py": {
      "key": "2cfc65ca308a4712e2e33d0f2340eecc415c4ccc4e2069a8ae90497ad66ad9e2",
      "size": 971
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/corrected/hw4.py": {
      "key": "334d5e47ca4280f2b2965aa9d819ab995fb8a9649c7ae9620943dff3a44a7ab8",
      "size": 1635
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/original/hw1.py": {
      "key": "2446d282b9b52762a92d81b09a74486b6cf2818698e796d8c0194ebd841196d4",
      "size": 674
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/original/hw2.py": {
      "key": "8711bf2effae2abd7b9e066a07271d65ff8849dae378fbb945d3e3c4314c95c2",
      "size": 690
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/original/hw3.py": {
      "key": "c63701d290cbcf5526f3662ba0e5089cd5db94cbba0eeff5435545214f64e287",
      "size": 923
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/original/hw4.py": {
      "key": "f921c209396c6b771635ee0d49afaa8cdda079ad91b405d7e1747a4aa29720f2",
      "size": 785
    },
    "02-winter-2022/dsci501-quantitative-foundations/coursework/verify.py": {
      "key": "b546d71e0514e93dec003045605695c9945d2395cf32b65fd62afefe10175160",
      "size": 3393
    },
    "02-winter-2022/dsci501-quantitative-foundations/numerical_checks.py": {
      "key": "05eaa18e6bb3fbaa9e702498125c68269757f76f9fc0df249c27a3b68a501968",
      "size": 2410
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-00.md": {
      "key": "ed94e8a570bb9a817a71f59d34549c060aa45b1a46a3d366907e2ba307077eb2",
      "size": 628
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-01.md": {
      "key": "2f88ad098e68ff232c27304dcc6997776009a60165736d4eebacf5d951d78a03",
      "size": 582
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-02.md": {
      "key": "8019ccf3135217bdec42c3169fa9ae33a8dfa5fba6ce46050c005e0a47466def",
      "size": 623
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-03.md": {
      "key": "c16738cbf85e5fae6dc28891722f2a7d89770bbd1471b6b074307775f9e77bd5",
      "size": 633
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-04.md": {
      "key": "c290e398f0f81c0fae241559e8823a7a8695969f611cf57daf62c2cd637bc789",
      "size": 602
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-05.md": {
      "key": "a51100dabb45943f3464d09e1d783394e03aacff0bd0c3a984df1cbea3473314",
      "size": 699
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-06.md": {
      "key": "51d72e8b2325cfd0c950029bd140c1c39ceb1b6e272c6cd479bc16bc5b9c6648",
      "size": 576
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-07.md": {
      "key": "08fa4150e4975dbb8b3a641fe7b369a30740a7060b16590cd96bece01700489a",
      "size": 600
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-08.md": {
      "key": "657848c2d71c14c538d9d42e473aa3a8716412e90d2809d870bfb1cd8b674201",
      "size": 625
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-09.md": {
      "key": "ff8228627f5bdb15dc0e54dcc2928ba1eba7daa3b0d317e6652bb054e3f89562",
      "size": 554
    },
    "02-winter-2022/dsci501-quantitative-foundations/weeks/week-10.md": {
      "key": "9ae7e5e58a1143e501ed8cdea36db732ae511b71ed8038b1c03eaef45ba0934c",
      "size": 614
    },
    "02-winter-2022/info608-human-computer-interaction/FILES.md": {
      "key": "befd8d3cee4c1599533ea6bb453939296313f056287ef5521d1b93188eadaaec",
      "size": 800
    },
    "02-winter-2022/info608-human-computer-interaction/README.md": {
      "key": "07887219dcb1334f636aa694776cf5d6489f149aa32f8773d836869e31a320d6",
      "size": 3453
    },
    "02-winter-2022/info608-human-computer-interaction/coursework/README.md": {
      "key": "a07c11f4533f4e48b00558e8318243f6acf28aa8cae0f29348a91356d6bda1aa",
      "size": 2291
    },
    "02-winter-2022/info608-human-computer-interaction/coursework/design-notes.md": {
      "key": "72cffe8d7c4fb6470aad6affa2ec6bbdf7c24f1b71c9ebf15f588cc25a62e063",
      "size": 4478
    },
    "02-winter-2022/info608-human-computer-interaction/coursework/final.md": {
      "key": "9fef2bee7f4ff3dda714b5cf9f7624201056bb7e39af1092c421abf418a236bc",
      "size": 2884
    },
    "02-winter-2022/info608-human-computer-interaction/coursework/individual.md": {
      "key": "6b64526add4c9101237ad49a0f23cc42811f3b6c05c964876a5f848a836a34a6",
      "size": 2467
    },
    "02-winter-2022/info608-human-computer-interaction/coursework/study.md": {
      "key": "48e827dbc4b0cbcef603853db927a74836ed3c6364d0615c1f9c274d7acf227d",
      "size": 3003
    },
    "02-winter-2022/info608-human-computer-interaction/coursework/verify.py": {
      "key": "5e58100c823bd738c76edbd8a7fb3f8315f79dca352eef3fd087a0b581e83c54",
      "size": 2110
    },
    "02-winter-2022/info608-human-computer-interaction/ratings.py": {
      "key": "d676fa0125a28fd075859da016df318cb05c269201a372278c3f012b5ee5707b",
      "size": 935
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-00.md": {
      "key": "faa4b0162f9bf541a63f463f6eec1fca827964061b31c7c855c59d666001c64a",
      "size": 633
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-01.md": {
      "key": "469549b00902b79e5d591fe8245167a54ea2368160eb2506221738958e8bdcdf",
      "size": 630
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-02.md": {
      "key": "aa307a37b07664967693d205ff65816d8c867935dbc4ae11b824a573db9779f6",
      "size": 631
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-03.md": {
      "key": "ff65af7809a9f7aa3ee309a028fd7a126fb73569cdff4cca38924ee6394abf21",
      "size": 641
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-04.md": {
      "key": "c9a231d0c87177f73943c18cc07c45152005ad80ed41ad882ce9fd349a16d6ab",
      "size": 619
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-05.md": {
      "key": "fde29652365ac340585c75dc37309d71bb1574781b0b957903df797e4cce7c85",
      "size": 596
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-06.md": {
      "key": "ee2215db8c695eae950e1ff969d0249c7fcd848f608f5ba32319c4b5ef422474",
      "size": 625
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-07.md": {
      "key": "2e5fc2044f749186205744928a0402a82bac3cfaff29575ee1a29a272c816587",
      "size": 619
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-08.md": {
      "key": "b3fcc3311f0cb1a66e6ca0c672d6809bafa90fdebac6db2f5b2013a46b7d3144",
      "size": 576
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-09.md": {
      "key": "099e54f005425030c4776d81b0e4028cf364984fc6219edc167aae9e9f52f46b",
      "size": 644
    },
    "02-winter-2022/info608-human-computer-interaction/weeks/week-10.md": {
      "key": "d23a828b7758361c154ea3b70e9795a4ab59ef3981d86852ebb14bee5f2048b0",
      "size": 617
    },
    "03-spring-2022/cs501-programming/FILES.md": {
      "key": "06401b55a8a38247ad6bde8977d571ceb7defaf1c3de62b90eead06dbce73061",
      "size": 4480
    },
    "03-spring-2022/cs501-programming/README.md": {
      "key": "e1892673b041543afd96eaf92c9bab6098cec53f5cb23a32feb9a5542f152e37",
      "size": 3203
    },
    "03-spring-2022/cs501-programming/Recipe.java": {
      "key": "d32f8f96d47abdabcd1b1c5f9684ff1dd6ac698c78361d9d380ed1304aa46e7e",
      "size": 1547
    },
    "03-spring-2022/cs501-programming/coursework/README.md": {
      "key": "e93f95694f728342603d7dc3740b7c64d1b61d985c6bd86923cb2939cbfb077e",
      "size": 4130
    },
    "03-spring-2022/cs501-programming/coursework/Week0/practice.py": {
      "key": "9d29caf8c60c7bd6ba8181e65b189eb4446b2ba0b750b858c1477044fa818ba1",
      "size": 1704
    },
    "03-spring-2022/cs501-programming/coursework/Week1/lab/Calorie.java": {
      "key": "65ffdcb1355d31ea6a9b961ff19068376fe523b9ac61d7dc3309de111a11adf9",
      "size": 1147
    },
    "03-spring-2022/cs501-programming/coursework/Week1/meeting/Paint.java": {
      "key": "2b8037d408e2b164137993b0b3910d9e68e2a5239dc28f7ceda4b9b0ff59cab4",
      "size": 588
    },
    "03-spring-2022/cs501-programming/coursework/Week2/lab/TestScoreStatistics.java": {
      "key": "1c15d3e57ff2fd44884b2f49ffdb47377c28d5c1cad15bb7338c31cd06e1c49d",
      "size": 956
    },
    "03-spring-2022/cs501-programming/coursework/Week2/meeting/Identity.java": {
      "key": "3adbbc052d475ea62b06fc49f1aa19fde3129168d8be6de7a7164034c5257462",
      "size": 744
    },
    "03-spring-2022/cs501-programming/coursework/Week3/lab/BinaryToDec.java": {
      "key": "6d1f0559611945b29983791736d5db433302ba2564b3a987130c583b4a6f4b81",
      "size": 476
    },
    "03-spring-2022/cs501-programming/coursework/Week3/lab/BinarytoDecimalScanner.java": {
      "key": "ce86ac177e5657646c2865f7f318606a735621dc4d6f7978e66fb0a7cca1195a",
      "size": 1301
    },
    "03-spring-2022/cs501-programming/coursework/Week3/meeting/PaintTakeTwo.java": {
      "key": "57352a92026c76d5efcfba53dfdb5983d155bd3368fe1c62cf8c9a6cb267afb3",
      "size": 1304
    },
    "03-spring-2022/cs501-programming/coursework/Week4/lab/Driver.java": {
      "key": "d5ba2fa295420d146e1180ce39d2cca4f23d10670faefbf34c7b2a20b1e054e1",
      "size": 2034
    },
    "03-spring-2022/cs501-programming/coursework/Week4/lab/Ingredients.java": {
      "key": "6cf46c7c30ea5bfb8e6d879d1d9b50617277813197aee3147e6ba59854f05d07",
      "size": 656
    },
    "03-spring-2022/cs501-programming/coursework/Week5/lab/Bodega.java": {
      "key": "19f36de2a6832c5bd5e3f84908db480c0b62f77e0e320bbbd7ff4935984fbf0a",
      "size": 2465
    },
    "03-spring-2022/cs501-programming/coursework/Week5/lab/BodegaTester.java": {
      "key": "4ad1755af39d13051a6fa7b7de811012f5af983457bec9fd9b96f00d437ea214",
      "size": 1764
    },
    "03-spring-2022/cs501-programming/coursework/Week5/lab/Food.java": {
      "key": "eec6471a7dc808bf6b5ce6e7f92d88865bf17fb0cfa92ead0331fd37461d9c61",
      "size": 792
    },
    "03-spring-2022/cs501-programming/coursework/Week5/lab/inventory.java": {
      "key": "0e302f6103fb3f2d1234a673e2f886c38c5a237b56eea673c9180cd426e652bc",
      "size": 101
    },
    "03-spring-2022/cs501-programming/coursework/Week5/meeting/Fuelable.java": {
      "key": "dad5be9a9e33b74204be30693f8df099deb10491ed947f44d8c71f08556d296b",
      "size": 119
    },
    "03-spring-2022/cs501-programming/coursework/Week5/meeting/Pallet.java": {
      "key": "df25fbb74eecd6da15de83afc54bb847dda554260d6805ac491c96bd0a8a7095",
      "size": 1261
    },
    "03-spring-2022/cs501-programming/coursework/Week5/meeting/Truck.java": {
      "key": "7b1dc7297ee0849e9fc358a81f43f35ec8255b9c81092143a7156d26408f0544",
      "size": 1836
    },
    "03-spring-2022/cs501-programming/coursework/Week5/meeting/TruckTester.java": {
      "key": "c40e8591c21f04ecaa0a1465febc882c79bf46dc3d5097e53bb3cde396315f07",
      "size": 1598
    },
    "03-spring-2022/cs501-programming/coursework/Week6/lab/RandomArray.java": {
      "key": "e826b37930478e793223e7d8ff695bf37a1989f3eb7f8aa22dc2bca57ae37ba6",
      "size": 1762
    },
    "03-spring-2022/cs501-programming/coursework/Week6/lab/RandomArrayTester.java": {
      "key": "7eea3def9e12929187664c10ad89ffa7adcf5a88b5910770ff97227c31f2e3b0",
      "size": 298
    },
    "03-spring-2022/cs501-programming/coursework/Week6/meeting/Meeting6.java": {
      "key": "f4ca45c214f01a2b14d769d659aa5668135b19148b7a3d745c2b1c03a748e605",
      "size": 1503
    },
    "03-spring-2022/cs501-programming/coursework/Week7/lab/Currency.java": {
      "key": "692e65746164d0004e69b2791d8883efecb50e3f71d878996a224e353ffdb56f",
      "size": 1902
    },
    "03-spring-2022/cs501-programming/coursework/Week7/lab/MusicalInstruments.java": {
      "key": "6bda7e799a8f433a44c80ef00e5a306b9a4302940db987f397e267692066cdc5",
      "size": 560
    },
    "03-spring-2022/cs501-programming/coursework/Week7/lab/SoundTesting.java": {
      "key": "30486792e4ef34ea403155ff867d0417c4661b995e37d09a87893313babdda68",
      "size": 355
    },
    "03-spring-2022/cs501-programming/coursework/Week7/meeting/Meeting7.java": {
      "key": "21943ea38b67c6d0badb6edd5b53f99ff08281152e13bade0e16fbb18c86edb8",
      "size": 3389
    },
    "03-spring-2022/cs501-programming/coursework/Week8/lab/Temp.java": {
      "key": "dbe4a8922a228eb621c560d79ea6ce4b3173da617cfdced923ac3ca0777fc38c",
      "size": 2155
    },
    "03-spring-2022/cs501-programming/coursework/Week8/meeting/Meeting8.java": {
      "key": "6d6995689d0a4ee22465806b8616975ebd72ba7bfc857927f24a72c6af9e1f45",
      "size": 2463
    },
    "03-spring-2022/cs501-programming/coursework/Week9/lab/CreateDoublyLinkedList.java": {
      "key": "4862be3d70c3f8d8a4997cf407dd4cc22ddf0e7ce0a508c8b0ff61c3aa466055",
      "size": 2210
    },
    "03-spring-2022/cs501-programming/coursework/Week9/meeting/Meeting9.java": {
      "key": "e467019c7446aa4c3af3b6428934111fd1c84bfcfaa3943dc16d1967a2e3d54e",
      "size": 2362
    },
    "03-spring-2022/cs501-programming/coursework/check_archived_powers.py": {
      "key": "2a562fa106a317ae5fc07e4c8fedc8ce5edb942eb1f4ea7c0c64f686848842d4",
      "size": 1581
    },
    "03-spring-2022/cs501-programming/coursework/final/Contact.java": {
      "key": "15fd5f2296f35f58fbd9e4ea1c56825c530b5b65ec5381d6a5204d943ee4d422",
      "size": 1336
    },
    "03-spring-2022/cs501-programming/coursework/final/Digital.java": {
      "key": "65cb416d22f6e77edf988103c539c7ae2d70495c09160143a0fed179ea5db8dc",
      "size": 315
    },
    "03-spring-2022/cs501-programming/coursework/final/Physical.java": {
      "key": "3364b31831adaf9527243bf69ab5e832bf756ff337411f86f18bb552d460b479",
      "size": 1455
    },
    "03-spring-2022/cs501-programming/coursework/midterm/Driver.java": {
      "key": "d188535bc36d77eaccd289fb28dc4949c78a5aad6e6e42de7b33bff9b536d7a5",
      "size": 1442
    },
    "03-spring-2022/cs501-programming/coursework/midterm/Game.java": {
      "key": "c158b07621870d358650157cae5e30eba8efeb84677ac580b561a8d0c3457739",
      "size": 976
    },
    "03-spring-2022/cs501-programming/coursework/practice/LabPractice.java": {
      "key": "4926070fdef7b2f57e4f7db2030d84bbefc98b2127d7e661b28eef75ff9ef21a",
      "size": 7875
    },
    "03-spring-2022/cs501-programming/coursework/project1/ExponentResults.txt": {
      "key": "09143d8a90420a58fc89744e3d6064ae2c259e4a772468731b7939c62903432b",
      "size": 1162
    },
    "03-spring-2022/cs501-programming/coursework/project1/ExponentTimings.java": {
      "key": "e2a8c660962609a8e3926e4c60249edf67ea3f80e12af69d4c2eb66ab9313922",
      "size": 6790
    },
    "03-spring-2022/cs501-programming/coursework/project1/early/exponentTimings.java": {
      "key": "2a61862268e622fa61a7100f8074a2e7a00ab8233caec0d52fb13bf97a1364d5",
      "size": 1480
    },
    "03-spring-2022/cs501-programming/coursework/project2/AdvancedHotelSimulation.java": {
      "key": "e0a6be6ad20671e3592d642915c3624d6c43072c9db82018dc81a25fbe3e75e0",
      "size": 1168
    },
    "03-spring-2022/cs501-programming/coursework/project2/advancedhotelsimulation/carwash/Main.java": {
      "key": "5c984309ea11a4cca9b89ef479babf4f5682c9a075e2f3c372ef79ed83eb447d",
      "size": 1269
    },
    "03-spring-2022/cs501-programming/coursework/project2/advancedhotelsimulation/hotel/HotelTester.java": {
      "key": "9dfcbd346c4d60f5b44f56541a5dfd94dcf744d98b7a309ae3a06099ca8bde67",
      "size": 1286
    },
    "03-spring-2022/cs501-programming/coursework/verify.py": {
      "key": "d682f960ca01ef7f181d954a7d122ebad5332a86e698eb81fd8841419c834158",
      "size": 8638
    },
    "03-spring-2022/cs501-programming/weeks/week-00.md": {
      "key": "eee8a3c801be78bcad8bbcd13be60999aa570d7d5e86815a198f1bc175b903c2",
      "size": 531
    },
    "03-spring-2022/cs501-programming/weeks/week-01.md": {
      "key": "5efeaff2541d0d93b3f8eef1dace3a1ef7c3df319b60ad7896c73b5db56fdaff",
      "size": 625
    },
    "03-spring-2022/cs501-programming/weeks/week-02.md": {
      "key": "c8489c1118d9150e7de937ccd713a7cc4279751a07995a15db22daa1298a4405",
      "size": 561
    },
    "03-spring-2022/cs501-programming/weeks/week-03.md": {
      "key": "d9fa7a55f5c76bf5d08b4905cd9d2d0707d9f082221088cadc5ce5d4803b1f18",
      "size": 615
    },
    "03-spring-2022/cs501-programming/weeks/week-04.md": {
      "key": "efb7a1c7a4c8b99cb0df958452f7baff48fe9d2e45255d21d5832e3d9b92196d",
      "size": 609
    },
    "03-spring-2022/cs501-programming/weeks/week-05.md": {
      "key": "d5d13b9e742bdc4ce17eb831156d3a662a36daa3d390d751d3fbc1fb10bf9aa9",
      "size": 640
    },
    "03-spring-2022/cs501-programming/weeks/week-06.md": {
      "key": "0d3595dbc22a6ddc0e230d83455376ac322033a7c61a0d04eb7174bb0ca4416f",
      "size": 581
    },
    "03-spring-2022/cs501-programming/weeks/week-07.md": {
      "key": "90f430f4ce3675dd3b36fe045a652b3939406ffe653ccee8aedf3262cb6b6d83",
      "size": 612
    },
    "03-spring-2022/cs501-programming/weeks/week-08.md": {
      "key": "04626c65fd938149218ebb767972279b86b2c7a7b619d7adc8d80dc164644f97",
      "size": 558
    },
    "03-spring-2022/cs501-programming/weeks/week-09.md": {
      "key": "153de8fb7ae6eb75360a31b8cfb37842082717c98a522d5ec0d45b7ce393ba6b",
      "size": 591
    },
    "03-spring-2022/cs501-programming/weeks/week-10.md": {
      "key": "07804548bc858a30a7d24d9c77e0b04d52203dbc0c66422fbfc52721ab68e246",
      "size": 620
    },
    "03-spring-2022/cs503-systems-basics/FILES.md": {
      "key": "dda8c551fc1c5912aff34a1926435c33b6ee5c539d541f2373a1184287a54523",
      "size": 1453
    },
    "03-spring-2022/cs503-systems-basics/README.md": {
      "key": "c3b0c5c0221c86ac37e70a02af72e2d2411479e925dd51ee777242d53e699bcb",
      "size": 3261
    },
    "03-spring-2022/cs503-systems-basics/Threads.c": {
      "key": "5d0fd74819f0b62e7d2b6f54e8f22795bb65e1098dd025e040c457d7870463cd",
      "size": 1211
    },
    "03-spring-2022/cs503-systems-basics/coursework/Final/signal_review.c": {
      "key": "90816373e7226a1858535da5e329ead34660fac628be4380c4cda9aebacc0b2d",
      "size": 1412
    },
    "03-spring-2022/cs503-systems-basics/coursework/Final/thread0.c": {
      "key": "f01024fb38f08f4c957678a5c714d2975730efd8f1dc7357210e4dcee875e37e",
      "size": 1244
    },
    "03-spring-2022/cs503-systems-basics/coursework/README.md": {
      "key": "1acec3ceb8c91f8a2832d10435478f96d82005626381df48390090c762f6bea7",
      "size": 3079
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week2/a.asm": {
      "key": "5bcc82e705ad0d192b74e5c49feda9ab7293b0fd9ce0166942ecb0edfd81e933",
      "size": 227
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week3/hw3.c": {
      "key": "1b02ca2277392eb124732351a04caf3669a2ceab8cbb6d30137db202aa1407cb",
      "size": 347
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week4/etox.c": {
      "key": "32f0a36da5e2db7199e6b9c5d349fde30eb647a63ca608a648beba69a413e073",
      "size": 633
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week5/file.c": {
      "key": "006ab1867c460e32b01932270548931323c25a5f5d4239659e1f2460a78f1349",
      "size": 1791
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week6/chat.c": {
      "key": "97e0ee4e16208f9006955688e19c2cb29261fd99974a14396d2c9e3d999d6d6e",
      "size": 2044
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week7/shell_args.h": {
      "key": "3fe058513cc306f5f55369712d5c1f9c912255e5c7ac1dff97bbab6a230d8ec2",
      "size": 1325
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week8/collect.c": {
      "key": "1b5436ac6dbda9e279dddf8829e96cf049ccb6b2752906820cf1a4f8dd8eb995",
      "size": 1663
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week9/Threads.c": {
      "key": "5d0fd74819f0b62e7d2b6f54e8f22795bb65e1098dd025e040c457d7870463cd",
      "size": 1211
    },
    "03-spring-2022/cs503-systems-basics/coursework/Week9/project9.c": {
      "key": "296aad72b156cfa9a6c09aeed813693add3533226124106ac0760f249a876ba7",
      "size": 2098
    },
    "03-spring-2022/cs503-systems-basics/coursework/practice/early.c": {
      "key": "758e7428a9ed38a9cb2c663aba15edca448d959bf7d848f7586316eff0666a66",
      "size": 336
    },
    "03-spring-2022/cs503-systems-basics/coursework/practice/midterm.py": {
      "key": "9175d78aedbdef93fc2e0a0e5a3049d548c59200a12655ad15c579e0b1f682b5",
      "size": 1223
    },
    "03-spring-2022/cs503-systems-basics/coursework/verify.py": {
      "key": "bd92960efcbdd1a8869407ef0815c5d43d0da2b694717035aa4fb6fbf76c1f49",
      "size": 5444
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-00.md": {
      "key": "2adca86ba693df6a7b37c61891ce3a44603bf4c9a706e1591e76c7f74f926b59",
      "size": 605
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-01.md": {
      "key": "99a757a52f003dee691e329d15353c77b910fdefbed52bf7acc067d2674be328",
      "size": 604
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-02.md": {
      "key": "015c603d345243970d31018db5c56341474661bdac20927909134f69b35d1213",
      "size": 615
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-03.md": {
      "key": "3e1c1a4b1c8bfb81cde39ecf42bbacfda3c98e891202fc55c52a23752ec6fbbb",
      "size": 585
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-04.md": {
      "key": "cfb2ab278cf9dc7980d69132a2502f613dfe29502cb49240f0d994e66c43eac2",
      "size": 576
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-05.md": {
      "key": "955e93b3a0511ec6054e84884e444d1e3930f8e7b0207fbfc3da1cacf6a454bf",
      "size": 600
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-06.md": {
      "key": "234379d702f549a11db37a7d1e6773af992c3101445788fde0da8abddc55f895",
      "size": 598
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-07.md": {
      "key": "3ba3c3da6189fd42dfa96dba6ccd6659c11fa4c41eda84f73de499b0f0e17877",
      "size": 595
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-08.md": {
      "key": "1f3170bc76d6abf6f7a96754835d937c1269617ff4e363d02bda6ea396eac66e",
      "size": 613
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-09.md": {
      "key": "bb09b9a0fb460091a72a893ef497fbaeced292cdd89a5fb9bc3be93738173c75",
      "size": 582
    },
    "03-spring-2022/cs503-systems-basics/weeks/week-10.md": {
      "key": "f7035b2d70b6241b45b5bdd506eaf20b69659a66224a6ca7cc47dac4bb14056c",
      "size": 595
    },
    "03-spring-2022/info648-healthcare-informatics/FILES.md": {
      "key": "01c449faaf0a1b6712e35cb303d2d2563c87549c4bd64240afc05edca6c64187",
      "size": 1330
    },
    "03-spring-2022/info648-healthcare-informatics/README.md": {
      "key": "f45fb05799b52078566ee833642ea5838528c2f442ae86837b11718b7e6e12d8",
      "size": 3506
    },
    "03-spring-2022/info648-healthcare-informatics/allocations.py": {
      "key": "d9a933117780b1196ead7aa548fe00ba1369a08ca83e0f87ea271e90cc80ed9d",
      "size": 1542
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/ALLOCATIONS.md": {
      "key": "674dce6ee3ab9325d843bcaa2bd7a0ed65f5a6a52f7bc9f9edb50438f54d8761",
      "size": 1902
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/DATASET-REVIEW.html": {
      "key": "58e133d768435155331c0bc670e83b3376566054c94a963b5ed8a8b1e4183684",
      "size": 3285
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/DISCUSSION-PRACTICE.md": {
      "key": "5d5fc6daaa9d068c994546c49147698cf4b181edc024d9059e970075fca2bd06",
      "size": 4279
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/README.md": {
      "key": "b17f5a39216bcf9f25ff1c7c28e6f3be1da6444e2ab87af0c27a2e396adff116",
      "size": 2845
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/WRITING-SUPPLEMENT.html": {
      "key": "aa7d2512ae2b5a721edaaf7a55d562b7cf51999dce4cbdbfb45d8815a0ed2d95",
      "size": 6374
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/allocations.csv": {
      "key": "20104646fe183441fe45c0ff574131147e1b57f60889229b18c85277c929d795",
      "size": 94695
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/bibliography.md": {
      "key": "6453ae1862e5a751a975f5f44646cec4d616596446e78e422857a0fdb795716d",
      "size": 1177
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/check_allocations.py": {
      "key": "77eedbee59ffb97b99f3cb3b1a2a92351c466786235d30dbf7ee494489f3f93e",
      "size": 2297
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/discussions.md": {
      "key": "de2a91c29b232b90a3bcb60574ae0a3ba5649c667769719e32aa21821c0432fe",
      "size": 2502
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/project.md": {
      "key": "33ce038b603e87ee20548dff68a1ace50f12c88668b0803e56c1f9184af6c964",
      "size": 3364
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/reflection.md": {
      "key": "be37bfb9952bab04b5fd7c677ba1617062144f762d3a6a0cb2bdb559ed622627",
      "size": 1794
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/verify.py": {
      "key": "8986becdb121b236bb16eef9efb98798b4e1cca464c6289cd5cf59742debf6d9",
      "size": 1380
    },
    "03-spring-2022/info648-healthcare-informatics/coursework/weekly.csv": {
      "key": "d636d7de26a212c36dc8cd6d1d5140083fbb90c9cda2752823e792253119ea41",
      "size": 888
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-00.md": {
      "key": "cb6c38d56c4518565a59e7758b42d5d259579ac20f71d7e463cd711013aa4cf0",
      "size": 573
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-01.md": {
      "key": "f39d95b7fec390eb02a493378c4490363c2694cf3e949a87edcdb88d2e5a3501",
      "size": 639
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-02.md": {
      "key": "cc55e05d483e427d4fe9eaa101e15ec8b25ac41e2736ec4ac9e52ac4d599a282",
      "size": 644
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-03.md": {
      "key": "edc48a447171306292d29349193d44004f075bfe8e2044c5cc58de14818035e3",
      "size": 630
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-04.md": {
      "key": "9f15b1597fbf59762d138c388d6ed49202e59c2c809a38e20e17721ed32008d1",
      "size": 619
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-05.md": {
      "key": "9a25bc5ede2c213e70c2dedab910bec4feab75e3f5b3ff988d717309ca4440f9",
      "size": 607
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-06.md": {
      "key": "93753c6d7cc3808ed36cad25e021acb592992be004fcc9c941beabb8aae3dc1a",
      "size": 635
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-07.md": {
      "key": "b950b0719aa904acdbebe18f93fe373ce15973d07cbfa3b5bb004f148808ac7f",
      "size": 605
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-08.md": {
      "key": "99ffe71bd73769431497a7a5e4f93ac62c937ca4e8569e21143c3a4b99faa8f1",
      "size": 614
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-09.md": {
      "key": "3649492ff569d0dfc029745372c29daaa114536dc8abb59b54eb56e0c1c1122d",
      "size": 627
    },
    "03-spring-2022/info648-healthcare-informatics/weeks/week-10.md": {
      "key": "2874d54c5901f7e91f31f573d041667ecc4c139ef15183039397adc237cb4a90",
      "size": 616
    },
    "04-summer-2022/cs521-algorithms/FILES.md": {
      "key": "21f7b536852eb09b439f329f37ffd64165d2a2703c633fc9b30afe3287de535a",
      "size": 854
    },
    "04-summer-2022/cs521-algorithms/HeavyHitters.java": {
      "key": "ea0debb17ab076a366ab472078af27a4bdd32d93e2a9dea2ae4a6c801efc6e41",
      "size": 1013
    },
    "04-summer-2022/cs521-algorithms/README.md": {
      "key": "4c49e6fe0a7dca92231ccca645348093b32e061dffe4dcd51396513c7a4f24af",
      "size": 3396
    },
    "04-summer-2022/cs521-algorithms/coursework/MIDTERM-PRACTICE.md": {
      "key": "32d9f7ef7279198a38e45b444e64b00c2a8d0d4d77c6290fe9869805a8777bc4",
      "size": 3096
    },
    "04-summer-2022/cs521-algorithms/coursework/README.md": {
      "key": "649244b9a17b0461c16a6ac677903084de8eb410768a066752104a8cc17598b1",
      "size": 2764
    },
    "04-summer-2022/cs521-algorithms/coursework/final.md": {
      "key": "e6ab5dec28d8637bdc777e7b7e0d25dd36cab60d915f24bbcccefac3b4d359f8",
      "size": 4388
    },
    "04-summer-2022/cs521-algorithms/coursework/hw3.md": {
      "key": "68c890771962c28a9b66f52894a5f1fe4d97c5348d68bfa8d7d529bbc576c1d2",
      "size": 3514
    },
    "04-summer-2022/cs521-algorithms/coursework/hw4.md": {
      "key": "b6da0fd0a84e1841c9a9c927671914d1d44b0c79c1448bdb7f188a43de9562ff",
      "size": 3378
    },
    "04-summer-2022/cs521-algorithms/coursework/review.md": {
      "key": "c902880fa9e712884eaeb651c7606afcd45d66f0208503f71168e8bee31aa8a2",
      "size": 20071
    },
    "04-summer-2022/cs521-algorithms/coursework/verify.py": {
      "key": "fc9fa2ee1be0955907584ae3f7834e7f008d0f5a5aaec0de1e293174ab3e9bc5",
      "size": 6505
    },
    "04-summer-2022/cs521-algorithms/practice.py": {
      "key": "b52ab56e683878601fb20b7b90f79017c9ccead8f59851a4016acc3f5c4ef47c",
      "size": 7830
    },
    "04-summer-2022/cs521-algorithms/weeks/week-00.md": {
      "key": "810302fe8b9e13e9b9c446d1546ed7cafc70033584e5e3dc10dda574b44edadd",
      "size": 500
    },
    "04-summer-2022/cs521-algorithms/weeks/week-01.md": {
      "key": "e7cbb3976256f1f12dbb79f98fa726803e6b213a9a43054d9b64d6336a2432e0",
      "size": 562
    },
    "04-summer-2022/cs521-algorithms/weeks/week-02.md": {
      "key": "ed988d71252c41645d3e40862c349b7889ff61dad9f477aa182accd47e410ac8",
      "size": 560
    },
    "04-summer-2022/cs521-algorithms/weeks/week-03.md": {
      "key": "261317c306591c69de68aa2282f8e5f7a94e7793db807f5caa9089c95a157ed7",
      "size": 549
    },
    "04-summer-2022/cs521-algorithms/weeks/week-04.md": {
      "key": "a58ccc3ad58edc43c22ffa1c3c42ae1fd485952afa92130e69b1608a2e47dbb8",
      "size": 546
    },
    "04-summer-2022/cs521-algorithms/weeks/week-05.md": {
      "key": "78709a980e31acea5aabe5bc474a6a879866cb912342a0be8da6db3ad4a0fb6e",
      "size": 588
    },
    "04-summer-2022/cs521-algorithms/weeks/week-06.md": {
      "key": "fbd8149c2d6120893ebbe2cc9453456bd968ca43030369161ee39f8b63ce054f",
      "size": 575
    },
    "04-summer-2022/cs521-algorithms/weeks/week-07.md": {
      "key": "0795cf5ce8ff3b36334dab987b80cf8754fe97c12656af2d77c27633adca51ce",
      "size": 559
    },
    "04-summer-2022/cs521-algorithms/weeks/week-08.md": {
      "key": "401ad437953966f2c2faea7a23852637ee7b319cba7da70e6acc7239c4a7529f",
      "size": 513
    },
    "04-summer-2022/cs521-algorithms/weeks/week-09.md": {
      "key": "1657353358461acbdd15a0de965feaf2adb98fb98158088803766160dccefd8c",
      "size": 545
    },
    "04-summer-2022/cs521-algorithms/weeks/week-10.md": {
      "key": "c0bf3899e5251115afdfacf8e951d4c1f3868d754bf913deb2d39b4f911fdde8",
      "size": 579
    },
    "04-summer-2022/dsci521-data-analysis/FILES.md": {
      "key": "6d02a60ce28887f855fc1c1be71630c2cb2c7bdd727ffdd2da99188d3ec84faf",
      "size": 1889
    },
    "04-summer-2022/dsci521-data-analysis/README.md": {
      "key": "d3892dfad9b8842413245c19770d9a9cdd2f41a4c4cece0939277fc2f2e7b915",
      "size": 3468
    },
    "04-summer-2022/dsci521-data-analysis/coursework/Assignment1.ipynb": {
      "key": "edb996fe92cc5b8f327b8f9146c968ef5b49be1373b7e7ae204de7092f16579e",
      "size": 3105
    },
    "04-summer-2022/dsci521-data-analysis/coursework/Assignment2.ipynb": {
      "key": "f3716079375617ae9aa9f4659713c74226c4ed51638a8a803ab1e612f720c0fa",
      "size": 3945
    },
    "04-summer-2022/dsci521-data-analysis/coursework/Assignment3.ipynb": {
      "key": "907d4b15035c7e6735603dcc715319dc1d146cc1646d3c07b3f2d93fc79bae68",
      "size": 2529
    },
    "04-summer-2022/dsci521-data-analysis/coursework/Assignment4.ipynb": {
      "key": "75d9e474a0e28ffd4803ac0df3f60d403bf5b5deb110b7b09acdc184a9af8714",
      "size": 2823
    },
    "04-summer-2022/dsci521-data-analysis/coursework/README.md": {
      "key": "c38d6df39281206a9ddcd1c9f54a0175bf82326ee4f8c14c351968c8813c8b95",
      "size": 7369
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a1a_locations.py": {
      "key": "9eb9ee6a11c5ac2c95d6616b4c5ca369687bac76d32fdb0fe3f22671375a47cc",
      "size": 1034
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a1b_context.py": {
      "key": "aaab44ae54cfda030234b46498fd5d7218817df7fdf5a67c39e3f1e66c4d7ee9",
      "size": 791
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a1c_similarity.py": {
      "key": "8b698b57790c9645b64ffa2a157e2bd36987b6af692dff7c6b2242b216e0a911",
      "size": 644
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a2a_series.py": {
      "key": "a53e2ccf87eecee5358e237a0393a6b697bb1efcf2ea052c02600d449b8ddbde",
      "size": 562
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a2b_pay.py": {
      "key": "90027fb407a1a46f4087cbd6e23db40d0ee440b996a21772e305ce40668549ca",
      "size": 445
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a2c_graph.py": {
      "key": "e08cdb95ddf0d99a8ec87837c8923f777426fdad6f39fba6e0f39d1c84db9657",
      "size": 809
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a2d_baskets.py": {
      "key": "36ac27d91f7468b036aca9eb05a7c5b939eb1eb8f2ed6269bb8e624b3bab5046",
      "size": 1805
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a3a_separator.py": {
      "key": "b1ec947b823881a0fb21078ff82d032a5e8e9214a3ee2f6e956a40fb01afc7d3",
      "size": 1003
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a3b_probability.py": {
      "key": "ce9bc24c6c3f91d5a8b6a4c512323a44719d20d38447b8db189f308af14a36ce",
      "size": 1094
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a4a_projection.py": {
      "key": "8de2c8175074d76b6ed9ef5bcc3d2ce6a0466e44eacc82270b198868ef2f750f",
      "size": 881
    },
    "04-summer-2022/dsci521-data-analysis/coursework/a4b_sentiment.py": {
      "key": "d78f9361ebeeac16e7ec48266503a5d7f707b1b6d586a9f1d8add6a17b20addc",
      "size": 830
    },
    "04-summer-2022/dsci521-data-analysis/coursework/degrees.png": {
      "key": "b1ad99b4a487c3eb9a97d50691dacfce1fb558e48ad749fb0d766734eff1ebdf",
      "size": 21330
    },
    "04-summer-2022/dsci521-data-analysis/coursework/emotion.py": {
      "key": "e0e4e3763f9d584737a11f28f3666f93c779e39bddaa1478f961257ab464edd9",
      "size": 751
    },
    "04-summer-2022/dsci521-data-analysis/coursework/practice.py": {
      "key": "cf1bd4c9c309de472daf9e9e0209b41369f6965f332d255697f86bc03c1706b7",
      "size": 1909
    },
    "04-summer-2022/dsci521-data-analysis/coursework/requirements.txt": {
      "key": "b867953c416c36739872b38459099164f6f78dd0674715f24ed76ff961c3ed23",
      "size": 35
    },
    "04-summer-2022/dsci521-data-analysis/coursework/valence.png": {
      "key": "9cb90ed72798b1f1adb3342f293e2ea1186219833f0e6c5a65585331e2d47f8e",
      "size": 14611
    },
    "04-summer-2022/dsci521-data-analysis/coursework/verify.py": {
      "key": "475f27241e977356e9f03b333070cec62f11ee285120185162cb90594993ee38",
      "size": 4004
    },
    "04-summer-2022/dsci521-data-analysis/overlap.py": {
      "key": "d6e8d7fee5bf6cf760bcfcd4c1aa34f99bef0231b3091aa71f6f1a2227c114f2",
      "size": 1034
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-00.md": {
      "key": "2b08575b92f4791f3c58e79ebd526d34f1da0f4fd3202984fecc11bfb6380604",
      "size": 551
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-01.md": {
      "key": "7aa2b4c0ecffbeb8ee0ee4a9bef501fd79b4788695faa076ece28e848ef25139",
      "size": 586
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-02.md": {
      "key": "0b93bc71ad063a172e3051aadabb03c5045d23fc77ec75e9153e6781f181664e",
      "size": 611
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-03.md": {
      "key": "06bef6a007d55ea75d6bbcdf9af6fc9c927dbc7495ddb7c026676c8d4b9cd99a",
      "size": 611
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-04.md": {
      "key": "0ba9b1bcff22eb4d59ac8159b93fec564873968b30afaa6ccb2a2f4c6f0da463",
      "size": 595
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-05.md": {
      "key": "0a58f8f8b0a7c4d957284f1708e393aa70ad9ba001105677d81ff7e4cc89b985",
      "size": 612
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-06.md": {
      "key": "1bb27fd50d20e3eeb8ce62e0369fa6759ba91091eb2a8473d638484a16e4a2a2",
      "size": 624
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-07.md": {
      "key": "ca84b1ad9ed042e73a7d7ab42821029c9fe75edae80c2711e2d1ca743ba5481a",
      "size": 639
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-08.md": {
      "key": "efa4b757ff34863e850bbe03af99f284ff55aba4422fdc846bd7932875db5216",
      "size": 632
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-09.md": {
      "key": "130a85f65b73da0b8baec81bc753e87276196dd8384b0f9e57cecc3eff44f930",
      "size": 595
    },
    "04-summer-2022/dsci521-data-analysis/weeks/week-10.md": {
      "key": "e52e9689ae98cbec11db19eed28ae03872270a47cb02b3614831288e91994c18",
      "size": 618
    },
    "05-winter-2023/cs500-databases/FILES.md": {
      "key": "d618f96db43362f02fee0759f8ba3d2012469e70309228130eed9ad609b75281",
      "size": 1429
    },
    "05-winter-2023/cs500-databases/README.md": {
      "key": "fe1043454e367d6f071f4301e67a3787397cd3b9d290085704d4b6d8b7c357d9",
      "size": 3260
    },
    "05-winter-2023/cs500-databases/catalog.sql": {
      "key": "847378835fb51806da6e3ec3cc4aae629246f7fe4a0664009d20c5257ba0bcbb",
      "size": 594
    },
    "05-winter-2023/cs500-databases/check.py": {
      "key": "c2109edbe0f7c61d78cbcc70744889d44941b6b48c7aae215bd4fdceb7a23725",
      "size": 748
    },
    "05-winter-2023/cs500-databases/coursework/README.md": {
      "key": "529832c641d0c71502dfbecfa62804b9280788e507cc134ad17f4e3df3eccd8d",
      "size": 2896
    },
    "05-winter-2023/cs500-databases/coursework/a1-review.sql": {
      "key": "056e5961fc606f1deed579816e94eca11c282cfc9c12652eaa2ad9cc8f658e95",
      "size": 1521
    },
    "05-winter-2023/cs500-databases/coursework/a1.sql": {
      "key": "321b135b284b9cad71457a5a30743fae8df6bb6892a3ba6e7e950eb4f8aef3a7",
      "size": 1552
    },
    "05-winter-2023/cs500-databases/coursework/a2-review.sql": {
      "key": "76d9dd38d80af50aca6bc45eb9e32a50387ec1b5633a69951eae25cf85e6f31e",
      "size": 1726
    },
    "05-winter-2023/cs500-databases/coursework/a2.sql": {
      "key": "0b1f04558fd3f3b16c47d3c76bfc144379c311f691a33432fda24510c9ee4796",
      "size": 1653
    },
    "05-winter-2023/cs500-databases/coursework/a3-original.txt": {
      "key": "89b731de5841d0808c5d516928caaf4b91235228faa6dc0bdcf2ff56a7c9dd74",
      "size": 1322
    },
    "05-winter-2023/cs500-databases/coursework/a3.txt": {
      "key": "d1162d05b3b0691aa9446958858d4cc3328115a36ff69150e0809c7233ec9b67",
      "size": 1491
    },
    "05-winter-2023/cs500-databases/coursework/check_schedules.py": {
      "key": "caf577881942dd8907f9c9fc5bddcbf3326adb1cdca84bec49416fc31b41bcb1",
      "size": 1881
    },
    "05-winter-2023/cs500-databases/coursework/check_university.py": {
      "key": "b7d59069da9b46374b719c67d1d81b94cd6e8db6619b365b905baab16cc696a2",
      "size": 3832
    },
    "05-winter-2023/cs500-databases/coursework/model.md": {
      "key": "783924f1840a13d1b4e2824249bd44b3db1e6d6ff0212b2556bad0cabebdfaf8",
      "size": 1596
    },
    "05-winter-2023/cs500-databases/coursework/practice.md": {
      "key": "c12ff23d374c1cda268c304323317dcb62a871afe2b0ddb3d699e3cf8ce75969",
      "size": 2162
    },
    "05-winter-2023/cs500-databases/coursework/shop.sql": {
      "key": "6a0dac1fc7784b37cb6d0438343066c56e4b8945e411902c37d9dce39a668ec5",
      "size": 1402
    },
    "05-winter-2023/cs500-databases/coursework/traces.txt": {
      "key": "38fe3aee0c94924b47341ad354e2743f3f016109205ce55e47c5c3110a7070bf",
      "size": 275
    },
    "05-winter-2023/cs500-databases/coursework/university.sql": {
      "key": "71797de1a58e25fa2cba5cca946c30ea8b05ec096ff729876422b689018c979e",
      "size": 2937
    },
    "05-winter-2023/cs500-databases/coursework/university_example.sql": {
      "key": "f25c11bfdb3aeaa77da2d1da3140a2891a2f6f7c71c9cd3557da4e16761a414c",
      "size": 917
    },
    "05-winter-2023/cs500-databases/coursework/verify.py": {
      "key": "a5b00002eedbaa2358578b655c7b7b109bf8e07eaeddb6520c7188990fbfb8d3",
      "size": 4176
    },
    "05-winter-2023/cs500-databases/weeks/week-00.md": {
      "key": "803c04c74bc48221a30f23284128a673caf06b0e69592678e527675c9621450b",
      "size": 573
    },
    "05-winter-2023/cs500-databases/weeks/week-01.md": {
      "key": "36adaaf3f553c370abdf31c8fa83838275173ba4b6eab30ddf7efa736a27d483",
      "size": 611
    },
    "05-winter-2023/cs500-databases/weeks/week-02.md": {
      "key": "773131ae619a06c8a070b1d29b1235869de8c7be3da03b444817b52eebf8749f",
      "size": 571
    },
    "05-winter-2023/cs500-databases/weeks/week-03.md": {
      "key": "7d74d58538732f286b1003ccd7c6a9731c2b10330190d9da0392d84b057b5493",
      "size": 588
    },
    "05-winter-2023/cs500-databases/weeks/week-04.md": {
      "key": "80a44eeb66cb61e7efa450ded0d6266a3abcb12e5fba62411ce42b8beb4c999f",
      "size": 540
    },
    "05-winter-2023/cs500-databases/weeks/week-05.md": {
      "key": "bc3257d411b13b4e436582567da875888833174a490397130ff4e787dd9cb7cc",
      "size": 602
    },
    "05-winter-2023/cs500-databases/weeks/week-06.md": {
      "key": "1725395060092d3a5ae9f40e45d962e88e3d63cf075e5ce497ef5775ca2a4c62",
      "size": 591
    },
    "05-winter-2023/cs500-databases/weeks/week-07.md": {
      "key": "a7a01147b5856d2916b3bb7c894644a5edf87ae5198250337777e68c54c4473c",
      "size": 583
    },
    "05-winter-2023/cs500-databases/weeks/week-08.md": {
      "key": "33fe302ec3b9a6a7237ab56a2d526c6193ba3bfe417910eb9ee107115b5eb378",
      "size": 574
    },
    "05-winter-2023/cs500-databases/weeks/week-09.md": {
      "key": "9874df40a730b3671c14b8c511f1b4d148649d6d3304d9222836a1468d1292fc",
      "size": 583
    },
    "05-winter-2023/cs500-databases/weeks/week-10.md": {
      "key": "8df8df69a285c49f0cff8a7481982b05e93d1fbee8032124c0441c06f731c45b",
      "size": 615
    },
    "05-winter-2023/cs530-user-interfaces/FILES.md": {
      "key": "08970a2e49d12889bc69d76b57b6b8d6fc861e234df2718fc9c863d0f5125a18",
      "size": 1974
    },
    "05-winter-2023/cs530-user-interfaces/README.md": {
      "key": "2524e33050a33c0f3914315f71e33a916d5f911386c06b1abed6544c639f1d2e",
      "size": 3210
    },
    "05-winter-2023/cs530-user-interfaces/coursework/README.md": {
      "key": "92d49e8f1431202097fb7251c900162c35ecf082b5c9d62a970a6e53d6aab8a0",
      "size": 1910
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a0/run.py": {
      "key": "d66d4c730f3067951d5017daec512f1edd10b5483023bcb9fbcfa7249e499399",
      "size": 229
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a0/templates/base.html": {
      "key": "5bd91951d111a0ebf5fb5214e0beb7541387d8ce65bb2d51cbe909aa14e2475c",
      "size": 204
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a0/templates/home.html": {
      "key": "78f97f017b08a55917f513a72ddbd3de843b09c685a5fac6b88a9502484e52de",
      "size": 238
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a1/run.py": {
      "key": "07744c657f8387226c1f1e3a62c2e000a4c4e820dbbd30e05cfea51e066a2995",
      "size": 2170
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a1/static/css/base.css": {
      "key": "1932e8eb058067ea6daeb00e38f4e70157b6a06116d05228c61788720883a252",
      "size": 1059
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a1/templates/about.html": {
      "key": "210e90ab47277a9e304ddb05442d759b28601e9339d8947b4c124223c89248f7",
      "size": 173
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a1/templates/base.html": {
      "key": "656272427f0ec0cf1c5e65e154e5c29823316f66bf3ad20c975c410179791142",
      "size": 436
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a1/templates/bikes.html": {
      "key": "ea38903de1c8d27c4ada005c67dbad95641a045f5e72ec82b15d1edc28da1a9d",
      "size": 903
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a1/templates/home.html": {
      "key": "50806c9f76103aeda4d3fa745992c7d818a2a3c136eaf27d1c88abedc5588c76",
      "size": 118
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/db.py": {
      "key": "48b8d15e8886bab499e50cf873dab307487d14ecfc1595b09a3fb3da48ce4663",
      "size": 1787
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/run.py": {
      "key": "bb35e666759fa0ba63e25391ad6671fbe2806992d6efb74648f719da56155fa1",
      "size": 2122
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/static/css/base.css": {
      "key": "fbe2514f63bc454774159a6c42da7eb084eb072c2e9293d98ed7955918c07579",
      "size": 1409
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/static/js/rentView.js": {
      "key": "855b9a26e3d738ec23ea55a697b3c4ec13910df093492228979859a1511fbc46",
      "size": 2812
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/templates/about.html": {
      "key": "03727a03f1a816b54c6f4ed377154e00bb8ba8fa44518e79077b031e4ffffcee",
      "size": 202
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/templates/base.html": {
      "key": "48b0ac601e6afde883ff4ffa4f8cc77969d10bf946adbb52dae9f501d7f2b254",
      "size": 437
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/templates/home.html": {
      "key": "8c39ddc1195da445205cd563073a419a06649664808054e5bd43e5bc3e5b7322",
      "size": 119
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/templates/rent.html": {
      "key": "db85ab8328899f46bb371eedbc61fc49c42bb089a13abacf51ab6359a06f43e7",
      "size": 747
    },
    "05-winter-2023/cs530-user-interfaces/coursework/a2/test_rent.py": {
      "key": "490252ce930a058778da46a029264e728ead6c3c04bd56ceaecbc5fb0dc0362e",
      "size": 4471
    },
    "05-winter-2023/cs530-user-interfaces/coursework/evaluation.md": {
      "key": "8f7e38350b791ab052093d24017e69fa332f6c6af63c2dd2b2ed99e185611ca5",
      "size": 2168
    },
    "05-winter-2023/cs530-user-interfaces/coursework/verify.py": {
      "key": "019a805c21f38227f21e98748cc3f67af6bf742f34c6f6971891efef64c0fd5d",
      "size": 1019
    },
    "05-winter-2023/cs530-user-interfaces/index.html": {
      "key": "04150a9bcba69848ce15c69fc377b477d314bd250ef74a1c4220b1fddfefa810",
      "size": 1537
    },
    "05-winter-2023/cs530-user-interfaces/station.js": {
      "key": "300d9f7bfbcf04865b352a6c02defa1c161f1208778e0b3d69d317a978641803",
      "size": 1185
    },
    "05-winter-2023/cs530-user-interfaces/test.js": {
      "key": "b616809f50c6a1637ff2e286c00a0ae329d89a44714387ff02dafd9f49aaf887",
      "size": 359
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-00.md": {
      "key": "c6440c85f58b823c9ba10ce5fd7c05ae14f4927b8d6471bedaba553c2cb04197",
      "size": 573
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-01.md": {
      "key": "75dd16e810fec9225b939236ac294f5d1600b3b990b76493ac848bc305f7b5b8",
      "size": 575
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-02.md": {
      "key": "177c87d78321dec36aab5c43500f6d91f824a3209e3c7ac9e2331fa9b4e54393",
      "size": 593
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-03.md": {
      "key": "fd2358186523bb6beaccc6a00a22996d53005eadcdfe0b269b85d5d3610ab21f",
      "size": 601
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-04.md": {
      "key": "9159cabe6647d8a4203cc928ba4c093090245ea090696addf04223dbc697cabb",
      "size": 581
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-05.md": {
      "key": "dd70d80943c03599b471098b796d04f04f26ca60806ae5f24398dfb94b940253",
      "size": 540
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-06.md": {
      "key": "46f1ec604320ff0a2a4c9a7b92e074e593940e819d463a624c6022ef1585ec69",
      "size": 589
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-07.md": {
      "key": "30cf02ae345d924e861851421610e67599fdad25357aa64915f512150e738576",
      "size": 594
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-08.md": {
      "key": "7d333703cb0849cffd0282022cf73e4869c4b9c317af96ca30137bc5c0742197",
      "size": 615
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-09.md": {
      "key": "0bb69651a21c2b9be769eb7eb46c2e19633edc6cbd07bd29af460c1a10e530d9",
      "size": 618
    },
    "05-winter-2023/cs530-user-interfaces/weeks/week-10.md": {
      "key": "af83a8b0619210c253ecb67d7c15a8e17ef385c7aeae6a621fcb7ece53109dda",
      "size": 625
    },
    "05-winter-2023/cs543-operating-systems/FILES.md": {
      "key": "035df93a0685d420eb8e33ec8ce114b8f69ccefe37675b0c9ffc07a9e9d09203",
      "size": 1725
    },
    "05-winter-2023/cs543-operating-systems/README.md": {
      "key": "f5b3a7d6ae90bf63cd015da8ff407cb18244f80d658e8befc5923cf907657c5c",
      "size": 3258
    },
    "05-winter-2023/cs543-operating-systems/coursework/A1/dis.c.patch": {
      "key": "1051a1886256070c44b94eee7f6db4b4951959b0252b12f1790e0bf912939de7",
      "size": 432
    },
    "05-winter-2023/cs543-operating-systems/coursework/A2/devprog.c.patch": {
      "key": "fec14023bab88dabd9c810b43677630991108844d5a2c406aee0aa82bf6a94a8",
      "size": 544
    },
    "05-winter-2023/cs543-operating-systems/coursework/A2/dis.c.patch": {
      "key": "c19af865e2b1465356b7859da74034fbba9075fb3d92c22fa266654dd8ce6f66",
      "size": 1318
    },
    "05-winter-2023/cs543-operating-systems/coursework/A2/quantum.h": {
      "key": "120fab3aa359ef8065909cec058fcaa05a0d33fd55da688de351b549a88bb239",
      "size": 139
    },
    "05-winter-2023/cs543-operating-systems/coursework/A2/test1.b": {
      "key": "8d0468ea5f22dd8559ee6d89b1af6a00b60d8f2cf37e56908531572b5e8a8cd5",
      "size": 315
    },
    "05-winter-2023/cs543-operating-systems/coursework/A3/alloc.c.patch": {
      "key": "5bb7dec56303bebd4268070639e38569d2408aa0d6b28aef99ae5f389e35afec",
      "size": 1985
    },
    "05-winter-2023/cs543-operating-systems/coursework/A4/kbd.c.patch": {
      "key": "7632b1c4d3343d1e6703dde74fdc90976df382231b2c6a977722ea3ee53f418e",
      "size": 2310
    },
    "05-winter-2023/cs543-operating-systems/coursework/A5/mirror.inc": {
      "key": "a110c7ce0c3672fbb275b82704f65dead2688e4bca3eeb36e444a7a09575efea",
      "size": 3099
    },
    "05-winter-2023/cs543-operating-systems/coursework/README.md": {
      "key": "93e5ae8d4160235f4f6e5cb5ae5fbf29ab90fb87f57250b42fb615afe5731131",
      "size": 6242
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/build.txt": {
      "key": "95e32a8f63f5cd9347b52975db97ee8328ab27701d681801afd38c886716ba99",
      "size": 1780
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/check.b": {
      "key": "798eced78c6b63928e8e728fe8295945cdc51efdb197cb9a59c684ced03f142e",
      "size": 1167
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/extended.txt": {
      "key": "6b074e2b66499e6ae443114084f92c60e236ac3e79c99dd4fadcfff8891b6536",
      "size": 1734
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/host_checks.c": {
      "key": "66e796d39ba8b9c1a332665665365a3640ff74d7681bc3ab6456784674185d58",
      "size": 6802
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/host_checks.py": {
      "key": "6250a2b44d9e0f4db801bbd7eda52edfe6a875a59c521166e4cf18a54cab329a",
      "size": 3140
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/pc.txt": {
      "key": "b2cfa654dd123cd7f0d263c1582a20778cba1f59470ba4e55ec7449cb398ce7e",
      "size": 711
    },
    "05-winter-2023/cs543-operating-systems/coursework/integration/results.sha256": {
      "key": "a06058c7b83eeee3f5be8c6c7c196b41c64a6eb41ebe85b6083616ff0265231b",
      "size": 264
    },
    "05-winter-2023/cs543-operating-systems/coursework/verify.py": {
      "key": "d07fe5d7a88bd2c0744aeeed0d12073ed079115a6f1543bc0ca7fce1868263e1",
      "size": 4228
    },
    "05-winter-2023/cs543-operating-systems/coursework/written.md": {
      "key": "37d8903af9160e0cfffd2c6763c5184e5639202aa8ba03906c7670ac18e4012a",
      "size": 12950
    },
    "05-winter-2023/cs543-operating-systems/exam_controller.c": {
      "key": "41c098d4ddcb1ace28771a37868e72085eb98c3c83697da77840e8b8bb87fbff",
      "size": 4401
    },
    "05-winter-2023/cs543-operating-systems/test_written.py": {
      "key": "2f05b955ceed3419a3af3438bb0e8f41e999549488589e55912dc414dbbc8841",
      "size": 2320
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-00.md": {
      "key": "ecd8a96d4ac4527eda7516a78103aa7f88dc7add5e7ff20ab4d726262bd73ed7",
      "size": 614
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-01.md": {
      "key": "44ba32ba0a8139fea40edae9c7f68bd1c5ecf9c4b4f21a8c6b49cfea29126a6d",
      "size": 599
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-02.md": {
      "key": "5fb2fdefdc2402d47b55e2e4c0524667103864a9f98ca937d090650babbf821b",
      "size": 607
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-03.md": {
      "key": "71b430f40571925899763b2c62171c1423ac8a6624a147e0b4721fd2e844a36a",
      "size": 653
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-04.md": {
      "key": "00824d738f4dd3899ba923b8c9d3b21388e8f36a8765c626b795e0168148ee65",
      "size": 596
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-05.md": {
      "key": "9ca981f3a8820ead8f6f5ef1890b6e8048eb0ab4629992ef4aed09bd84191c9b",
      "size": 597
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-06.md": {
      "key": "0300569edb1034d9eb8865592b0b4bc5a1be3edbee6d37366a1fedb641f1605f",
      "size": 630
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-07.md": {
      "key": "5737ff7c5a475f7f2b869fa6583f20b37574f703bc8bdd2c12b021bdce812231",
      "size": 603
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-08.md": {
      "key": "d3ab39f9612a68df99d5d0a840b84f9616298e460b46d7756ac8ae56cf10398e",
      "size": 608
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-09.md": {
      "key": "84725568de5e033f2f6155ecb63d6a6042a79f415082db20a3b69b504cf326de",
      "size": 662
    },
    "05-winter-2023/cs543-operating-systems/weeks/week-10.md": {
      "key": "99f25bc7228bd1d7cefdecf11da79edd4832e74844552ccb1f9c71c517409f9c",
      "size": 628
    },
    "06-spring-2023/cs583-computer-vision/FILES.md": {
      "key": "7f9274a32267bbc0b2d027f403e1540d0eb1eca0f8c0194f206c3342ca7c6394",
      "size": 2798
    },
    "06-spring-2023/cs583-computer-vision/HW4.m": {
      "key": "0cb6d4cdc2b3ec2f6d0301b5e1167af7a926ab62f1b0547ea1be64a43b56d2a5",
      "size": 792
    },
    "06-spring-2023/cs583-computer-vision/README.md": {
      "key": "bd7e6caacbc5f070afe7bc52df24e65fd49faf90374ce34d8ba72c6f4017bce0",
      "size": 3334
    },
    "06-spring-2023/cs583-computer-vision/computeEnergy.m": {
      "key": "e03df6abc340fc7f8a064859547eed72932d511d2ecb0bd212c216985aac345f",
      "size": 376
    },
    "06-spring-2023/cs583-computer-vision/coursework/Final Project CV583/automatic_borders.py": {
      "key": "4d38a9f0e3cac24c141a2e7bbdc5b989bdeb0b62ddc9c1b7c47e1d17fba6f12a",
      "size": 8037
    },
    "06-spring-2023/cs583-computer-vision/coursework/Final Project CV583/check_geometry.py": {
      "key": "cdbcbaa85a1d021b37e7a7942c845b3991257d1af67d34543e237d90a4ede65b",
      "size": 3311
    },
    "06-spring-2023/cs583-computer-vision/coursework/Final Project CV583/finalprojectimage1.m": {
      "key": "0fa3e0729bae79f99781e39aaee7bc1adca0578c0b778a63eae25b6a6bb2a91a",
      "size": 182
    },
    "06-spring-2023/cs583-computer-vision/coursework/Final Project CV583/finalprojectimage2.m": {
      "key": "0aba4df9c8ad272d713bb7ed1246315fb91233de8b875e14cb5726f03a1037d8",
      "size": 185
    },
    "06-spring-2023/cs583-computer-vision/coursework/Final Project CV583/rectifyPage.m": {
      "key": "97de4f5f3b6f223ba0a5cc468e3c5b3df3c94f1e25769a41d0ff947a3657520e",
      "size": 6772
    },
    "06-spring-2023/cs583-computer-vision/coursework/Guides/ASSESSMENTS.md": {
      "key": "9e1a2cf25e7393373a7f7a22fdd5389c06a9135a04e958161073ebc394bcb36b",
      "size": 2476
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW1/hw1.m": {
      "key": "6026384bd58e76f0909004c1766ef6d5c16b5f22903be1ed8ed7b97588d1c17e",
      "size": 5013
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW2/HW2.m": {
      "key": "7c7c2328762504acab663e37e84bf37ae2f539c0188751ebc7adfaba214b45cf",
      "size": 3674
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW3/HW3.m": {
      "key": "69be62bc051110525df4c7fbae969c0004d0cfd2170a916428cbb5bba2e174cd",
      "size": 3877
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW3/check_circles.py": {
      "key": "8542cc3bc586c85114e4bcec0b91c6e0fb7d08c92703db9631847018a8af2a15",
      "size": 3557
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW3/testMajorCircles.m": {
      "key": "7ef110de960a71387e7d97704e68e197309ebf6b5a289d5610ad9f24c0a1eb30",
      "size": 696
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/HW4.m": {
      "key": "e88ac7b47919a06a42f0c78f05fdaa4e9693b11bd4bac073c7afe8181471263c",
      "size": 843
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/check_archive.py": {
      "key": "fec4ad08cb9520813dbf5d71bc46b52a7fd202a3db7c32cd5ba8a78012909519",
      "size": 1129
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/computeEnergy.m": {
      "key": "e03df6abc340fc7f8a064859547eed72932d511d2ecb0bd212c216985aac345f",
      "size": 376
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/optimalSeam.m": {
      "key": "ceecbd300e48e8274d39d6fa8bdaf3d118fb469f33f4fd2cf2193f5553b5118b",
      "size": 552
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/removeSeam.m": {
      "key": "332bf871ff5c05b1dae449e17e8eb960919c977d7d15841ed466e92a39e421c3",
      "size": 559
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/resizeSamples.m": {
      "key": "ad0959a22d740e41afcecc88a7d576fee805daa20d610cd14eaa8e346d327b7d",
      "size": 1015
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/seamCarvingVideo.m": {
      "key": "e6cb788644f9a3f775548d4d11010e96e058f5625f43ee3d33ed74167a56cb56",
      "size": 2385
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW4/testHW4.m": {
      "key": "4b5617f85a5b05a6ab7e6e1f5d81354214a0a78e9231531f3b4024b3a77cde0b",
      "size": 1725
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW5/HW5.m": {
      "key": "c6ff1c734cec583977fa781a4f2ef7e18ca7d9680765ed423bdab1223dd100bb",
      "size": 2616
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW5/check_inputs.py": {
      "key": "c60282b22dcdb7aa2d0dd622af3fe63993b023338c24704a04e3596977fdbbef",
      "size": 4717
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW5/evaluate_scenes.py": {
      "key": "3735baaad7fb3522f68db3f865b8d0cafc2a5a8fd4d6a19d1158fece6a1d4b6b",
      "size": 4155
    },
    "06-spring-2023/cs583-computer-vision/coursework/HW5/theory.m": {
      "key": "b34f4346e768cca374a544bfbd9f1d96882fdb0a6492751918f3cd23b1bde4e6",
      "size": 3984
    },
    "06-spring-2023/cs583-computer-vision/coursework/README.md": {
      "key": "f2668bbd41a3d6e6ff65cdeca4f16911d1434e3bca60c3f5b6a695750656f07a",
      "size": 4175
    },
    "06-spring-2023/cs583-computer-vision/coursework/check_practice.py": {
      "key": "f5eb25500610af6f5f6bd91c81aa2ee2caaaf314f74a5097482d8ab401292d28",
      "size": 3219
    },
    "06-spring-2023/cs583-computer-vision/coursework/supplements/testPanels.m": {
      "key": "c7ea1f7d4672cade8f2dd4001f9b463c4d274a8f52307ce9d58f21af20c9f7df",
      "size": 1167
    },
    "06-spring-2023/cs583-computer-vision/coursework/verify.py": {
      "key": "1354276e436e2c9c0d3d15b3eb8780c894ecc4d9a3156a7954c600eb5b7d50bc",
      "size": 4078
    },
    "06-spring-2023/cs583-computer-vision/coursework/verifyCourse.m": {
      "key": "1217b11f22ddf7a7187abfb4fdf03edcab25c47b311000139bfe5210be8ab9fa",
      "size": 5519
    },
    "06-spring-2023/cs583-computer-vision/coursework/verifyNative.m": {
      "key": "41cb5aca32959747594e46c6a8e14b766222a1b93ca992823da6f4bfdb521195",
      "size": 253
    },
    "06-spring-2023/cs583-computer-vision/coursework/verifySynthetic.m": {
      "key": "b33c3056faaa8130896e292f6c84b29b2050f75e3d2257c3cafd51d2688ddb0f",
      "size": 3522
    },
    "06-spring-2023/cs583-computer-vision/optimalSeam.m": {
      "key": "ceecbd300e48e8274d39d6fa8bdaf3d118fb469f33f4fd2cf2193f5553b5118b",
      "size": 552
    },
    "06-spring-2023/cs583-computer-vision/removeSeam.m": {
      "key": "332bf871ff5c05b1dae449e17e8eb960919c977d7d15841ed466e92a39e421c3",
      "size": 559
    },
    "06-spring-2023/cs583-computer-vision/resizeSamples.m": {
      "key": "ad0959a22d740e41afcecc88a7d576fee805daa20d610cd14eaa8e346d327b7d",
      "size": 1015
    },
    "06-spring-2023/cs583-computer-vision/sampleImage.m": {
      "key": "5da634b2cb573140d9eb51fb0febeb142debc67ac5c9bc0770eb370dde2a1a03",
      "size": 204
    },
    "06-spring-2023/cs583-computer-vision/testHW4.m": {
      "key": "02fba137b285b553ab002d3af17b34a872dc75cfcd020eeef80bab87e0342858",
      "size": 1706
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-00.md": {
      "key": "f345037d4259690bc67c467a6e87bcbb99b50e3a4ea687798ca838ab241f5bca",
      "size": 619
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-01.md": {
      "key": "030618ce6ef11a30e24696507843e5c2997eb496a08b121b80a7172cf5b722d2",
      "size": 571
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-02.md": {
      "key": "c89490a82f1f8f220d847e05f114cde38c8ab1d1b8e9f11835dee6df365bfb1f",
      "size": 572
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-03.md": {
      "key": "c54c0c7da1f7c4176463ef4c0356404c4b0e8b82a285fda29527c12987ee2ccb",
      "size": 611
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-04.md": {
      "key": "f6f23ca4d305877762e4690703592421803b5e3472779d9514f705a8491bfdfd",
      "size": 599
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-05.md": {
      "key": "d1840635060ab14f5dbe3367fad4e8940fcd933494f868588250c782b1592ca2",
      "size": 618
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-06.md": {
      "key": "88fa651c79c4ec741e839cb1bc41c39637d9358e0bc1c77d2cfd80e654e88d0b",
      "size": 593
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-07.md": {
      "key": "d4add802cd74628f97396f430e13f4a1ba48e44e27b8dba03f9f4a060f6d3298",
      "size": 616
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-08.md": {
      "key": "dc4d2e7de8295565ef1bca729cf7782f204607c10ce4b8c87faebdae874f1447",
      "size": 626
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-09.md": {
      "key": "ade7f80b9e08b618017f111cc42194c607f6af36f9ccea75d52f21f6bc05271f",
      "size": 590
    },
    "06-spring-2023/cs583-computer-vision/weeks/week-10.md": {
      "key": "af4cacb8b6718b56ff7f8ec314290c705fdcb8eb8a6165c2f9191ddeebc6a693",
      "size": 691
    },
    "archive/COMPARISON.md": {
      "key": "f7b1bd61eedaef458b68550b6aec8ed9fed07e26eb283a47b8e8b0d8622fd24c",
      "size": 2889
    },
    "archive/DOWNLOADS.md": {
      "key": "325211ce6a28a8f9b3f62f6beb233b639a1b0d5536cd0a43ba021d99e8a0b6d7",
      "size": 2944
    },
    "archive/Fall 2021/AI/AI Rubix Cube/Part 1/RubiksCube.py": {
      "key": "d42222aec5c936069ba50e0668007568e7af346e60ffeb2b4a76af4e8e69aa4c",
      "size": 11676
    },
    "archive/Fall 2021/AI/AI Rubix Cube/Part 1/run.sh": {
      "key": "f871ce3cf342e482f2fa0b787064f7178443e29d7b560fc67ee8a077b0230e64",
      "size": 84
    },
    "archive/Fall 2021/AI/AI Rubix Cube/Part 2/Cube.py": {
      "key": "76bf63fc2161941498f796b1b5eb90d8bb5840c82e90ee1b4901dd6330af40e3",
      "size": 9780
    },
    "archive/Fall 2021/AI/AI Rubix Cube/Part 2/RubiksCube.py": {
      "key": "66e000cb90c1a547f15a4d4b77ad77f7030dc4fdbffcb665d38721c7fd3a0926",
      "size": 4033
    },
    "archive/Fall 2021/AI/AI Rubix Cube/Part 2/Solutions.py": {
      "key": "ce2887fcc81768f98ac2292393e4a459118a6955d83ca947599358be910bedad",
      "size": 7994
    },
    "archive/Fall 2021/AI/AI Rubix Cube/Part 2/run.sh": {
      "key": "f871ce3cf342e482f2fa0b787064f7178443e29d7b560fc67ee8a077b0230e64",
      "size": 84
    },
    "archive/Fall 2021/AI/AI Rubix Cube/test_cube.py": {
      "key": "da1954449001baa5d201352728804c6f02ade9e334cffb7116fd9c896d3447f5",
      "size": 5276
    },
    "archive/Fall 2021/AI/ASSESSMENTS.md": {
      "key": "99df74dd20b3a81d016e7075d89fd369adb6042d620e968f4a7aed92482db199",
      "size": 3358
    },
    "archive/Fall 2021/AI/Assignment 1/A1 jerin.jpg": {
      "key": "13b0298c0941eb0330405370493ef7881fb3f5deca570a0e6fc6a62f30b690c8",
      "size": 210440
    },
    "archive/Fall 2021/AI/Assignment 1/A1-review.md": {
      "key": "6b2ba6f32712bca901abef74dbb1e203a5b7fd0d7d927f519c21d3bef51e4327",
      "size": 3355
    },
    "archive/Fall 2021/AI/COURSEWORK.md": {
      "key": "90bbc45e985204f1c83205b9a94127bbea0bdfa3ff22b701802615aa947a08fd",
      "size": 5157
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/agent.py": {
      "key": "bc5dbe183b9a2c12c550b24234c6af30a13878728769eeeff556d7083467e0e1",
      "size": 2495
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/check_tk.py": {
      "key": "32bd25feff35fc0f57e954a0e0be6f3fceadddf1f8d2cf49d2a0bd8e02b360e3",
      "size": 1268
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/game.py": {
      "key": "fb2af583c160c25b6d44a52a902a74985f1b524bec89769f8c3d927328358a1d",
      "size": 960
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/main.py": {
      "key": "9db8f0e357e7eed1f9d36d572a9a4fb430b5176462e8bc6f767f4013e1eb2ca9",
      "size": 942
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/othello.py": {
      "key": "10e3bf393781bacb02ea5adc909271ba8954eca4966fbacd33ec3ee2f6127432",
      "size": 15531
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/rules.py": {
      "key": "ae413ce6a48c1c66589ddf05c5f2b46531fb71dac61cdbd0b197d4a4a87ed0c7",
      "size": 2690
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/run.sh": {
      "key": "0a7e9faf74fcfd8e5077d4885009960ed93c8200a6cc02c1a790a42933652bb1",
      "size": 70
    },
    "archive/Fall 2021/AI/Othello/Othello_Code/test_othello.py": {
      "key": "3eda1abdf3721dba4740d7dd70893ab07c5a1ea4b2945ed9d0d900013cbf7977",
      "size": 3618
    },
    "archive/Fall 2021/AI/README.md": {
      "key": "f7f645d0e4d963598bd14b693fa3cb7e6d9ee90b7535b1131a939f9a85e3b8ef",
      "size": 3686
    },
    "archive/Fall 2021/AI/SentimentAnalysis/bayes_template.py": {
      "key": "6037022124ce458049819a2edca853c525ea202a7c17f93d173aaf7bafcc1020",
      "size": 4485
    },
    "archive/Fall 2021/AI/SentimentAnalysis/best_classifier.py": {
      "key": "fa2987ce810ee5c0ebdb0bbe6aff736a0c0805e0d064febb83cdc5b3f12d18e0",
      "size": 4020
    },
    "archive/Fall 2021/AI/SentimentAnalysis/check_corpus.py": {
      "key": "8d2ca607fc1c125338bafc83b4b0cefe45b4e3d3e1daf3467cf4df0030a2f449",
      "size": 570
    },
    "archive/Fall 2021/AI/SentimentAnalysis/check_holdout.py": {
      "key": "d19b5078d082e9705125a36c1712c9b6018ec55c01e0dc981c134d34f6fc66dc",
      "size": 1670
    },
    "archive/Fall 2021/AI/SentimentAnalysis/evaluate.py": {
      "key": "a00f1734ed73f4f33ffea7991beae683a0b64258780adcda08dcf2514b00928f",
      "size": 766
    },
    "archive/Fall 2021/AI/SentimentAnalysis/negative.p": {
      "key": "26f06a20d07b97b7dd5629867a0788620b0a2a97bfc9dde8fda65883c9aa1333",
      "size": 759852,
      "summary": {
        "title": "Serialized model · instruction counts",
        "text": "PROTO  1\nFRAME  12\nEMPTY_DICT  1\nMEMOIZE  61282\nMARK  62\nSHORT_BINUNICODE  61281\nBININT2  558\nBININT1  60722\nBININT  1\nSETITEMS  62\nSTOP  1"
      }
    },
    "archive/Fall 2021/AI/SentimentAnalysis/negative_best.p": {
      "key": "af1870983684ae482078546d0c62cae32c78643a5e49dce4e7829fb5eb4e9b8d",
      "size": 757310,
      "summary": {
        "title": "Serialized model · instruction counts",
        "text": "PROTO  1\nFRAME  12\nEMPTY_DICT  1\nMEMOIZE  58550\nMARK  59\nSHORT_BINUNICODE  58548\nBININT2  488\nBININT1  58061\nSETITEMS  59\nBINUNICODE  1\nSTOP  1"
      }
    },
    "archive/Fall 2021/AI/SentimentAnalysis/positive.p": {
      "key": "ead91dd8daa57475010be3b28930207256383198971807afabc352f403610679",
      "size": 1232811,
      "summary": {
        "title": "Serialized model · instruction counts",
        "text": "PROTO  1\nFRAME  19\nEMPTY_DICT  1\nMEMOIZE  98972\nMARK  99\nSHORT_BINUNICODE  98970\nBININT1  97859\nBININT2  1107\nBININT  5\nSETITEMS  99\nBINUNICODE  1\nSTOP  1"
      }
    },
    "archive/Fall 2021/AI/SentimentAnalysis/positive_best.p": {
      "key": "bfe0df056eac69f9e879a6eb2f2ca29450f7473c55819b44814990e3f8a6ce8b",
      "size": 1321536,
      "summary": {
        "title": "Serialized model · instruction counts",
        "text": "PROTO  1\nFRAME  21\nEMPTY_DICT  1\nMEMOIZE  100920\nMARK  101\nSHORT_BINUNICODE  100918\nBININT2  1011\nBININT  2\nBININT1  99906\nSETITEMS  101\nBINUNICODE  1\nSTOP  1"
      }
    },
    "archive/Fall 2021/AI/SentimentAnalysis/review_metrics.py": {
      "key": "db9db3016aad072294129510b960064370c21df8dff0397d0f08f0e717d0c7d1",
      "size": 854
    },
    "archive/Fall 2021/AI/SentimentAnalysis/run.sh": {
      "key": "2463ea76dfa322abb8d503d57096fbf839717980db65347cf16d8a933174f287",
      "size": 82
    },
    "archive/Fall 2021/AI/SentimentAnalysis/test_models.py": {
      "key": "0628b64c2e5b659c05ea8f43144aa008467a067b25701d543de802f4bbe42e02",
      "size": 4567
    },
    "archive/Fall 2021/CO-OP/COOP500 syllabus 202115.docx": {
      "key": "bdff4868a173779e9a3d65140670501b60d5789dea99bdb0f5aac395e3e6d8e8",
      "size": 32474,
      "pdf": true
    },
    "archive/Fall 2021/CO-OP/COURSEWORK.md": {
      "key": "9ae349917a2142ae9358dfc40ca7414a66d9e4534ea9a250b60e109a381627e6",
      "size": 7680
    },
    "archive/Fall 2021/CO-OP/Career materials/ASSIGNMENTS.md": {
      "key": "e6aa1478f3298c0d186c832687bd177aeffd09fbfe81fd6a5df0535e7c443312",
      "size": 2868
    },
    "archive/Fall 2021/CO-OP/Career materials/resume.html": {
      "key": "f9b37ec64bbaf44b822c113e889c9520b2f89bed7670ec5ed0d6c640b594acc5",
      "size": 2145
    },
    "archive/Fall 2021/CO-OP/Career materials/resume.pdf": {
      "key": "a4895f93077b82b1cfc1df9512ab0c9795e74076085fb39b77e7fc1c3015eea9",
      "size": 86331
    },
    "archive/Fall 2021/CO-OP/README.md": {
      "key": "dabc1e766698c2b13a75f287bf21a114c9867ccc2613729192bf78596784e522",
      "size": 2458
    },
    "archive/Fall 2021/DS/COURSEWORK.md": {
      "key": "c0f590a2cac0be165ccff7e3f484b2e83020c68f9cc4988ffb4c101c0f771762",
      "size": 4510
    },
    "archive/Fall 2021/DS/Induction and Recurrence Equations(1).pptx": {
      "key": "405f0a90ba5431f2a608c5d526f0ecb0f7083882da306b423bfbc977d89b18f7",
      "size": 923654,
      "pdf": true
    },
    "archive/Fall 2021/DS/Practice/PRACTICE.md": {
      "key": "267490909916e89d96122b8f4340d142e7dcd1e8acef8faa6f61fffb3b062a93",
      "size": 6390
    },
    "archive/Fall 2021/DS/Practice/check_recitation.py": {
      "key": "9de7038376d7641ba89b099a884161a5b1b119cd9bd8510598ed93331a11561e",
      "size": 2397
    },
    "archive/Fall 2021/DS/Practice/practice_project.py": {
      "key": "868406a68fc4757dabf251a0e2cd58cd7fe0737afec87b80ebfdf761b7d50f47",
      "size": 3127
    },
    "archive/Fall 2021/DS/Practice/test_practice.py": {
      "key": "f37eb186c881cf551336ec882023b48198549974a597f9c3f09a20d389311621",
      "size": 3527
    },
    "archive/Fall 2021/DS/README.md": {
      "key": "6d68f4015f77f788c411238985b6a5cc55e87c415b2269ac37e7dcf4417d6209",
      "size": 1158
    },
    "archive/Fall 2021/ORIGINALS.md": {
      "key": "228b469330a8c1cd29d72afcc9ee1763c8f7f5adaa302a7ee4dccfd6b166aa8d",
      "size": 6035
    },
    "archive/Fall 2021/README.md": {
      "key": "f472ca69e284d2629c819d9bf97697bebe77fa65067987650fb901d3e3d883cf",
      "size": 3381
    },
    "archive/Fall 2021/SD/A1-student-mangesh-raut/A1-UML.png": {
      "key": "e71fcbf502797417d553d5c44406d034845deb72a994c3a062edfee9afb75404",
      "size": 96980
    },
    "archive/Fall 2021/SD/A1-student-mangesh-raut/Alphabetizer.java": {
      "key": "ac48348673d291db5874b9b9b605b5c793b9925344e4737526050427bb083fc6",
      "size": 340
    },
    "archive/Fall 2021/SD/A1-student-mangesh-raut/CircularShifter.java": {
      "key": "b2f34a55d563b45efaafdeb52d11007d7317e251762ee9cb9c19c15ee08e9742",
      "size": 789
    },
    "archive/Fall 2021/SD/A1-student-mangesh-raut/Input.java": {
      "key": "4c554a9864385568c17e22a5737d81b204df792d5a3179b0b8c3485dff23c3d0",
      "size": 434
    },
    "archive/Fall 2021/SD/A1-student-mangesh-raut/MasterControl.java": {
      "key": "8f1b7edcf5042609e05768ca40d7b482fc5b56fea9a2c704c7f72b0de7825eb6",
      "size": 628
    },
    "archive/Fall 2021/SD/A1-student-mangesh-raut/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/A2-uml.png": {
      "key": "8ac8c37423dbcbdebd0147bcb8e6caecd1bb4cfe8e1ec149cfd176b0f5ea6c5b",
      "size": 202777
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/Alphabetizer.java": {
      "key": "8149dd41c0c3f97e6484762432651d1a349e12ff7b9eff5010da5f26e1b4ac92",
      "size": 445
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/CircularShifter.java": {
      "key": "b9774f0230d8fc8ac532051356a6d2f3780a2e5289ec281cf9955dfb8f5436c6",
      "size": 617
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/Input.java": {
      "key": "17c73706f06ba782cf1b73247cb7f132f7031b81b9c6958521d568a9c16ed451",
      "size": 340
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/MasterControl.java": {
      "key": "ff41f1e96c03326d183343213ae967780dd3f4379133fc3b2a659cb7dafe079b",
      "size": 560
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/Observer.java": {
      "key": "4178096cea9eb5446282eae63778c87d093bcab715546e675cee35fc71efd699",
      "size": 69
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "archive/Fall 2021/SD/A2-student-mangesh-raut/Subject.java": {
      "key": "656dd09a944121b28ee93fad8eb467a366e80bc6b5be9e0e13ba110e99abb20d",
      "size": 452
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/Alphabetizer.java": {
      "key": "f42c2485b1b85cf6be9eb1e987010d8f38b588233957ddd3f4aecba65429276d",
      "size": 687
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/CircularShifter.java": {
      "key": "b90afa8a0c83b9cb34ce714c0641367a5c537376d4c9630faa98196abd49e682",
      "size": 812
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/Input.java": {
      "key": "0698e0024fb8404ebe38d5b5c15b6a4e597c09206a681ac5edbfdb253ecbeb79",
      "size": 472
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/MasterControl.java": {
      "key": "b4e5473d3ac682de13d7985310baa0f3f995a93023d584b7f549dc40f13e7a65",
      "size": 538
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/Message.java": {
      "key": "04fb73ff50931c6de027cb9f0b213237bf0de990bca7c01799cdb04bda6be6f1",
      "size": 414
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/Observer.java": {
      "key": "6cd4e6b00f861cbccc417e526fb2eb9a3997429702ddbb982b990e1d0a5a5983",
      "size": 71
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/Output.java": {
      "key": "995b0d2c958ee28444d5c488489f9696651547bde1a2cf0daff1003d81a44429",
      "size": 498
    },
    "archive/Fall 2021/SD/A3-student-mangesh-raut/Subject.java": {
      "key": "6c93df4211b840ea35eae9be7683d51f2e657a7a724104507e80b7399b92ab45",
      "size": 455
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/Alphabetizer.java": {
      "key": "a7077cddfe5641a645c9d7b14317e3cd039b62caf266c8d0d7af267aa6ee51c3",
      "size": 429
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/CircularShifter.java": {
      "key": "c7520dc4631587e909b288f1f4b91544a7c426509853d5b4ea532089ee0ffd74",
      "size": 595
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/Colleague.java": {
      "key": "d181acb2cc0e3787d36dfa0b0ca915e838c96e63cae6d8fcf2aef5f5890fcfa7",
      "size": 62
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/Input.java": {
      "key": "4d6bd8539e191f939acb8e406bac0991bdd417cde74b4da393665d9fb7291fd5",
      "size": 601
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/MasterControl.java": {
      "key": "51126679f7c6da8b9d3838a290ddeac798ff1d46a24929a87a907957d386885d",
      "size": 164
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/Mediator.java": {
      "key": "318742a0185dd8b683e429da06781441a8e8a06d805e723142566039c96d59ea",
      "size": 221
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/MediatorMasterControl.java": {
      "key": "5c67fbf9e9f56c566ce7c543d73cba4c34610c28a6be065a02d2bbb3d61edafc",
      "size": 809
    },
    "archive/Fall 2021/SD/A4-student-mangesh-raut/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/Alphabetizer.java": {
      "key": "aa2cc695a54cbc328e9077ec65cc6ac693cf26687bd3327dbd315e2cb050bd93",
      "size": 487
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/CircularShifter.java": {
      "key": "42868092a0ce457abf6ce517053f16dcb239847c4177f3e99ea72118c48d09cb",
      "size": 1171
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/Filter.java": {
      "key": "19c175949df4cda4b9d882ddabe0842a49d5ad7ee2527edf46eb96eac9266ef9",
      "size": 560
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/Input.java": {
      "key": "b3b440932feae5a6090d366737b7430822638ca1b093fd592926ad6193593e8b",
      "size": 523
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/MasterControl.java": {
      "key": "4c957e9efd449bfaaf38c15156684dd2ae67a8556432cd652c749abb6d590147",
      "size": 684
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/Output.java": {
      "key": "17627237d8b65f02abdeb35130040af93ec53acc52b5bee7d62f547eaadc8a4c",
      "size": 500
    },
    "archive/Fall 2021/SD/A5-student-mangesh-raut/Pipe.java": {
      "key": "4c68e5377694036ad8f9e10ce21d8ccbbfb57119e736c67dca0ab748c16863ae",
      "size": 536
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/Alphabetizer.java": {
      "key": "aa2cc695a54cbc328e9077ec65cc6ac693cf26687bd3327dbd315e2cb050bd93",
      "size": 487
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/CircularShifter.java": {
      "key": "6b252a5915b3988b6d025cad842f87348937518d9111b273fb0eeed14cbba7d3",
      "size": 1116
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/Filter.java": {
      "key": "19c175949df4cda4b9d882ddabe0842a49d5ad7ee2527edf46eb96eac9266ef9",
      "size": 560
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/Input.java": {
      "key": "c9c04810daf3e60649a3c97a0ccf7621ef7b1dfc6361e343c3a3f96274b1e5e9",
      "size": 524
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/MasterControl.java": {
      "key": "7c0858450f758d23c903c30780d6f6d21f2c1510061072ed47efe2b76a89df0e",
      "size": 681
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/Output.java": {
      "key": "17627237d8b65f02abdeb35130040af93ec53acc52b5bee7d62f547eaadc8a4c",
      "size": 500
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/Pipe.java": {
      "key": "718e35399349a6a243408dcf26b2d57b5affded8817c818f0929ea2cbb7747b0",
      "size": 234
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/PipeList.java": {
      "key": "188732e471b9efad5384cd365b4de63ea4567b273a933cc9877c53424f858954",
      "size": 556
    },
    "archive/Fall 2021/SD/A6-student-mangesh-raut/PipeQueue.java": {
      "key": "bea57ed05e80662a40b14e1e9d90b28d053f3c14bd64b91934b2e57d62398a1a",
      "size": 531
    },
    "archive/Fall 2021/SD/A7-student-mangesh-raut/Addition.java": {
      "key": "7f21a28c3399bbd8b8e0112fbc4643a5963749d987f63565d4a486d5d2f2e51f",
      "size": 330
    },
    "archive/Fall 2021/SD/A7-student-mangesh-raut/Component.java": {
      "key": "fa714daba871b182fdb0770bca0538d8f65df3870a9a49f165c0772af522025e",
      "size": 73
    },
    "archive/Fall 2021/SD/A7-student-mangesh-raut/Number.java": {
      "key": "abd3b57daaa16aa30998130a52bff8cde3a9499549730ac02ab47cfdbe664ad6",
      "size": 229
    },
    "archive/Fall 2021/SD/A7-student-mangesh-raut/Subtraction.java": {
      "key": "7b079e056daf8e9f502d348240ec2eb55a202cfcaf9f5685d4d46e1081d92ab6",
      "size": 341
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/Addition.java": {
      "key": "b3ec70b16acb15b2e1e9d1e97cc2988dcbe54b592c8649bfa16beb3db10b2d30",
      "size": 227
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/CalculatorVisitor.java": {
      "key": "f26fdc394b512e0e6d9c827541db61d5ebe159685416262a8adb4a4ae1013e70",
      "size": 408
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/Component.java": {
      "key": "90d011ef5aec2157828683cbf37b532c9004b74c0c525c64068e0be115159e21",
      "size": 70
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/Composite.java": {
      "key": "ebc1a42089d44769d3febaef6fcb3ad11e77dba63dad7b6aed708c8c9ed4ea92",
      "size": 261
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/Number.java": {
      "key": "20ba4bf3564823c1e36e00eeffdba6a66d2fa4919572af414a035dfc6a603f56",
      "size": 333
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/Subtraction.java": {
      "key": "e23764f4d8a61b2975fdef3719b25fa46544ebb258924174eaa2d03bfb06a0d9",
      "size": 235
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/Visitor.java": {
      "key": "87c6bea37319e04e468bff30a94338c9c4281838d55f61f30770068b0d35aa8d",
      "size": 150
    },
    "archive/Fall 2021/SD/A8-student-mangesh-raut/a8.png": {
      "key": "a2cb8503a787d6fb11fe049fe82cf88af9e088668e90c6cf9d5aa2c99e144480",
      "size": 782412
    },
    "archive/Fall 2021/SD/COURSEWORK.md": {
      "key": "7c30f23b3337e108e928ec7de737e81859145e594062cca9b8d5fc29774436f0",
      "size": 7120
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/.github/ISSUE_TEMPLATE/bug_report.md": {
      "key": "8d4fca6e0410433f2c11fec13e49dc751a5713c548a69addf91dbafe440cc546",
      "size": 386
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/.github/ISSUE_TEMPLATE/config.yml": {
      "key": "a19915c5aacee9176cda46f8a2c83eef4b6a080d5a334f514e94c88383b5684b",
      "size": 237
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/.github/ISSUE_TEMPLATE/feature_request.md": {
      "key": "01bfd79d083cf83677dae6cdd801cfea035497df9ecc4d58e0a0fce5c4a5ec57",
      "size": 332
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/.github/pull_request_template.md": {
      "key": "eddc9520be885ad2b370a0a28455a9cd49e49c7652982f9ca83a7b86ae29793d",
      "size": 174
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/.github/workflows/java-ci.yml": {
      "key": "8611a1ac08f46a24575aad00464c4e09808988e5ab0cf2d468d86f6c90b116eb",
      "size": 1474
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/.gitignore": {
      "key": "916955d427f3b0b0ca2a362b75b3b8fb86d096700faac8f13a0e06950c1f871f",
      "size": 138
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/CODE_OF_CONDUCT.md": {
      "key": "1f9d32e779d5a854c8efe6c730a24768aa562d890d985bf1b6dbc35691f27524",
      "size": 612
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/CONTRIBUTING.md": {
      "key": "f981f729250466327122830503d657d590e0005088569405708388f707fc281c",
      "size": 786
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.classpath": {
      "key": "ab20337c2796b40088796e64450326cd0e2269f5f3aa3e6a4633b232be2dea29",
      "size": 478
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.project": {
      "key": "f2d564f084c14d873a88d74fe2292ce2d7e41ea9563f71aba3aaecbcc153bf6d",
      "size": 402
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.settings/org.eclipse.jdt.core.prefs": {
      "key": "35f8d4ceeae00fd1c121c01fafaffd4ed93358c4236303da599fcd0e649b9c79",
      "size": 781
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.vscode/launch.json": {
      "key": "5ddd983153992bf10e2a4d5c80c1935b6daf8eef42f0f9bfc2e188ff797a1358",
      "size": 1233
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/about.jpg": {
      "key": "b0a47d813daddbb87119a4fc80a3baed3af8bfad29b4b5b95514e665ff2e8cc9",
      "size": 53018
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/case.png": {
      "key": "3d9de71f823a9faf63ea8fbe98f2f2cb9be6df1fdb83104036787d3ca82eb176",
      "size": 31480
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/contact-us.jpg": {
      "key": "271ef0ab13cf948ce08a5c9944ec19aa20bd33a26795dcb26a3cdb9f784389a1",
      "size": 99404
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/fir.jpg": {
      "key": "5335dc23ed53de67a57e6ca60b65241da4781b30dccbfab434b592a31bc6b916",
      "size": 14969
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/officer-logo.jpg": {
      "key": "ff31e909878b4ac7c92fe222121fea4fd0acd1db8a10712e0e2021001471dadc",
      "size": 9135
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/police.jpg": {
      "key": "490cb6cc4c7d5ffc1c3643be022e51145afc1c0a8ee60f48b54ae86735a8d14d",
      "size": 14043
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/welcome.jpg": {
      "key": "f376049bf77ff2e5afecdfd0436e45c8bc4cb946f2f27ab6ca7e1b3c08bd2ec8",
      "size": 34275
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/CrimeDB_Functions.java": {
      "key": "4fa33d6d0312ccd4fb5095b90ff2fd7ddb0f0119a8bf8f743616bf42031e938e",
      "size": 10181
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/PrinterTask.java": {
      "key": "9fa6ff7c05f6e77825d9fb61cf4234964baac776cdadbbed356a2b8f2c682cc1",
      "size": 3590
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AboutUS.java": {
      "key": "d0ef554cba10524bd145af8872c8ae10fa624d3332bb14a677219aa12a1b1c9a",
      "size": 4633
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AdminContact.java": {
      "key": "f97f16be5616b254d92af101e9d66dfaa88217308567d12ddcfc9551307612d7",
      "size": 6051
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CaseDisplay.java": {
      "key": "38b13b4369fc9ed5239cc24cb869d65a1335c21e1f2990c5963bbf7cc262bc6a",
      "size": 7156
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CriminalDisplay.java": {
      "key": "62f0b71503eb2328a1aeb787371cfca819500bb5e5514fbf65cbe5132a0590e2",
      "size": 9696
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/FIRdisplay.java": {
      "key": "64985c5df0789611e501cfd45605fe586b893e18dd7e571d7b490d33b81ea1fa",
      "size": 8630
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/FormValidator.java": {
      "key": "4bdbd16b16892e4efe869c3b5715674ad5ace011586fa7d4ed5acf99cfb427f7",
      "size": 1807
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Home.java": {
      "key": "4e02c12a199da6cf7b120c34ba7dd45569e3d79443b7634a28b4fcb876ffc7e3",
      "size": 4930
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/NewOfficerRegistration.java": {
      "key": "5cb13cb2b065a3c85cea4a1cdbea85cb1b1588ec63716a1fa0efc4922f382001",
      "size": 10923
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerCriminals.java": {
      "key": "40b34d725962d41992c3cf007f162ceb509d0dd16c1faec3dd4ca832bec36093",
      "size": 16885
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerHome.java": {
      "key": "a219c7e318196dc85fb59bba18b44a835cfeebcab8865f6ded2d72022a103cf4",
      "size": 15696
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officercase.java": {
      "key": "14a6f46319f365c987eb63f0d4b51cdfaf21b644fb3bf111f56442c4e449c7ff",
      "size": 12072
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officerlogin.java": {
      "key": "413b83e0e538f2db7bfbf03b953f3a89cfa2b412abcfaa3580a9d353e7acafc5",
      "size": 7465
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/StationLogin.java": {
      "key": "a25e63bc50ca1906e36e42f8818968f7f1144161557a422dd65feadb471fe317",
      "size": 4642
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/about.jpg": {
      "key": "b0a47d813daddbb87119a4fc80a3baed3af8bfad29b4b5b95514e665ff2e8cc9",
      "size": 53018
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/case.png": {
      "key": "3d9de71f823a9faf63ea8fbe98f2f2cb9be6df1fdb83104036787d3ca82eb176",
      "size": 31480
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/contact-us.jpg": {
      "key": "271ef0ab13cf948ce08a5c9944ec19aa20bd33a26795dcb26a3cdb9f784389a1",
      "size": 99404
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/fir.jpg": {
      "key": "5335dc23ed53de67a57e6ca60b65241da4781b30dccbfab434b592a31bc6b916",
      "size": 14969
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/officer-logo.jpg": {
      "key": "ff31e909878b4ac7c92fe222121fea4fd0acd1db8a10712e0e2021001471dadc",
      "size": 9135
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/police.jpg": {
      "key": "490cb6cc4c7d5ffc1c3643be022e51145afc1c0a8ee60f48b54ae86735a8d14d",
      "size": 14043
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/assets/welcome.jpg": {
      "key": "f376049bf77ff2e5afecdfd0436e45c8bc4cb946f2f27ab6ca7e1b3c08bd2ec8",
      "size": 34275
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/org/eclipse/wb/swing/FocusTraversalOnArray.java": {
      "key": "cf73067d09c85b7f18f9f68ca9c91e2c2374a43d6b1e51416e0eee31e9edbba3",
      "size": 3009
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.rcp.wbp-palette.xml": {
      "key": "ab0878179e6ced0d43fe829d4e05a8b8c592cf0459339f0cecb48daff0befd98",
      "size": 355
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.swing.wbp-palette.xml": {
      "key": "ab0878179e6ced0d43fe829d4e05a8b8c592cf0459339f0cecb48daff0befd98",
      "size": 355
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Database/crimeinvestigations.sql": {
      "key": "902055562f917befc37b932fc59479e09205ab0f403976c97beb8b530b9b5112",
      "size": 6313
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/GITHUB_REPO_SETUP.md": {
      "key": "cb2b4250696ab92ae0415ad79f6ac0d4a5d51ee338573fa73eaaab4f1fede34c",
      "size": 1094
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/Jar File/mysql-connector-java-8.0.11.jar": {
      "key": "0cbe25eb4b4e7a38f52374a46283fc2381c68870581651925db752000c0d053d",
      "size": 2036609,
      "entries": [
        "META-INF/",
        "META-INF/MANIFEST.MF",
        "META-INF/services/",
        "META-INF/services/java.sql.Driver",
        "com/",
        "com/mysql/",
        "com/mysql/cj/",
        "com/mysql/cj/AbstractPreparedQuery.class",
        "com/mysql/cj/AbstractQuery.class",
        "com/mysql/cj/AbstractQueryBindings$1.class",
        "com/mysql/cj/AbstractQueryBindings.class",
        "com/mysql/cj/AppendingBatchVisitor.class",
        "com/mysql/cj/BatchVisitor.class",
        "com/mysql/cj/BindValue.class",
        "com/mysql/cj/CacheAdapter.class",
        "com/mysql/cj/CacheAdapterFactory.class",
        "com/mysql/cj/CancelQueryTask.class",
        "com/mysql/cj/CancelQueryTaskImpl$1$1.class",
        "com/mysql/cj/CancelQueryTaskImpl$1.class",
        "com/mysql/cj/CancelQueryTaskImpl.class",
        "com/mysql/cj/CharsetMapping.class",
        "com/mysql/cj/ClientPreparedQuery.class",
        "com/mysql/cj/ClientPreparedQueryBindValue.class",
        "com/mysql/cj/ClientPreparedQueryBindings.class",
        "com/mysql/cj/Collation.class",
        "com/mysql/cj/Constants.class",
        "com/mysql/cj/CoreSession.class",
        "com/mysql/cj/DataStoreMetadata.class",
        "com/mysql/cj/DataStoreMetadataImpl.class",
        "com/mysql/cj/LicenseConfiguration.class",
        "com/mysql/cj/LocalizedErrorMessages.properties",
        "com/mysql/cj/MessageBuilder.class",
        "com/mysql/cj/Messages.class",
        "com/mysql/cj/MysqlCharset.class",
        "com/mysql/cj/MysqlConnection.class",
        "com/mysql/cj/MysqlType$1.class",
        "com/mysql/cj/MysqlType.class",
        "com/mysql/cj/MysqlxSession.class",
        "com/mysql/cj/NativeSession$1.class",
        "com/mysql/cj/NativeSession.class",
        "com/mysql/cj/NoSubInterceptorWrapper.class",
        "com/mysql/cj/ParseInfo.class",
        "com/mysql/cj/PerConnectionLRUFactory$PerConnectionLRU.class",
        "com/mysql/cj/PerConnectionLRUFactory.class",
        "com/mysql/cj/PingTarget.class",
        "com/mysql/cj/PreparedQuery.class",
        "com/mysql/cj/Query$CancelStatus.class",
        "com/mysql/cj/Query.class",
        "com/mysql/cj/QueryBindings.class",
        "com/mysql/cj/QueryResult.class",
        "com/mysql/cj/ServerPreparedQuery.class",
        "com/mysql/cj/ServerPreparedQueryBindValue.class",
        "com/mysql/cj/ServerPreparedQueryBindings.class",
        "com/mysql/cj/ServerPreparedQueryTestcaseGenerator.class",
        "com/mysql/cj/ServerVersion.class",
        "com/mysql/cj/Session$SessionEventListener.class",
        "com/mysql/cj/Session.class",
        "com/mysql/cj/SimpleQuery.class",
        "com/mysql/cj/TransactionEventHandler.class",
        "com/mysql/cj/WarningListener.class",
        "com/mysql/cj/admin/",
        "com/mysql/cj/admin/ServerController.class",
        "com/mysql/cj/conf/",
        "com/mysql/cj/conf/AbstractPropertyDefinition.class",
        "com/mysql/cj/conf/AbstractReadableProperty.class",
        "com/mysql/cj/conf/AbstractRuntimeProperty.class",
        "com/mysql/cj/conf/BooleanPropertyDefinition$AllowableValues.class",
        "com/mysql/cj/conf/BooleanPropertyDefinition.class",
        "com/mysql/cj/conf/ConnectionPropertiesTransform.class",
        "com/mysql/cj/conf/ConnectionUrl$1.class",
        "com/mysql/cj/conf/ConnectionUrl$2.class",
        "com/mysql/cj/conf/ConnectionUrl$3.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality$1.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality$2.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality$3.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality.class",
        "com/mysql/cj/conf/ConnectionUrl$Type.class",
        "com/mysql/cj/conf/ConnectionUrl.class",
        "com/mysql/cj/conf/ConnectionUrlParser$Pair.class",
        "com/mysql/cj/conf/ConnectionUrlParser.class",
        "com/mysql/cj/conf/DatabaseUrlContainer.class",
        "com/mysql/cj/conf/DefaultPropertySet.class",
        "com/mysql/cj/conf/EnumPropertyDefinition.class",
        "com/mysql/cj/conf/HostInfo.class",
        "com/mysql/cj/conf/IntegerPropertyDefinition.class",
        "com/mysql/cj/conf/LongPropertyDefinition.class",
        "com/mysql/cj/conf/MemorySizePropertyDefinition.class",
        "com/mysql/cj/conf/ModifiableBooleanProperty.class",
        "com/mysql/cj/conf/ModifiableEnumProperty.class",
        "com/mysql/cj/conf/ModifiableIntegerProperty.class",
        "com/mysql/cj/conf/ModifiableLongProperty.class",
        "com/mysql/cj/conf/ModifiableMemorySizeProperty.class",
        "com/mysql/cj/conf/ModifiableProperty.class",
        "com/mysql/cj/conf/ModifiableStringProperty.class",
        "com/mysql/cj/conf/PropertyDefinition.class",
        "com/mysql/cj/conf/PropertyDefinitions$AuthMech.class",
        "com/mysql/cj/conf/PropertyDefinitions$SslMode.class",
        "com/mysql/cj/conf/PropertyDefinitions$XmlMap.class",
        "com/mysql/cj/conf/PropertyDefinitions$ZeroDatetimeBehavior.class",
        "com/mysql/cj/conf/PropertyDefinitions.class",
        "com/mysql/cj/conf/PropertySet.class",
        "com/mysql/cj/conf/ReadableBooleanProperty.class",
        "com/mysql/cj/conf/ReadableEnumProperty.class",
        "com/mysql/cj/conf/ReadableIntegerProperty.class",
        "com/mysql/cj/conf/ReadableLongProperty.class",
        "com/mysql/cj/conf/ReadableMemorySizeProperty.class",
        "com/mysql/cj/conf/ReadableProperty.class",
        "com/mysql/cj/conf/ReadableStringProperty.class",
        "com/mysql/cj/conf/RuntimeProperty$RuntimePropertyListener.class",
        "com/mysql/cj/conf/RuntimeProperty.class",
        "com/mysql/cj/conf/StringPropertyDefinition.class",
        "com/mysql/cj/conf/url/",
        "com/mysql/cj/conf/url/FailoverConnectionUrl.class",
        "com/mysql/cj/conf/url/LoadbalanceConnectionUrl.class",
        "com/mysql/cj/conf/url/ReplicationConnectionUrl.class",
        "com/mysql/cj/conf/url/SingleConnectionUrl.class",
        "com/mysql/cj/conf/url/XDevAPIConnectionUrl.class",
        "com/mysql/cj/configurations/",
        "com/mysql/cj/configurations/3-0-Compat.properties",
        "com/mysql/cj/configurations/5-0-Compat.properties",
        "com/mysql/cj/configurations/clusterBase.properties",
        "com/mysql/cj/configurations/coldFusion.properties",
        "com/mysql/cj/configurations/fullDebug.properties",
        "com/mysql/cj/configurations/maxPerformance-8-0.properties",
        "com/mysql/cj/configurations/maxPerformance.properties",
        "com/mysql/cj/configurations/solarisMaxPerformance.properties",
        "com/mysql/cj/exceptions/",
        "com/mysql/cj/exceptions/AssertionFailedException.class",
        "com/mysql/cj/exceptions/CJCommunicationsException.class",
        "com/mysql/cj/exceptions/CJConnectionFeatureNotAvailableException.class",
        "com/mysql/cj/exceptions/CJException.class",
        "com/mysql/cj/exceptions/CJOperationNotSupportedException.class",
        "com/mysql/cj/exceptions/CJPacketTooBigException.class",
        "com/mysql/cj/exceptions/CJTimeoutException.class",
        "com/mysql/cj/exceptions/ClosedOnExpiredPasswordException.class",
        "com/mysql/cj/exceptions/ConnectionIsClosedException.class",
        "com/mysql/cj/exceptions/DataConversionException.class",
        "com/mysql/cj/exceptions/DataReadException.class",
        "com/mysql/cj/exceptions/DataTruncationException.class",
        "com/mysql/cj/exceptions/DeadlockTimeoutRollbackMarker.class",
        "com/mysql/cj/exceptions/ExceptionFactory.class",
        "com/mysql/cj/exceptions/ExceptionInterceptor.class",
        "com/mysql/cj/exceptions/ExceptionInterceptorChain.class",
        "com/mysql/cj/exceptions/FeatureNotAvailableException.class",
        "com/mysql/cj/exceptions/InvalidConnectionAttributeException.class",
        "com/mysql/cj/exceptions/MysqlErrorNumbers.class",
        "com/mysql/cj/exceptions/NumberOutOfRange.class",
        "com/mysql/cj/exceptions/OperationCancelledException.class",
        "com/mysql/cj/exceptions/PasswordExpiredException.class",
        "com/mysql/cj/exceptions/PropertyNotModifiableException.class",
        "com/mysql/cj/exceptions/RSAException.class",
        "com/mysql/cj/exceptions/SSLParamsException.class",
        "com/mysql/cj/exceptions/StatementIsClosedException.class",
        "com/mysql/cj/exceptions/StreamingNotifiable.class",
        "com/mysql/cj/exceptions/UnableToConnectException.class",
        "com/mysql/cj/exceptions/WrongArgumentException.class",
        "com/mysql/cj/interceptors/",
        "com/mysql/cj/interceptors/QueryInterceptor.class",
        "com/mysql/cj/jdbc/",
        "com/mysql/cj/jdbc/AbandonedConnectionCleanupThread$1.class",
        "com/mysql/cj/jdbc/AbandonedConnectionCleanupThread.class",
        "com/mysql/cj/jdbc/Blob.class",
        "com/mysql/cj/jdbc/BlobFromLocator$LocatorInputStream.class",
        "com/mysql/cj/jdbc/BlobFromLocator.class",
        "com/mysql/cj/jdbc/CallableStatement$1.class",
        "com/mysql/cj/jdbc/CallableStatement$CallableStatementParam.class",
        "com/mysql/cj/jdbc/CallableStatement$CallableStatementParamInfo.class",
        "com/mysql/cj/jdbc/CallableStatement.class",
        "com/mysql/cj/jdbc/CallableStatementWrapper.class",
        "com/mysql/cj/jdbc/ClientInfoProvider.class",
        "com/mysql/cj/jdbc/ClientInfoProviderSP.class",
        "com/mysql/cj/jdbc/ClientPreparedStatement$1.class",
        "com/mysql/cj/jdbc/ClientPreparedStatement$EmulatedPreparedStatementBindings.class",
        "com/mysql/cj/jdbc/ClientPreparedStatement.class",
        "com/mysql/cj/jdbc/Clob.class",
        "com/mysql/cj/jdbc/CommentClientInfoProvider.class",
        "com/mysql/cj/jdbc/ConnectionGroup.class",
        "com/mysql/cj/jdbc/ConnectionGroupManager.class",
        "com/mysql/cj/jdbc/ConnectionImpl$1.class",
        "com/mysql/cj/jdbc/ConnectionImpl$2.class",
        "com/mysql/cj/jdbc/ConnectionImpl$3.class",
        "com/mysql/cj/jdbc/ConnectionImpl$4.class",
        "com/mysql/cj/jdbc/ConnectionImpl$5.class",
        "com/mysql/cj/jdbc/ConnectionImpl$6.class",
        "com/mysql/cj/jdbc/ConnectionImpl$7.class",
        "com/mysql/cj/jdbc/ConnectionImpl$CompoundCacheKey.class",
        "com/mysql/cj/jdbc/ConnectionImpl$NetworkTimeoutSetter.class",
        "com/mysql/cj/jdbc/ConnectionImpl.class",
        "com/mysql/cj/jdbc/ConnectionWrapper.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$1.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$10.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$11.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$2.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$3.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$4.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$5.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$6.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$7.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$8.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$9.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$ComparableWrapper.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$IndexMetaDataKey.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$IteratorWithCleanup.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$LocalAndReferencedColumns.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$ProcedureType.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$ResultSetIterator.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$SingleStringIterator.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$TableMetaDataKey.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$TableType.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$TypeDescriptor.class",
        "com/mysql/cj/jdbc/DatabaseMetaData.class",
        "com/mysql/cj/jdbc/DatabaseMetaDataUsingInfoSchema$1.class",
        "com/mysql/cj/jdbc/DatabaseMetaDataUsingInfoSchema$FunctionConstant.class",
        "com/mysql/cj/jdbc/DatabaseMetaDataUsingInfoSchema.class",
        "com/mysql/cj/jdbc/DocsConnectionPropsHelper.class",
        "com/mysql/cj/jdbc/Driver.class",
        "com/mysql/cj/jdbc/EscapeProcessor.class",
        "com/mysql/cj/jdbc/EscapeProcessorResult.class",
        "com/mysql/cj/jdbc/IterateBlock.class",
        "com/mysql/cj/jdbc/JdbcConnection.class",
        "com/mysql/cj/jdbc/JdbcPreparedStatement.class",
        "com/mysql/cj/jdbc/JdbcPropertySet.class",
        "com/mysql/cj/jdbc/JdbcPropertySetImpl.class",
        "com/mysql/cj/jdbc/JdbcStatement.class",
        "com/mysql/cj/jdbc/MysqlConnectionPoolDataSource.class",
        "com/mysql/cj/jdbc/MysqlDataSource.class",
        "com/mysql/cj/jdbc/MysqlDataSourceFactory.class",
        "com/mysql/cj/jdbc/MysqlParameterMetadata.class",
        "com/mysql/cj/jdbc/MysqlPooledConnection.class",
        "com/mysql/cj/jdbc/MysqlSQLXML$SimpleSaxToReader.class",
        "com/mysql/cj/jdbc/MysqlSQLXML.class",
        "com/mysql/cj/jdbc/MysqlSavepoint.class",
        "com/mysql/cj/jdbc/MysqlXAConnection.class",
        "com/mysql/cj/jdbc/MysqlXADataSource.class",
        "com/mysql/cj/jdbc/MysqlXAException.class",
        "com/mysql/cj/jdbc/MysqlXid.class",
        "com/mysql/cj/jdbc/NClob.class",
        "com/mysql/cj/jdbc/NonRegisteringDriver$1.class",
        "com/mysql/cj/jdbc/NonRegisteringDriver$ConnectionPhantomReference.class",
        "com/mysql/cj/jdbc/NonRegisteringDriver.class",
        "com/mysql/cj/jdbc/ParameterBindings.class",
        "com/mysql/cj/jdbc/PreparedStatementWrapper.class",
        "com/mysql/cj/jdbc/ServerPreparedStatement.class",
        "com/mysql/cj/jdbc/StatementImpl$1.class",
        "com/mysql/cj/jdbc/StatementImpl.class",
        "com/mysql/cj/jdbc/StatementWrapper.class",
        "com/mysql/cj/jdbc/SuspendableXAConnection.class",
        "com/mysql/cj/jdbc/WrapperBase$ConnectionErrorFiringInvocationHandler.class",
        "com/mysql/cj/jdbc/WrapperBase.class",
        "com/mysql/cj/jdbc/admin/",
        "com/mysql/cj/jdbc/admin/MiniAdmin.class",
        "com/mysql/cj/jdbc/admin/TimezoneDump.class",
        "com/mysql/cj/jdbc/exceptions/",
        "com/mysql/cj/jdbc/exceptions/CommunicationsException.class",
        "com/mysql/cj/jdbc/exceptions/ConnectionFeatureNotAvailableException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLQueryInterruptedException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLStatementCancelledException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLTimeoutException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLTransactionRollbackException.class",
        "com/mysql/cj/jdbc/exceptions/MysqlDataTruncation.class",
        "com/mysql/cj/jdbc/exceptions/NotUpdatable.class",
        "com/mysql/cj/jdbc/exceptions/OperationNotSupportedException.class",
        "com/mysql/cj/jdbc/exceptions/PacketTooBigException.class",
        "com/mysql/cj/jdbc/exceptions/SQLError.class",
        "com/mysql/cj/jdbc/exceptions/SQLExceptionsMapping.class",
        "com/mysql/cj/jdbc/ha/",
        "com/mysql/cj/jdbc/ha/BalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/BestResponseTimeBalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/FailoverConnectionProxy$FailoverJdbcInterfaceProxy.class",
        "com/mysql/cj/jdbc/ha/FailoverConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/LoadBalanceExceptionChecker.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedAutoCommitInterceptor.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedConnection.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedConnectionProxy$NullLoadBalancedConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedMySQLConnection.class",
        "com/mysql/cj/jdbc/ha/MultiHostConnectionProxy$JdbcInterfaceProxy.class",
        "com/mysql/cj/jdbc/ha/MultiHostConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/MultiHostMySQLConnection.class",
        "com/mysql/cj/jdbc/ha/NdbLoadBalanceExceptionChecker.class",
        "com/mysql/cj/jdbc/ha/RandomBalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnection.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnectionGroup.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnectionGroupManager.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/ReplicationMySQLConnection.class",
        "com/mysql/cj/jdbc/ha/SequentialBalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/ServerAffinityStrategy.class",
        "com/mysql/cj/jdbc/ha/StandardLoadBalanceExceptionChecker.class",
        "com/mysql/cj/jdbc/integration/",
        "com/mysql/cj/jdbc/integration/c3p0/",
        "com/mysql/cj/jdbc/integration/c3p0/MysqlConnectionTester.class",
        "com/mysql/cj/jdbc/integration/jboss/",
        "com/mysql/cj/jdbc/integration/jboss/ExtendedMysqlExceptionSorter.class",
        "com/mysql/cj/jdbc/integration/jboss/MysqlValidConnectionChecker.class",
        "com/mysql/cj/jdbc/interceptors/",
        "com/mysql/cj/jdbc/interceptors/ConnectionLifecycleInterceptor.class",
        "com/mysql/cj/jdbc/interceptors/ResultSetScannerInterceptor$1.class",
        "com/mysql/cj/jdbc/interceptors/ResultSetScannerInterceptor.class",
        "com/mysql/cj/jdbc/interceptors/ServerStatusDiffInterceptor.class",
        "com/mysql/cj/jdbc/interceptors/SessionAssociationInterceptor.class",
        "com/mysql/cj/jdbc/jmx/",
        "com/mysql/cj/jdbc/jmx/LoadBalanceConnectionGroupManager.class",
        "com/mysql/cj/jdbc/jmx/LoadBalanceConnectionGroupManagerMBean.class",
        "com/mysql/cj/jdbc/jmx/ReplicationGroupManager.class",
        "com/mysql/cj/jdbc/jmx/ReplicationGroupManagerMBean.class",
        "com/mysql/cj/jdbc/result/",
        "com/mysql/cj/jdbc/result/CachedResultSetMetaData.class",
        "com/mysql/cj/jdbc/result/CachedResultSetMetaDataImpl.class",
        "com/mysql/cj/jdbc/result/ResultSetFactory.class",
        "com/mysql/cj/jdbc/result/ResultSetImpl$1.class",
        "com/mysql/cj/jdbc/result/ResultSetImpl.class",
        "com/mysql/cj/jdbc/result/ResultSetInternalMethods.class",
        "com/mysql/cj/jdbc/result/ResultSetMetaData$1.class",
        "com/mysql/cj/jdbc/result/ResultSetMetaData.class",
        "com/mysql/cj/jdbc/result/UpdatableResultSet$1.class",
        "com/mysql/cj/jdbc/result/UpdatableResultSet.class",
        "com/mysql/cj/jdbc/util/",
        "com/mysql/cj/jdbc/util/BaseBugReport.class",
        "com/mysql/cj/jdbc/util/ResultSetUtil.class",
        "com/mysql/cj/log/",
        "com/mysql/cj/log/BaseMetricsHolder.class",
        "com/mysql/cj/log/Jdk14Logger.class",
        "com/mysql/cj/log/Log.class",
        "com/mysql/cj/log/LogFactory.class",
        "com/mysql/cj/log/LoggingProfilerEventHandler.class",
        "com/mysql/cj/log/NullLogger.class",
        "com/mysql/cj/log/ProfilerEvent.class",
        "com/mysql/cj/log/ProfilerEventHandler.class",
        "com/mysql/cj/log/ProfilerEventHandlerFactory.class",
        "com/mysql/cj/log/ProfilerEventImpl.class",
        "com/mysql/cj/log/Slf4JLogger.class",
        "com/mysql/cj/log/StandardLogger.class",
        "com/mysql/cj/protocol/",
        "com/mysql/cj/protocol/AbstractProtocol$1.class",
        "com/mysql/cj/protocol/AbstractProtocol$2.class",
        "com/mysql/cj/protocol/AbstractProtocol.class",
        "com/mysql/cj/protocol/AbstractSocketConnection.class",
        "com/mysql/cj/protocol/AsyncSocketFactory.class",
        "com/mysql/cj/protocol/AuthenticationPlugin.class",
        "com/mysql/cj/protocol/AuthenticationProvider.class",
        "com/mysql/cj/protocol/ColumnDefinition.class",
        "com/mysql/cj/protocol/ExportControlled$1.class",
        "com/mysql/cj/protocol/ExportControlled$2.class",
        "com/mysql/cj/protocol/ExportControlled$X509TrustManagerWrapper.class",
        "com/mysql/cj/protocol/ExportControlled.class",
        "com/mysql/cj/protocol/FullReadInputStream.class",
        "com/mysql/cj/protocol/Message.class",
        "com/mysql/cj/protocol/MessageHeader.class",
        "com/mysql/cj/protocol/MessageListener.class",
        "com/mysql/cj/protocol/MessageReader.class",
        "com/mysql/cj/protocol/MessageSender.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory$NamedPipeSocket.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory$RandomAccessFileInputStream.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory$RandomAccessFileOutputStream.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory.class",
        "com/mysql/cj/protocol/NetworkResources.class",
        "com/mysql/cj/protocol/OutputStreamWatcher.class",
        "com/mysql/cj/protocol/PacketReceivedTimeHolder.class",
        "com/mysql/cj/protocol/PacketSentTimeHolder.class",
        "com/mysql/cj/protocol/Protocol$GetProfilerEventHandlerInstanceFunction.class",
        "com/mysql/cj/protocol/Protocol.class",
        "com/mysql/cj/protocol/ProtocolEntity.class",
        "com/mysql/cj/protocol/ProtocolEntityFactory.class",
        "com/mysql/cj/protocol/ProtocolEntityReader.class",
        "com/mysql/cj/protocol/ReadAheadInputStream.class",
        "com/mysql/cj/protocol/ResultListener.class",
        "com/mysql/cj/protocol/ResultStreamer.class",
        "com/mysql/cj/protocol/Resultset$Concurrency.class",
        "com/mysql/cj/protocol/Resultset$Type.class",
        "com/mysql/cj/protocol/Resultset.class",
        "com/mysql/cj/protocol/ResultsetRow.class",
        "com/mysql/cj/protocol/ResultsetRows.class",
        "com/mysql/cj/protocol/ResultsetRowsOwner.class",
        "com/mysql/cj/protocol/Security.class",
        "com/mysql/cj/protocol/SerializingBufferWriter$ByteBufferWrapper.class",
        "com/mysql/cj/protocol/SerializingBufferWriter.class",
        "com/mysql/cj/protocol/ServerCapabilities.class",
        "com/mysql/cj/protocol/ServerSession.class",
        "com/mysql/cj/protocol/SocketConnection.class",
        "com/mysql/cj/protocol/SocketFactory.class",
        "com/mysql/cj/protocol/SocketMetadata.class",
        "com/mysql/cj/protocol/SocksProxySocketFactory.class",
        "com/mysql/cj/protocol/StandardSocketFactory.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel$1.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel$2.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel$ErrorPropagatingCompletionHandler.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel.class",
        "com/mysql/cj/protocol/ValueDecoder.class",
        "com/mysql/cj/protocol/Warning.class",
        "com/mysql/cj/protocol/WatchableOutputStream.class",
        "com/mysql/cj/protocol/WatchableStream.class",
        "com/mysql/cj/protocol/WatchableWriter.class",
        "com/mysql/cj/protocol/WriterWatcher.class",
        "com/mysql/cj/protocol/a/",
        "com/mysql/cj/protocol/a/AbstractRowFactory.class",
        "com/mysql/cj/protocol/a/BinaryResultsetReader.class",
        "com/mysql/cj/protocol/a/BinaryRowFactory.class",
        "com/mysql/cj/protocol/a/ColumnDefinitionFactory.class",
        "com/mysql/cj/protocol/a/ColumnDefinitionReader.class",
        "com/mysql/cj/protocol/a/CompressedInputStream.class",
        "com/mysql/cj/protocol/a/CompressedPacketSender.class",
        "com/mysql/cj/protocol/a/DebugBufferingPacketReader.class",
        "com/mysql/cj/protocol/a/DebugBufferingPacketSender.class",
        "com/mysql/cj/protocol/a/MergingColumnDefinitionFactory.class",
        "com/mysql/cj/protocol/a/MultiPacketReader.class",
        "com/mysql/cj/protocol/a/MysqlBinaryValueDecoder.class",
        "com/mysql/cj/protocol/a/MysqlTextValueDecoder.class",
        "com/mysql/cj/protocol/a/NativeAuthenticationProvider.class",
        "com/mysql/cj/protocol/a/NativeCapabilities.class",
        "com/mysql/cj/protocol/a/NativeConstants$IntegerDataType.class",
        "com/mysql/cj/protocol/a/NativeConstants$StringLengthDataType.class",
        "com/mysql/cj/protocol/a/NativeConstants$StringSelfDataType.class",
        "com/mysql/cj/protocol/a/NativeConstants.class",
        "com/mysql/cj/protocol/a/NativeMessageBuilder.class",
        "com/mysql/cj/protocol/a/NativePacketHeader.class",
        "com/mysql/cj/protocol/a/NativePacketPayload$1.class",
        "com/mysql/cj/protocol/a/NativePacketPayload.class",
        "com/mysql/cj/protocol/a/NativeProtocol$1.class",
        "com/mysql/cj/protocol/a/NativeProtocol$2.class",
        "com/mysql/cj/protocol/a/NativeProtocol.class",
        "com/mysql/cj/protocol/a/NativeServerSession.class",
        "com/mysql/cj/protocol/a/NativeSocketConnection.class",
        "com/mysql/cj/protocol/a/NativeUtils.class",
        "com/mysql/cj/protocol/a/PacketSplitter.class",
        "com/mysql/cj/protocol/a/ResultsetFactory.class",
        "com/mysql/cj/protocol/a/ResultsetRowReader.class",
        "com/mysql/cj/protocol/a/SimplePacketReader.class",
        "com/mysql/cj/protocol/a/SimplePacketSender.class",
        "com/mysql/cj/protocol/a/TextResultsetReader.class",
        "com/mysql/cj/protocol/a/TextRowFactory.class",
        "com/mysql/cj/protocol/a/TimeTrackingPacketReader.class",
        "com/mysql/cj/protocol/a/TimeTrackingPacketSender.class",
        "com/mysql/cj/protocol/a/TracingPacketReader.class",
        "com/mysql/cj/protocol/a/TracingPacketSender.class",
        "com/mysql/cj/protocol/a/authentication/",
        "com/mysql/cj/protocol/a/authentication/CachingSha2PasswordPlugin$AuthStage.class",
        "com/mysql/cj/protocol/a/authentication/CachingSha2PasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/MysqlClearPasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/MysqlNativePasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/MysqlOldPasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/Sha256PasswordPlugin.class",
        "com/mysql/cj/protocol/a/result/",
        "com/mysql/cj/protocol/a/result/AbstractBufferRow.class",
        "com/mysql/cj/protocol/a/result/AbstractResultsetRows.class",
        "com/mysql/cj/protocol/a/result/BinaryBufferRow.class",
        "com/mysql/cj/protocol/a/result/ByteArrayRow.class",
        "com/mysql/cj/protocol/a/result/NativeResultset.class",
        "com/mysql/cj/protocol/a/result/OkPacket.class",
        "com/mysql/cj/protocol/a/result/ResultsetRowsCursor.class",
        "com/mysql/cj/protocol/a/result/ResultsetRowsStatic.class",
        "com/mysql/cj/protocol/a/result/ResultsetRowsStreaming.class",
        "com/mysql/cj/protocol/a/result/TextBufferRow.class",
        "com/mysql/cj/protocol/result/",
        "com/mysql/cj/protocol/result/AbstractResultsetRow$1.class",
        "com/mysql/cj/protocol/result/AbstractResultsetRow.class",
        "com/mysql/cj/protocol/x/",
        "com/mysql/cj/protocol/x/AsyncMessageReader$ReadingState.class",
        "com/mysql/cj/protocol/x/AsyncMessageReader$SyncReader.class",
        "com/mysql/cj/protocol/x/AsyncMessageReader.class",
        "com/mysql/cj/protocol/x/AsyncMessageSender.class",
        "com/mysql/cj/protocol/x/ErrorToFutureCompletionHandler.class",
        "com/mysql/cj/protocol/x/FieldFactory$1.class",
        "com/mysql/cj/protocol/x/FieldFactory.class",
        "com/mysql/cj/protocol/x/MessageConstants.class",
        "com/mysql/cj/protocol/x/Notice.class",
        "com/mysql/cj/protocol/x/NoticeFactory.class",
        "com/mysql/cj/protocol/x/ResultCreatingResultListener.class",
        "com/mysql/cj/protocol/x/ResultMessageListener.class",
        "com/mysql/cj/protocol/x/SqlResultMessageListener$ResultType.class",
        "com/mysql/cj/protocol/x/SqlResultMessageListener.class",
        "com/mysql/cj/protocol/x/StatementExecuteOk.class",
        "com/mysql/cj/protocol/x/StatementExecuteOkBuilder.class",
        "com/mysql/cj/protocol/x/StatementExecuteOkMessageListener.class",
        "com/mysql/cj/protocol/x/SyncMessageReader.class",
        "com/mysql/cj/protocol/x/SyncMessageSender.class",
        "com/mysql/cj/protocol/x/XAsyncSocketConnection.class",
        "com/mysql/cj/protocol/x/XAuthenticationProvider$1.class",
        "com/mysql/cj/protocol/x/XAuthenticationProvider.class",
        "com/mysql/cj/protocol/x/XMessage.class",
        "com/mysql/cj/protocol/x/XMessageBuilder$1.class",
        "com/mysql/cj/protocol/x/XMessageBuilder$2.class",
        "com/mysql/cj/protocol/x/XMessageBuilder.class",
        "com/mysql/cj/protocol/x/XMessageHeader.class",
        "com/mysql/cj/protocol/x/XProtocol.class",
        "com/mysql/cj/protocol/x/XProtocolDecoder.class",
        "com/mysql/cj/protocol/x/XProtocolError.class",
        "com/mysql/cj/protocol/x/XProtocolRow.class",
        "com/mysql/cj/protocol/x/XProtocolRowInputStream.class",
        "com/mysql/cj/protocol/x/XServerCapabilities.class",
        "com/mysql/cj/protocol/x/XServerSession.class",
        "com/mysql/cj/protocol/x/XpluginStatementCommand.class",
        "com/mysql/cj/result/",
        "com/mysql/cj/result/BaseDecoratingValueFactory.class",
        "com/mysql/cj/result/BigDecimalValueFactory.class",
        "com/mysql/cj/result/BinaryStreamValueFactory.class",
        "com/mysql/cj/result/BooleanValueFactory.class",
        "com/mysql/cj/result/BufferedRowList.class",
        "com/mysql/cj/result/ByteValueFactory.class",
        "com/mysql/cj/result/DefaultColumnDefinition$1.class",
        "com/mysql/cj/result/DefaultColumnDefinition.class",
        "com/mysql/cj/result/DefaultValueFactory.class",
        "com/mysql/cj/result/DoubleValueFactory.class",
        "com/mysql/cj/result/Field$1.class",
        "com/mysql/cj/result/Field.class",
        "com/mysql/cj/result/FloatValueFactory.class",
        "com/mysql/cj/result/FloatingPointBoundsEnforcer.class",
        "com/mysql/cj/result/IntegerBoundsEnforcer.class",
        "com/mysql/cj/result/IntegerValueFactory.class",
        "com/mysql/cj/result/LocalDateTimeValueFactory.class",
        "com/mysql/cj/result/LocalDateValueFactory.class",
        "com/mysql/cj/result/LocalTimeValueFactory.class",
        "com/mysql/cj/result/LongValueFactory.class",
        "com/mysql/cj/result/Row.class",
        "com/mysql/cj/result/RowList.class",
        "com/mysql/cj/result/ShortValueFactory.class",
        "com/mysql/cj/result/SqlDateValueFactory.class",
        "com/mysql/cj/result/SqlTimeValueFactory.class",
        "com/mysql/cj/result/SqlTimestampValueFactory.class",
        "com/mysql/cj/result/StringConverter.class",
        "com/mysql/cj/result/StringValueFactory.class",
        "com/mysql/cj/result/ValueFactory.class",
        "com/mysql/cj/result/YearToDateValueFactory.class",
        "com/mysql/cj/result/ZeroDateTimeToDefaultValueFactory.class",
        "com/mysql/cj/result/ZeroDateTimeToNullValueFactory.class",
        "com/mysql/cj/util/",
        "com/mysql/cj/util/Base64Decoder$IntWrapper.class",
        "com/mysql/cj/util/Base64Decoder.class",
        "com/mysql/cj/util/DataTypeUtil.class",
        "com/mysql/cj/util/EscapeTokenizer.class",
        "com/mysql/cj/util/LRUCache.class",
        "com/mysql/cj/util/LazyString.class",
        "com/mysql/cj/util/LogUtils.class",
        "com/mysql/cj/util/PerVmServerConfigCacheFactory$1.class",
        "com/mysql/cj/util/PerVmServerConfigCacheFactory.class",
        "com/mysql/cj/util/StringUtils$SearchMode.class",
        "com/mysql/cj/util/StringUtils.class",
        "com/mysql/cj/util/TestUtils.class",
        "com/mysql/cj/util/TimeUtil.class",
        "com/mysql/cj/util/TimeZoneMapping.properties",
        "com/mysql/cj/util/Util.class",
        "com/mysql/cj/x/",
        "com/mysql/cj/x/protobuf/",
        "com/mysql/cj/x/protobuf/Mysqlx$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$Type$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$Type.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessagesOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$Severity$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$Severity.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ErrorOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Ok$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Ok$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Ok.class",
        "com/mysql/cj/x/protobuf/Mysqlx$OkOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$Type$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$Type.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessagesOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capabilities$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capabilities$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capabilities.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGet$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGet$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGet.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGetOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSet$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSet$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSet.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSetOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capability$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capability$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capability.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilityOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Close$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Close$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Close.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CloseOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Collection$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Collection$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Collection.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CollectionOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Column$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Column$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Column.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ColumnOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateView$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateView$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateView.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateViewOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DataModel$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DataModel.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Delete$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Delete$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Delete.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DeleteOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropView$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropView$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropView.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropViewOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLock$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLock.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLockOptions$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLockOptions.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$FindOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRow$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRow$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRow.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRowOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$InsertOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Limit$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Limit$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Limit.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$LimitOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyView$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyView$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyView.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyViewOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$Direction$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$Direction.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$OrderOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Projection$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Projection$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Projection.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ProjectionOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Update$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Update$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Update.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$UpdateType$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$UpdateType.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperationOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewAlgorithm$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewAlgorithm.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewCheckOption$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewCheckOption.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewSqlSecurity$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewSqlSecurity.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$AnyOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Array$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Array$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Array.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$ArrayOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectField$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectField$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectField.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectFieldOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$ObjectOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Octets$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Octets$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Octets.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$OctetsOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$String$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$String$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$String.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$StringOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$ScalarOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Close$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Close$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Close.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$CloseOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$ConditionOperation$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$ConditionOperation.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$Key$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$Key.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$ConditionOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$CtxOperation$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$CtxOperation.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$OpenOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Array$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Array$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Array.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ArrayOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifier$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifier$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifier.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifierOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItemOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ExprOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCall$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCall$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCall.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCallOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Identifier$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Identifier$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Identifier.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$IdentifierOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectField$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectField$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectField.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectFieldOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ObjectOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Operator$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Operator$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Operator.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$OperatorOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Scope$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Scope.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$FrameOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$Parameter$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$Parameter.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChangedOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChanged$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChanged$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChanged.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChangedOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$Level$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$Level.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$WarningOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$FieldType$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$FieldType.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaDataOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_BYTES$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_BYTES.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_DATETIME$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_DATETIME.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDone$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDone$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDone.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParams$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParams$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParams.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParamsOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsets$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsets$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsets.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsetsOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$Row$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$Row$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$Row.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$RowOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinue$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinue$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinue.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinueOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOk$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOk$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOk.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOkOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStart$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStart$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStart.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStartOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Close$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Close$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Close.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$CloseOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Reset$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Reset$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Reset.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$ResetOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecute$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecute$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecute.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOk$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOk$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOk.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOkOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql.class",
        "com/mysql/cj/x/protobuf/package-info.class",
        "com/mysql/cj/xdevapi/",
        "com/mysql/cj/xdevapi/AbstractColumnDef$1.class",
        "com/mysql/cj/xdevapi/AbstractColumnDef.class",
        "com/mysql/cj/xdevapi/AbstractDataResult.class",
        "com/mysql/cj/xdevapi/AbstractFindParams.class",
        "com/mysql/cj/xdevapi/AddResult.class",
        "com/mysql/cj/xdevapi/AddResultImpl.class",
        "com/mysql/cj/xdevapi/AddStatement.class",
        "com/mysql/cj/xdevapi/AddStatementImpl.class",
        "com/mysql/cj/xdevapi/Collection.class",
        "com/mysql/cj/xdevapi/CollectionImpl.class",
        "com/mysql/cj/xdevapi/Column.class",
        "com/mysql/cj/xdevapi/ColumnDef.class",
        "com/mysql/cj/xdevapi/ColumnDefinition$GeneratedColumnDefinition.class",
        "com/mysql/cj/xdevapi/ColumnDefinition$StaticColumnDefinition.class",
        "com/mysql/cj/xdevapi/ColumnDefinition.class",
        "com/mysql/cj/xdevapi/ColumnImpl$1.class",
        "com/mysql/cj/xdevapi/ColumnImpl.class",
        "com/mysql/cj/xdevapi/CreateIndexParams$IndexField.class",
        "com/mysql/cj/xdevapi/CreateIndexParams.class",
        "com/mysql/cj/xdevapi/DatabaseObject$DbObjectStatus.class",
        "com/mysql/cj/xdevapi/DatabaseObject$DbObjectType.class",
        "com/mysql/cj/xdevapi/DatabaseObject.class",
        "com/mysql/cj/xdevapi/DatabaseObjectDescription.class",
        "com/mysql/cj/xdevapi/DbDoc.class",
        "com/mysql/cj/xdevapi/DbDocFactory.class",
        "com/mysql/cj/xdevapi/DbDocImpl.class",
        "com/mysql/cj/xdevapi/DbDocValueFactory.class",
        "com/mysql/cj/xdevapi/DeleteStatement.class",
        "com/mysql/cj/xdevapi/DeleteStatementImpl.class",
        "com/mysql/cj/xdevapi/DocFindParams.class",
        "com/mysql/cj/xdevapi/DocResult.class",
        "com/mysql/cj/xdevapi/DocResultImpl.class",
        "com/mysql/cj/xdevapi/ExprParser$1.class",
        "com/mysql/cj/xdevapi/ExprParser$ParseExpr.class",
        "com/mysql/cj/xdevapi/ExprParser$Token.class",
        "com/mysql/cj/xdevapi/ExprParser$TokenType.class",
        "com/mysql/cj/xdevapi/ExprParser.class",
        "com/mysql/cj/xdevapi/ExprUnparser$1.class",
        "com/mysql/cj/xdevapi/ExprUnparser.class",
        "com/mysql/cj/xdevapi/ExprUtil.class",
        "com/mysql/cj/xdevapi/Expression.class",
        "com/mysql/cj/xdevapi/FetchResult.class",
        "com/mysql/cj/xdevapi/FilterParams.class",
        "com/mysql/cj/xdevapi/FilterableStatement.class",
        "com/mysql/cj/xdevapi/FindParams$RowLock.class",
        "com/mysql/cj/xdevapi/FindParams$RowLockOptions.class",
        "com/mysql/cj/xdevapi/FindParams.class",
        "com/mysql/cj/xdevapi/FindStatement.class",
        "com/mysql/cj/xdevapi/FindStatementImpl$1.class",
        "com/mysql/cj/xdevapi/FindStatementImpl.class",
        "com/mysql/cj/xdevapi/ForeignKeyDef.class",
        "com/mysql/cj/xdevapi/ForeignKeyDefinition$1.class",
        "com/mysql/cj/xdevapi/ForeignKeyDefinition$ChangeMode.class",
        "com/mysql/cj/xdevapi/ForeignKeyDefinition.class",
        "com/mysql/cj/xdevapi/GeneratedColumnDef.class",
        "com/mysql/cj/xdevapi/InsertParams.class",
        "com/mysql/cj/xdevapi/InsertResult.class",
        "com/mysql/cj/xdevapi/InsertResultImpl.class",
        "com/mysql/cj/xdevapi/InsertStatement.class",
        "com/mysql/cj/xdevapi/InsertStatementImpl.class",
        "com/mysql/cj/xdevapi/JsonArray.class",
        "com/mysql/cj/xdevapi/JsonLiteral.class",
        "com/mysql/cj/xdevapi/JsonNumber.class",
        "com/mysql/cj/xdevapi/JsonParser$EscapeChar.class",
        "com/mysql/cj/xdevapi/JsonParser$StructuralToken.class",
        "com/mysql/cj/xdevapi/JsonParser$Whitespace.class",
        "com/mysql/cj/xdevapi/JsonParser.class",
        "com/mysql/cj/xdevapi/JsonString.class",
        "com/mysql/cj/xdevapi/JsonValue.class",
        "com/mysql/cj/xdevapi/ModifyStatement.class",
        "com/mysql/cj/xdevapi/ModifyStatementImpl.class",
        "com/mysql/cj/xdevapi/RemoveStatement.class",
        "com/mysql/cj/xdevapi/RemoveStatementImpl.class",
        "com/mysql/cj/xdevapi/Result.class",
        "com/mysql/cj/xdevapi/Row.class",
        "com/mysql/cj/xdevapi/RowFactory.class",
        "com/mysql/cj/xdevapi/RowImpl.class",
        "com/mysql/cj/xdevapi/RowResult.class",
        "com/mysql/cj/xdevapi/RowResultImpl.class",
        "com/mysql/cj/xdevapi/Schema.class",
        "com/mysql/cj/xdevapi/SchemaImpl.class",
        "com/mysql/cj/xdevapi/SelectStatement.class",
        "com/mysql/cj/xdevapi/SelectStatementImpl$1.class",
        "com/mysql/cj/xdevapi/SelectStatementImpl.class",
        "com/mysql/cj/xdevapi/Session.class",
        "com/mysql/cj/xdevapi/SessionFactory.class",
        "com/mysql/cj/xdevapi/SessionImpl.class",
        "com/mysql/cj/xdevapi/SqlDataResult.class",
        "com/mysql/cj/xdevapi/SqlResult.class",
        "com/mysql/cj/xdevapi/SqlResultImpl.class",
        "com/mysql/cj/xdevapi/SqlStatement.class",
        "com/mysql/cj/xdevapi/SqlStatementImpl.class",
        "com/mysql/cj/xdevapi/SqlUpdateResult.class",
        "com/mysql/cj/xdevapi/Statement$LockContention.class",
        "com/mysql/cj/xdevapi/Statement.class",
        "com/mysql/cj/xdevapi/Table.class",
        "com/mysql/cj/xdevapi/TableFindParams.class",
        "com/mysql/cj/xdevapi/TableImpl.class",
        "com/mysql/cj/xdevapi/Type.class",
        "com/mysql/cj/xdevapi/UpdateParams.class",
        "com/mysql/cj/xdevapi/UpdateResult.class",
        "com/mysql/cj/xdevapi/UpdateSpec.class",
        "com/mysql/cj/xdevapi/UpdateStatement.class",
        "com/mysql/cj/xdevapi/UpdateStatementImpl.class",
        "com/mysql/cj/xdevapi/UpdateType.class",
        "com/mysql/cj/xdevapi/Warning.class",
        "com/mysql/cj/xdevapi/WarningImpl.class",
        "com/mysql/cj/xdevapi/XDevAPIError.class",
        "com/mysql/cj/xdevapi/package-info.class",
        "com/mysql/jdbc/",
        "com/mysql/jdbc/Driver.class",
        "com/mysql/jdbc/SocketFactory.class",
        "com/mysql/jdbc/SocketFactoryWrapper.class",
        "META-INF/INDEX.LIST"
      ]
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/LICENSE": {
      "key": "6af6521eb50a76ad87c28f771baf244460f8a7633caf20fb919750ef1a615106",
      "size": 1071
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/README.md": {
      "key": "122a99dd82ea9f578adbb8b99351a1f16ee3fbf5403f0cd2c7159c0abab6c9b7",
      "size": 2926
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/SECURITY.md": {
      "key": "dc279570d8fa7afafa0208a95cc4b00244768ca6115d25565667cd4ccb71bbe3",
      "size": 580
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/VALIDATION_2026.md": {
      "key": "4be11f867f34a46a68fcfc9f5d7d046544ebacdb48c9652ad5089f25cdfef23c",
      "size": 2846
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Client/Client.java": {
      "key": "3598b73dcbd2c4034d1946326180889a84bada9c51560f50fd9eaab6cb7dacd3",
      "size": 3474
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Client/client.png": {
      "key": "199033717c19d8e248ee9b029a32eea1975bd9352729b8685489504b193d8f93",
      "size": 63576
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/Alphabetizer.java": {
      "key": "f58bad0a5683030a8caf098135a6273232e5e6e8e961907b046534eef334896d",
      "size": 711
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/CircularShifter.java": {
      "key": "2a193998b46361881ab1d5c460f5b238a84b16deb0d2df5b134a3cae2176685f",
      "size": 886
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/Input.java": {
      "key": "7b0d83c1bebda07edbd522d7eaf1544195c0dbd5ee258f7368aa2c7e7a9e1e91",
      "size": 285
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/MasterControl.java": {
      "key": "2355f9a26d2a83f5223345b3503f34ca4f6f72898fff2717385e90208403edb8",
      "size": 493
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/Observer.java": {
      "key": "cb0b2721658e12cdc1641164c626de570ac12d06a48e298d821e8094c2a27ed8",
      "size": 65
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/Server.java": {
      "key": "a3a695e42da5dc1b52be9c5456bcadad7ac7479f02aefa9f5d0edc24ae532ed4",
      "size": 3447
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/ServerConfig.java": {
      "key": "d249c2478f4819fe15b1c4eda8a9897982de3f395e60e3a52762e1756793a72b",
      "size": 1519
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/ServerPipelineSelfTest.java": {
      "key": "b6e4cf7b71df02b797622ac10081430ea12ad064b01a3042922735fe8b413637",
      "size": 1784
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/Subject.java": {
      "key": "70006d0f637c44d457a6ac3ab5c927ca39cabb85a13445131e568ff1665d8cc7",
      "size": 377
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/client-network-project/Server/server.png": {
      "key": "50f8242843f35c979173eb97fb7ba9b472670e0fe4582f8f929b4ecd771b3aa9",
      "size": 397920
    },
    "archive/Fall 2021/SD/Crime Investigation System + Database + Jar Files/scripts/verify.sh": {
      "key": "083de2139f81b3c7da450a76d803c3844cefadfe4beef140b1ecf8933edf7eeb",
      "size": 1195
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/.gitignore": {
      "key": "eb125297f8c4c9e64132e3a77e4b617fe37568ab879016e52257c8e3c18b8997",
      "size": 43
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.classpath": {
      "key": "ab20337c2796b40088796e64450326cd0e2269f5f3aa3e6a4633b232be2dea29",
      "size": 478
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.project": {
      "key": "f2d564f084c14d873a88d74fe2292ce2d7e41ea9563f71aba3aaecbcc153bf6d",
      "size": 402
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.settings/org.eclipse.jdt.core.prefs": {
      "key": "35f8d4ceeae00fd1c121c01fafaffd4ed93358c4236303da599fcd0e649b9c79",
      "size": 781
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/.vscode/launch.json": {
      "key": "5ddd983153992bf10e2a4d5c80c1935b6daf8eef42f0f9bfc2e188ff797a1358",
      "size": 1233
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/about.jpg": {
      "key": "b0a47d813daddbb87119a4fc80a3baed3af8bfad29b4b5b95514e665ff2e8cc9",
      "size": 53018
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/case.png": {
      "key": "3d9de71f823a9faf63ea8fbe98f2f2cb9be6df1fdb83104036787d3ca82eb176",
      "size": 31480
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/contact-us.jpg": {
      "key": "271ef0ab13cf948ce08a5c9944ec19aa20bd33a26795dcb26a3cdb9f784389a1",
      "size": 99404
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/fir.jpg": {
      "key": "5335dc23ed53de67a57e6ca60b65241da4781b30dccbfab434b592a31bc6b916",
      "size": 14969
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/officer-logo.jpg": {
      "key": "ff31e909878b4ac7c92fe222121fea4fd0acd1db8a10712e0e2021001471dadc",
      "size": 9135
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/police.jpg": {
      "key": "490cb6cc4c7d5ffc1c3643be022e51145afc1c0a8ee60f48b54ae86735a8d14d",
      "size": 14043
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/bin/welcome.jpg": {
      "key": "f376049bf77ff2e5afecdfd0436e45c8bc4cb946f2f27ab6ca7e1b3c08bd2ec8",
      "size": 34275
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/CrimeDB_Functions.java": {
      "key": "b78bf0d3131bc4f07dedc96853cc453a54e1c3b9b759d3abcbd244fb39e04597",
      "size": 8427
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/DB/PrinterTask.java": {
      "key": "9fa6ff7c05f6e77825d9fb61cf4234964baac776cdadbbed356a2b8f2c682cc1",
      "size": 3590
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AboutUS.java": {
      "key": "d04767378593700272ba79215309e033660b1aad4ac094000e85a772bc3b5b75",
      "size": 4626
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/AdminContact.java": {
      "key": "758f70a4e97473cd5cc6071da0bd4846b8c73f655ce4b49a77cb2c769c4b40c1",
      "size": 6044
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CaseDisplay.java": {
      "key": "3cbfdd1de4a572323046e8f363924112374eee341483bb723bf71d2218cc0644",
      "size": 6975
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/CriminalDisplay.java": {
      "key": "62f0b71503eb2328a1aeb787371cfca819500bb5e5514fbf65cbe5132a0590e2",
      "size": 9696
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/FIRdisplay.java": {
      "key": "b6d135dd9d9fc3102e2194a3192293515f4feffab8cf53a9993055c1bf6368c5",
      "size": 8450
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Home.java": {
      "key": "4e02c12a199da6cf7b120c34ba7dd45569e3d79443b7634a28b4fcb876ffc7e3",
      "size": 4930
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/NewOfficerRegistration.java": {
      "key": "66c25be1870c4feb4587e77c4458fefb2e4723819c4c318eba2ebed4c6a578f3",
      "size": 10153
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerCriminals.java": {
      "key": "49c4168220f41241cb1da7b998152223e0400d45f0e84239f11e36e43e90f0b3",
      "size": 14786
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/OfficerHome.java": {
      "key": "e774c03265e14d8392f542c9871ec563b61d39f1811b0c7f38f6712f5a81dd75",
      "size": 13192
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officercase.java": {
      "key": "4c202d099eb63aeba3e977e48b8cc1bdc2a2f2ec36d7c4482baa48e14068ddab",
      "size": 11047
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/Officerlogin.java": {
      "key": "a0ecb9314b7d903aa02683e4f6726ceed5e0eed91bbea910a472be8254bda57d",
      "size": 7241
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/UI/StationLogin.java": {
      "key": "6c3b72303c177b4967f12daf874f70dd67449f1944446107491aef5546837723",
      "size": 4389
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/src/org/eclipse/wb/swing/FocusTraversalOnArray.java": {
      "key": "cf73067d09c85b7f18f9f68ca9c91e2c2374a43d6b1e51416e0eee31e9edbba3",
      "size": 3009
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.rcp.wbp-palette.xml": {
      "key": "ab0878179e6ced0d43fe829d4e05a8b8c592cf0459339f0cecb48daff0befd98",
      "size": 355
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Crime-Investigation-System/wbp-meta/org.eclipse.wb.swing.wbp-palette.xml": {
      "key": "ab0878179e6ced0d43fe829d4e05a8b8c592cf0459339f0cecb48daff0befd98",
      "size": 355
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Database/crimeinvestigations.sql": {
      "key": "902055562f917befc37b932fc59479e09205ab0f403976c97beb8b530b9b5112",
      "size": 6313
    },
    "archive/Fall 2021/SD/Crime Investigation System/Crime Investigation System + Database + Jar Files/Jar File/mysql-connector-java-8.0.11.jar": {
      "key": "0cbe25eb4b4e7a38f52374a46283fc2381c68870581651925db752000c0d053d",
      "size": 2036609,
      "entries": [
        "META-INF/",
        "META-INF/MANIFEST.MF",
        "META-INF/services/",
        "META-INF/services/java.sql.Driver",
        "com/",
        "com/mysql/",
        "com/mysql/cj/",
        "com/mysql/cj/AbstractPreparedQuery.class",
        "com/mysql/cj/AbstractQuery.class",
        "com/mysql/cj/AbstractQueryBindings$1.class",
        "com/mysql/cj/AbstractQueryBindings.class",
        "com/mysql/cj/AppendingBatchVisitor.class",
        "com/mysql/cj/BatchVisitor.class",
        "com/mysql/cj/BindValue.class",
        "com/mysql/cj/CacheAdapter.class",
        "com/mysql/cj/CacheAdapterFactory.class",
        "com/mysql/cj/CancelQueryTask.class",
        "com/mysql/cj/CancelQueryTaskImpl$1$1.class",
        "com/mysql/cj/CancelQueryTaskImpl$1.class",
        "com/mysql/cj/CancelQueryTaskImpl.class",
        "com/mysql/cj/CharsetMapping.class",
        "com/mysql/cj/ClientPreparedQuery.class",
        "com/mysql/cj/ClientPreparedQueryBindValue.class",
        "com/mysql/cj/ClientPreparedQueryBindings.class",
        "com/mysql/cj/Collation.class",
        "com/mysql/cj/Constants.class",
        "com/mysql/cj/CoreSession.class",
        "com/mysql/cj/DataStoreMetadata.class",
        "com/mysql/cj/DataStoreMetadataImpl.class",
        "com/mysql/cj/LicenseConfiguration.class",
        "com/mysql/cj/LocalizedErrorMessages.properties",
        "com/mysql/cj/MessageBuilder.class",
        "com/mysql/cj/Messages.class",
        "com/mysql/cj/MysqlCharset.class",
        "com/mysql/cj/MysqlConnection.class",
        "com/mysql/cj/MysqlType$1.class",
        "com/mysql/cj/MysqlType.class",
        "com/mysql/cj/MysqlxSession.class",
        "com/mysql/cj/NativeSession$1.class",
        "com/mysql/cj/NativeSession.class",
        "com/mysql/cj/NoSubInterceptorWrapper.class",
        "com/mysql/cj/ParseInfo.class",
        "com/mysql/cj/PerConnectionLRUFactory$PerConnectionLRU.class",
        "com/mysql/cj/PerConnectionLRUFactory.class",
        "com/mysql/cj/PingTarget.class",
        "com/mysql/cj/PreparedQuery.class",
        "com/mysql/cj/Query$CancelStatus.class",
        "com/mysql/cj/Query.class",
        "com/mysql/cj/QueryBindings.class",
        "com/mysql/cj/QueryResult.class",
        "com/mysql/cj/ServerPreparedQuery.class",
        "com/mysql/cj/ServerPreparedQueryBindValue.class",
        "com/mysql/cj/ServerPreparedQueryBindings.class",
        "com/mysql/cj/ServerPreparedQueryTestcaseGenerator.class",
        "com/mysql/cj/ServerVersion.class",
        "com/mysql/cj/Session$SessionEventListener.class",
        "com/mysql/cj/Session.class",
        "com/mysql/cj/SimpleQuery.class",
        "com/mysql/cj/TransactionEventHandler.class",
        "com/mysql/cj/WarningListener.class",
        "com/mysql/cj/admin/",
        "com/mysql/cj/admin/ServerController.class",
        "com/mysql/cj/conf/",
        "com/mysql/cj/conf/AbstractPropertyDefinition.class",
        "com/mysql/cj/conf/AbstractReadableProperty.class",
        "com/mysql/cj/conf/AbstractRuntimeProperty.class",
        "com/mysql/cj/conf/BooleanPropertyDefinition$AllowableValues.class",
        "com/mysql/cj/conf/BooleanPropertyDefinition.class",
        "com/mysql/cj/conf/ConnectionPropertiesTransform.class",
        "com/mysql/cj/conf/ConnectionUrl$1.class",
        "com/mysql/cj/conf/ConnectionUrl$2.class",
        "com/mysql/cj/conf/ConnectionUrl$3.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality$1.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality$2.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality$3.class",
        "com/mysql/cj/conf/ConnectionUrl$HostsCardinality.class",
        "com/mysql/cj/conf/ConnectionUrl$Type.class",
        "com/mysql/cj/conf/ConnectionUrl.class",
        "com/mysql/cj/conf/ConnectionUrlParser$Pair.class",
        "com/mysql/cj/conf/ConnectionUrlParser.class",
        "com/mysql/cj/conf/DatabaseUrlContainer.class",
        "com/mysql/cj/conf/DefaultPropertySet.class",
        "com/mysql/cj/conf/EnumPropertyDefinition.class",
        "com/mysql/cj/conf/HostInfo.class",
        "com/mysql/cj/conf/IntegerPropertyDefinition.class",
        "com/mysql/cj/conf/LongPropertyDefinition.class",
        "com/mysql/cj/conf/MemorySizePropertyDefinition.class",
        "com/mysql/cj/conf/ModifiableBooleanProperty.class",
        "com/mysql/cj/conf/ModifiableEnumProperty.class",
        "com/mysql/cj/conf/ModifiableIntegerProperty.class",
        "com/mysql/cj/conf/ModifiableLongProperty.class",
        "com/mysql/cj/conf/ModifiableMemorySizeProperty.class",
        "com/mysql/cj/conf/ModifiableProperty.class",
        "com/mysql/cj/conf/ModifiableStringProperty.class",
        "com/mysql/cj/conf/PropertyDefinition.class",
        "com/mysql/cj/conf/PropertyDefinitions$AuthMech.class",
        "com/mysql/cj/conf/PropertyDefinitions$SslMode.class",
        "com/mysql/cj/conf/PropertyDefinitions$XmlMap.class",
        "com/mysql/cj/conf/PropertyDefinitions$ZeroDatetimeBehavior.class",
        "com/mysql/cj/conf/PropertyDefinitions.class",
        "com/mysql/cj/conf/PropertySet.class",
        "com/mysql/cj/conf/ReadableBooleanProperty.class",
        "com/mysql/cj/conf/ReadableEnumProperty.class",
        "com/mysql/cj/conf/ReadableIntegerProperty.class",
        "com/mysql/cj/conf/ReadableLongProperty.class",
        "com/mysql/cj/conf/ReadableMemorySizeProperty.class",
        "com/mysql/cj/conf/ReadableProperty.class",
        "com/mysql/cj/conf/ReadableStringProperty.class",
        "com/mysql/cj/conf/RuntimeProperty$RuntimePropertyListener.class",
        "com/mysql/cj/conf/RuntimeProperty.class",
        "com/mysql/cj/conf/StringPropertyDefinition.class",
        "com/mysql/cj/conf/url/",
        "com/mysql/cj/conf/url/FailoverConnectionUrl.class",
        "com/mysql/cj/conf/url/LoadbalanceConnectionUrl.class",
        "com/mysql/cj/conf/url/ReplicationConnectionUrl.class",
        "com/mysql/cj/conf/url/SingleConnectionUrl.class",
        "com/mysql/cj/conf/url/XDevAPIConnectionUrl.class",
        "com/mysql/cj/configurations/",
        "com/mysql/cj/configurations/3-0-Compat.properties",
        "com/mysql/cj/configurations/5-0-Compat.properties",
        "com/mysql/cj/configurations/clusterBase.properties",
        "com/mysql/cj/configurations/coldFusion.properties",
        "com/mysql/cj/configurations/fullDebug.properties",
        "com/mysql/cj/configurations/maxPerformance-8-0.properties",
        "com/mysql/cj/configurations/maxPerformance.properties",
        "com/mysql/cj/configurations/solarisMaxPerformance.properties",
        "com/mysql/cj/exceptions/",
        "com/mysql/cj/exceptions/AssertionFailedException.class",
        "com/mysql/cj/exceptions/CJCommunicationsException.class",
        "com/mysql/cj/exceptions/CJConnectionFeatureNotAvailableException.class",
        "com/mysql/cj/exceptions/CJException.class",
        "com/mysql/cj/exceptions/CJOperationNotSupportedException.class",
        "com/mysql/cj/exceptions/CJPacketTooBigException.class",
        "com/mysql/cj/exceptions/CJTimeoutException.class",
        "com/mysql/cj/exceptions/ClosedOnExpiredPasswordException.class",
        "com/mysql/cj/exceptions/ConnectionIsClosedException.class",
        "com/mysql/cj/exceptions/DataConversionException.class",
        "com/mysql/cj/exceptions/DataReadException.class",
        "com/mysql/cj/exceptions/DataTruncationException.class",
        "com/mysql/cj/exceptions/DeadlockTimeoutRollbackMarker.class",
        "com/mysql/cj/exceptions/ExceptionFactory.class",
        "com/mysql/cj/exceptions/ExceptionInterceptor.class",
        "com/mysql/cj/exceptions/ExceptionInterceptorChain.class",
        "com/mysql/cj/exceptions/FeatureNotAvailableException.class",
        "com/mysql/cj/exceptions/InvalidConnectionAttributeException.class",
        "com/mysql/cj/exceptions/MysqlErrorNumbers.class",
        "com/mysql/cj/exceptions/NumberOutOfRange.class",
        "com/mysql/cj/exceptions/OperationCancelledException.class",
        "com/mysql/cj/exceptions/PasswordExpiredException.class",
        "com/mysql/cj/exceptions/PropertyNotModifiableException.class",
        "com/mysql/cj/exceptions/RSAException.class",
        "com/mysql/cj/exceptions/SSLParamsException.class",
        "com/mysql/cj/exceptions/StatementIsClosedException.class",
        "com/mysql/cj/exceptions/StreamingNotifiable.class",
        "com/mysql/cj/exceptions/UnableToConnectException.class",
        "com/mysql/cj/exceptions/WrongArgumentException.class",
        "com/mysql/cj/interceptors/",
        "com/mysql/cj/interceptors/QueryInterceptor.class",
        "com/mysql/cj/jdbc/",
        "com/mysql/cj/jdbc/AbandonedConnectionCleanupThread$1.class",
        "com/mysql/cj/jdbc/AbandonedConnectionCleanupThread.class",
        "com/mysql/cj/jdbc/Blob.class",
        "com/mysql/cj/jdbc/BlobFromLocator$LocatorInputStream.class",
        "com/mysql/cj/jdbc/BlobFromLocator.class",
        "com/mysql/cj/jdbc/CallableStatement$1.class",
        "com/mysql/cj/jdbc/CallableStatement$CallableStatementParam.class",
        "com/mysql/cj/jdbc/CallableStatement$CallableStatementParamInfo.class",
        "com/mysql/cj/jdbc/CallableStatement.class",
        "com/mysql/cj/jdbc/CallableStatementWrapper.class",
        "com/mysql/cj/jdbc/ClientInfoProvider.class",
        "com/mysql/cj/jdbc/ClientInfoProviderSP.class",
        "com/mysql/cj/jdbc/ClientPreparedStatement$1.class",
        "com/mysql/cj/jdbc/ClientPreparedStatement$EmulatedPreparedStatementBindings.class",
        "com/mysql/cj/jdbc/ClientPreparedStatement.class",
        "com/mysql/cj/jdbc/Clob.class",
        "com/mysql/cj/jdbc/CommentClientInfoProvider.class",
        "com/mysql/cj/jdbc/ConnectionGroup.class",
        "com/mysql/cj/jdbc/ConnectionGroupManager.class",
        "com/mysql/cj/jdbc/ConnectionImpl$1.class",
        "com/mysql/cj/jdbc/ConnectionImpl$2.class",
        "com/mysql/cj/jdbc/ConnectionImpl$3.class",
        "com/mysql/cj/jdbc/ConnectionImpl$4.class",
        "com/mysql/cj/jdbc/ConnectionImpl$5.class",
        "com/mysql/cj/jdbc/ConnectionImpl$6.class",
        "com/mysql/cj/jdbc/ConnectionImpl$7.class",
        "com/mysql/cj/jdbc/ConnectionImpl$CompoundCacheKey.class",
        "com/mysql/cj/jdbc/ConnectionImpl$NetworkTimeoutSetter.class",
        "com/mysql/cj/jdbc/ConnectionImpl.class",
        "com/mysql/cj/jdbc/ConnectionWrapper.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$1.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$10.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$11.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$2.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$3.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$4.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$5.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$6.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$7.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$8.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$9.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$ComparableWrapper.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$IndexMetaDataKey.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$IteratorWithCleanup.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$LocalAndReferencedColumns.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$ProcedureType.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$ResultSetIterator.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$SingleStringIterator.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$TableMetaDataKey.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$TableType.class",
        "com/mysql/cj/jdbc/DatabaseMetaData$TypeDescriptor.class",
        "com/mysql/cj/jdbc/DatabaseMetaData.class",
        "com/mysql/cj/jdbc/DatabaseMetaDataUsingInfoSchema$1.class",
        "com/mysql/cj/jdbc/DatabaseMetaDataUsingInfoSchema$FunctionConstant.class",
        "com/mysql/cj/jdbc/DatabaseMetaDataUsingInfoSchema.class",
        "com/mysql/cj/jdbc/DocsConnectionPropsHelper.class",
        "com/mysql/cj/jdbc/Driver.class",
        "com/mysql/cj/jdbc/EscapeProcessor.class",
        "com/mysql/cj/jdbc/EscapeProcessorResult.class",
        "com/mysql/cj/jdbc/IterateBlock.class",
        "com/mysql/cj/jdbc/JdbcConnection.class",
        "com/mysql/cj/jdbc/JdbcPreparedStatement.class",
        "com/mysql/cj/jdbc/JdbcPropertySet.class",
        "com/mysql/cj/jdbc/JdbcPropertySetImpl.class",
        "com/mysql/cj/jdbc/JdbcStatement.class",
        "com/mysql/cj/jdbc/MysqlConnectionPoolDataSource.class",
        "com/mysql/cj/jdbc/MysqlDataSource.class",
        "com/mysql/cj/jdbc/MysqlDataSourceFactory.class",
        "com/mysql/cj/jdbc/MysqlParameterMetadata.class",
        "com/mysql/cj/jdbc/MysqlPooledConnection.class",
        "com/mysql/cj/jdbc/MysqlSQLXML$SimpleSaxToReader.class",
        "com/mysql/cj/jdbc/MysqlSQLXML.class",
        "com/mysql/cj/jdbc/MysqlSavepoint.class",
        "com/mysql/cj/jdbc/MysqlXAConnection.class",
        "com/mysql/cj/jdbc/MysqlXADataSource.class",
        "com/mysql/cj/jdbc/MysqlXAException.class",
        "com/mysql/cj/jdbc/MysqlXid.class",
        "com/mysql/cj/jdbc/NClob.class",
        "com/mysql/cj/jdbc/NonRegisteringDriver$1.class",
        "com/mysql/cj/jdbc/NonRegisteringDriver$ConnectionPhantomReference.class",
        "com/mysql/cj/jdbc/NonRegisteringDriver.class",
        "com/mysql/cj/jdbc/ParameterBindings.class",
        "com/mysql/cj/jdbc/PreparedStatementWrapper.class",
        "com/mysql/cj/jdbc/ServerPreparedStatement.class",
        "com/mysql/cj/jdbc/StatementImpl$1.class",
        "com/mysql/cj/jdbc/StatementImpl.class",
        "com/mysql/cj/jdbc/StatementWrapper.class",
        "com/mysql/cj/jdbc/SuspendableXAConnection.class",
        "com/mysql/cj/jdbc/WrapperBase$ConnectionErrorFiringInvocationHandler.class",
        "com/mysql/cj/jdbc/WrapperBase.class",
        "com/mysql/cj/jdbc/admin/",
        "com/mysql/cj/jdbc/admin/MiniAdmin.class",
        "com/mysql/cj/jdbc/admin/TimezoneDump.class",
        "com/mysql/cj/jdbc/exceptions/",
        "com/mysql/cj/jdbc/exceptions/CommunicationsException.class",
        "com/mysql/cj/jdbc/exceptions/ConnectionFeatureNotAvailableException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLQueryInterruptedException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLStatementCancelledException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLTimeoutException.class",
        "com/mysql/cj/jdbc/exceptions/MySQLTransactionRollbackException.class",
        "com/mysql/cj/jdbc/exceptions/MysqlDataTruncation.class",
        "com/mysql/cj/jdbc/exceptions/NotUpdatable.class",
        "com/mysql/cj/jdbc/exceptions/OperationNotSupportedException.class",
        "com/mysql/cj/jdbc/exceptions/PacketTooBigException.class",
        "com/mysql/cj/jdbc/exceptions/SQLError.class",
        "com/mysql/cj/jdbc/exceptions/SQLExceptionsMapping.class",
        "com/mysql/cj/jdbc/ha/",
        "com/mysql/cj/jdbc/ha/BalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/BestResponseTimeBalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/FailoverConnectionProxy$FailoverJdbcInterfaceProxy.class",
        "com/mysql/cj/jdbc/ha/FailoverConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/LoadBalanceExceptionChecker.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedAutoCommitInterceptor.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedConnection.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedConnectionProxy$NullLoadBalancedConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/LoadBalancedMySQLConnection.class",
        "com/mysql/cj/jdbc/ha/MultiHostConnectionProxy$JdbcInterfaceProxy.class",
        "com/mysql/cj/jdbc/ha/MultiHostConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/MultiHostMySQLConnection.class",
        "com/mysql/cj/jdbc/ha/NdbLoadBalanceExceptionChecker.class",
        "com/mysql/cj/jdbc/ha/RandomBalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnection.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnectionGroup.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnectionGroupManager.class",
        "com/mysql/cj/jdbc/ha/ReplicationConnectionProxy.class",
        "com/mysql/cj/jdbc/ha/ReplicationMySQLConnection.class",
        "com/mysql/cj/jdbc/ha/SequentialBalanceStrategy.class",
        "com/mysql/cj/jdbc/ha/ServerAffinityStrategy.class",
        "com/mysql/cj/jdbc/ha/StandardLoadBalanceExceptionChecker.class",
        "com/mysql/cj/jdbc/integration/",
        "com/mysql/cj/jdbc/integration/c3p0/",
        "com/mysql/cj/jdbc/integration/c3p0/MysqlConnectionTester.class",
        "com/mysql/cj/jdbc/integration/jboss/",
        "com/mysql/cj/jdbc/integration/jboss/ExtendedMysqlExceptionSorter.class",
        "com/mysql/cj/jdbc/integration/jboss/MysqlValidConnectionChecker.class",
        "com/mysql/cj/jdbc/interceptors/",
        "com/mysql/cj/jdbc/interceptors/ConnectionLifecycleInterceptor.class",
        "com/mysql/cj/jdbc/interceptors/ResultSetScannerInterceptor$1.class",
        "com/mysql/cj/jdbc/interceptors/ResultSetScannerInterceptor.class",
        "com/mysql/cj/jdbc/interceptors/ServerStatusDiffInterceptor.class",
        "com/mysql/cj/jdbc/interceptors/SessionAssociationInterceptor.class",
        "com/mysql/cj/jdbc/jmx/",
        "com/mysql/cj/jdbc/jmx/LoadBalanceConnectionGroupManager.class",
        "com/mysql/cj/jdbc/jmx/LoadBalanceConnectionGroupManagerMBean.class",
        "com/mysql/cj/jdbc/jmx/ReplicationGroupManager.class",
        "com/mysql/cj/jdbc/jmx/ReplicationGroupManagerMBean.class",
        "com/mysql/cj/jdbc/result/",
        "com/mysql/cj/jdbc/result/CachedResultSetMetaData.class",
        "com/mysql/cj/jdbc/result/CachedResultSetMetaDataImpl.class",
        "com/mysql/cj/jdbc/result/ResultSetFactory.class",
        "com/mysql/cj/jdbc/result/ResultSetImpl$1.class",
        "com/mysql/cj/jdbc/result/ResultSetImpl.class",
        "com/mysql/cj/jdbc/result/ResultSetInternalMethods.class",
        "com/mysql/cj/jdbc/result/ResultSetMetaData$1.class",
        "com/mysql/cj/jdbc/result/ResultSetMetaData.class",
        "com/mysql/cj/jdbc/result/UpdatableResultSet$1.class",
        "com/mysql/cj/jdbc/result/UpdatableResultSet.class",
        "com/mysql/cj/jdbc/util/",
        "com/mysql/cj/jdbc/util/BaseBugReport.class",
        "com/mysql/cj/jdbc/util/ResultSetUtil.class",
        "com/mysql/cj/log/",
        "com/mysql/cj/log/BaseMetricsHolder.class",
        "com/mysql/cj/log/Jdk14Logger.class",
        "com/mysql/cj/log/Log.class",
        "com/mysql/cj/log/LogFactory.class",
        "com/mysql/cj/log/LoggingProfilerEventHandler.class",
        "com/mysql/cj/log/NullLogger.class",
        "com/mysql/cj/log/ProfilerEvent.class",
        "com/mysql/cj/log/ProfilerEventHandler.class",
        "com/mysql/cj/log/ProfilerEventHandlerFactory.class",
        "com/mysql/cj/log/ProfilerEventImpl.class",
        "com/mysql/cj/log/Slf4JLogger.class",
        "com/mysql/cj/log/StandardLogger.class",
        "com/mysql/cj/protocol/",
        "com/mysql/cj/protocol/AbstractProtocol$1.class",
        "com/mysql/cj/protocol/AbstractProtocol$2.class",
        "com/mysql/cj/protocol/AbstractProtocol.class",
        "com/mysql/cj/protocol/AbstractSocketConnection.class",
        "com/mysql/cj/protocol/AsyncSocketFactory.class",
        "com/mysql/cj/protocol/AuthenticationPlugin.class",
        "com/mysql/cj/protocol/AuthenticationProvider.class",
        "com/mysql/cj/protocol/ColumnDefinition.class",
        "com/mysql/cj/protocol/ExportControlled$1.class",
        "com/mysql/cj/protocol/ExportControlled$2.class",
        "com/mysql/cj/protocol/ExportControlled$X509TrustManagerWrapper.class",
        "com/mysql/cj/protocol/ExportControlled.class",
        "com/mysql/cj/protocol/FullReadInputStream.class",
        "com/mysql/cj/protocol/Message.class",
        "com/mysql/cj/protocol/MessageHeader.class",
        "com/mysql/cj/protocol/MessageListener.class",
        "com/mysql/cj/protocol/MessageReader.class",
        "com/mysql/cj/protocol/MessageSender.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory$NamedPipeSocket.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory$RandomAccessFileInputStream.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory$RandomAccessFileOutputStream.class",
        "com/mysql/cj/protocol/NamedPipeSocketFactory.class",
        "com/mysql/cj/protocol/NetworkResources.class",
        "com/mysql/cj/protocol/OutputStreamWatcher.class",
        "com/mysql/cj/protocol/PacketReceivedTimeHolder.class",
        "com/mysql/cj/protocol/PacketSentTimeHolder.class",
        "com/mysql/cj/protocol/Protocol$GetProfilerEventHandlerInstanceFunction.class",
        "com/mysql/cj/protocol/Protocol.class",
        "com/mysql/cj/protocol/ProtocolEntity.class",
        "com/mysql/cj/protocol/ProtocolEntityFactory.class",
        "com/mysql/cj/protocol/ProtocolEntityReader.class",
        "com/mysql/cj/protocol/ReadAheadInputStream.class",
        "com/mysql/cj/protocol/ResultListener.class",
        "com/mysql/cj/protocol/ResultStreamer.class",
        "com/mysql/cj/protocol/Resultset$Concurrency.class",
        "com/mysql/cj/protocol/Resultset$Type.class",
        "com/mysql/cj/protocol/Resultset.class",
        "com/mysql/cj/protocol/ResultsetRow.class",
        "com/mysql/cj/protocol/ResultsetRows.class",
        "com/mysql/cj/protocol/ResultsetRowsOwner.class",
        "com/mysql/cj/protocol/Security.class",
        "com/mysql/cj/protocol/SerializingBufferWriter$ByteBufferWrapper.class",
        "com/mysql/cj/protocol/SerializingBufferWriter.class",
        "com/mysql/cj/protocol/ServerCapabilities.class",
        "com/mysql/cj/protocol/ServerSession.class",
        "com/mysql/cj/protocol/SocketConnection.class",
        "com/mysql/cj/protocol/SocketFactory.class",
        "com/mysql/cj/protocol/SocketMetadata.class",
        "com/mysql/cj/protocol/SocksProxySocketFactory.class",
        "com/mysql/cj/protocol/StandardSocketFactory.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel$1.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel$2.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel$ErrorPropagatingCompletionHandler.class",
        "com/mysql/cj/protocol/TlsAsynchronousSocketChannel.class",
        "com/mysql/cj/protocol/ValueDecoder.class",
        "com/mysql/cj/protocol/Warning.class",
        "com/mysql/cj/protocol/WatchableOutputStream.class",
        "com/mysql/cj/protocol/WatchableStream.class",
        "com/mysql/cj/protocol/WatchableWriter.class",
        "com/mysql/cj/protocol/WriterWatcher.class",
        "com/mysql/cj/protocol/a/",
        "com/mysql/cj/protocol/a/AbstractRowFactory.class",
        "com/mysql/cj/protocol/a/BinaryResultsetReader.class",
        "com/mysql/cj/protocol/a/BinaryRowFactory.class",
        "com/mysql/cj/protocol/a/ColumnDefinitionFactory.class",
        "com/mysql/cj/protocol/a/ColumnDefinitionReader.class",
        "com/mysql/cj/protocol/a/CompressedInputStream.class",
        "com/mysql/cj/protocol/a/CompressedPacketSender.class",
        "com/mysql/cj/protocol/a/DebugBufferingPacketReader.class",
        "com/mysql/cj/protocol/a/DebugBufferingPacketSender.class",
        "com/mysql/cj/protocol/a/MergingColumnDefinitionFactory.class",
        "com/mysql/cj/protocol/a/MultiPacketReader.class",
        "com/mysql/cj/protocol/a/MysqlBinaryValueDecoder.class",
        "com/mysql/cj/protocol/a/MysqlTextValueDecoder.class",
        "com/mysql/cj/protocol/a/NativeAuthenticationProvider.class",
        "com/mysql/cj/protocol/a/NativeCapabilities.class",
        "com/mysql/cj/protocol/a/NativeConstants$IntegerDataType.class",
        "com/mysql/cj/protocol/a/NativeConstants$StringLengthDataType.class",
        "com/mysql/cj/protocol/a/NativeConstants$StringSelfDataType.class",
        "com/mysql/cj/protocol/a/NativeConstants.class",
        "com/mysql/cj/protocol/a/NativeMessageBuilder.class",
        "com/mysql/cj/protocol/a/NativePacketHeader.class",
        "com/mysql/cj/protocol/a/NativePacketPayload$1.class",
        "com/mysql/cj/protocol/a/NativePacketPayload.class",
        "com/mysql/cj/protocol/a/NativeProtocol$1.class",
        "com/mysql/cj/protocol/a/NativeProtocol$2.class",
        "com/mysql/cj/protocol/a/NativeProtocol.class",
        "com/mysql/cj/protocol/a/NativeServerSession.class",
        "com/mysql/cj/protocol/a/NativeSocketConnection.class",
        "com/mysql/cj/protocol/a/NativeUtils.class",
        "com/mysql/cj/protocol/a/PacketSplitter.class",
        "com/mysql/cj/protocol/a/ResultsetFactory.class",
        "com/mysql/cj/protocol/a/ResultsetRowReader.class",
        "com/mysql/cj/protocol/a/SimplePacketReader.class",
        "com/mysql/cj/protocol/a/SimplePacketSender.class",
        "com/mysql/cj/protocol/a/TextResultsetReader.class",
        "com/mysql/cj/protocol/a/TextRowFactory.class",
        "com/mysql/cj/protocol/a/TimeTrackingPacketReader.class",
        "com/mysql/cj/protocol/a/TimeTrackingPacketSender.class",
        "com/mysql/cj/protocol/a/TracingPacketReader.class",
        "com/mysql/cj/protocol/a/TracingPacketSender.class",
        "com/mysql/cj/protocol/a/authentication/",
        "com/mysql/cj/protocol/a/authentication/CachingSha2PasswordPlugin$AuthStage.class",
        "com/mysql/cj/protocol/a/authentication/CachingSha2PasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/MysqlClearPasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/MysqlNativePasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/MysqlOldPasswordPlugin.class",
        "com/mysql/cj/protocol/a/authentication/Sha256PasswordPlugin.class",
        "com/mysql/cj/protocol/a/result/",
        "com/mysql/cj/protocol/a/result/AbstractBufferRow.class",
        "com/mysql/cj/protocol/a/result/AbstractResultsetRows.class",
        "com/mysql/cj/protocol/a/result/BinaryBufferRow.class",
        "com/mysql/cj/protocol/a/result/ByteArrayRow.class",
        "com/mysql/cj/protocol/a/result/NativeResultset.class",
        "com/mysql/cj/protocol/a/result/OkPacket.class",
        "com/mysql/cj/protocol/a/result/ResultsetRowsCursor.class",
        "com/mysql/cj/protocol/a/result/ResultsetRowsStatic.class",
        "com/mysql/cj/protocol/a/result/ResultsetRowsStreaming.class",
        "com/mysql/cj/protocol/a/result/TextBufferRow.class",
        "com/mysql/cj/protocol/result/",
        "com/mysql/cj/protocol/result/AbstractResultsetRow$1.class",
        "com/mysql/cj/protocol/result/AbstractResultsetRow.class",
        "com/mysql/cj/protocol/x/",
        "com/mysql/cj/protocol/x/AsyncMessageReader$ReadingState.class",
        "com/mysql/cj/protocol/x/AsyncMessageReader$SyncReader.class",
        "com/mysql/cj/protocol/x/AsyncMessageReader.class",
        "com/mysql/cj/protocol/x/AsyncMessageSender.class",
        "com/mysql/cj/protocol/x/ErrorToFutureCompletionHandler.class",
        "com/mysql/cj/protocol/x/FieldFactory$1.class",
        "com/mysql/cj/protocol/x/FieldFactory.class",
        "com/mysql/cj/protocol/x/MessageConstants.class",
        "com/mysql/cj/protocol/x/Notice.class",
        "com/mysql/cj/protocol/x/NoticeFactory.class",
        "com/mysql/cj/protocol/x/ResultCreatingResultListener.class",
        "com/mysql/cj/protocol/x/ResultMessageListener.class",
        "com/mysql/cj/protocol/x/SqlResultMessageListener$ResultType.class",
        "com/mysql/cj/protocol/x/SqlResultMessageListener.class",
        "com/mysql/cj/protocol/x/StatementExecuteOk.class",
        "com/mysql/cj/protocol/x/StatementExecuteOkBuilder.class",
        "com/mysql/cj/protocol/x/StatementExecuteOkMessageListener.class",
        "com/mysql/cj/protocol/x/SyncMessageReader.class",
        "com/mysql/cj/protocol/x/SyncMessageSender.class",
        "com/mysql/cj/protocol/x/XAsyncSocketConnection.class",
        "com/mysql/cj/protocol/x/XAuthenticationProvider$1.class",
        "com/mysql/cj/protocol/x/XAuthenticationProvider.class",
        "com/mysql/cj/protocol/x/XMessage.class",
        "com/mysql/cj/protocol/x/XMessageBuilder$1.class",
        "com/mysql/cj/protocol/x/XMessageBuilder$2.class",
        "com/mysql/cj/protocol/x/XMessageBuilder.class",
        "com/mysql/cj/protocol/x/XMessageHeader.class",
        "com/mysql/cj/protocol/x/XProtocol.class",
        "com/mysql/cj/protocol/x/XProtocolDecoder.class",
        "com/mysql/cj/protocol/x/XProtocolError.class",
        "com/mysql/cj/protocol/x/XProtocolRow.class",
        "com/mysql/cj/protocol/x/XProtocolRowInputStream.class",
        "com/mysql/cj/protocol/x/XServerCapabilities.class",
        "com/mysql/cj/protocol/x/XServerSession.class",
        "com/mysql/cj/protocol/x/XpluginStatementCommand.class",
        "com/mysql/cj/result/",
        "com/mysql/cj/result/BaseDecoratingValueFactory.class",
        "com/mysql/cj/result/BigDecimalValueFactory.class",
        "com/mysql/cj/result/BinaryStreamValueFactory.class",
        "com/mysql/cj/result/BooleanValueFactory.class",
        "com/mysql/cj/result/BufferedRowList.class",
        "com/mysql/cj/result/ByteValueFactory.class",
        "com/mysql/cj/result/DefaultColumnDefinition$1.class",
        "com/mysql/cj/result/DefaultColumnDefinition.class",
        "com/mysql/cj/result/DefaultValueFactory.class",
        "com/mysql/cj/result/DoubleValueFactory.class",
        "com/mysql/cj/result/Field$1.class",
        "com/mysql/cj/result/Field.class",
        "com/mysql/cj/result/FloatValueFactory.class",
        "com/mysql/cj/result/FloatingPointBoundsEnforcer.class",
        "com/mysql/cj/result/IntegerBoundsEnforcer.class",
        "com/mysql/cj/result/IntegerValueFactory.class",
        "com/mysql/cj/result/LocalDateTimeValueFactory.class",
        "com/mysql/cj/result/LocalDateValueFactory.class",
        "com/mysql/cj/result/LocalTimeValueFactory.class",
        "com/mysql/cj/result/LongValueFactory.class",
        "com/mysql/cj/result/Row.class",
        "com/mysql/cj/result/RowList.class",
        "com/mysql/cj/result/ShortValueFactory.class",
        "com/mysql/cj/result/SqlDateValueFactory.class",
        "com/mysql/cj/result/SqlTimeValueFactory.class",
        "com/mysql/cj/result/SqlTimestampValueFactory.class",
        "com/mysql/cj/result/StringConverter.class",
        "com/mysql/cj/result/StringValueFactory.class",
        "com/mysql/cj/result/ValueFactory.class",
        "com/mysql/cj/result/YearToDateValueFactory.class",
        "com/mysql/cj/result/ZeroDateTimeToDefaultValueFactory.class",
        "com/mysql/cj/result/ZeroDateTimeToNullValueFactory.class",
        "com/mysql/cj/util/",
        "com/mysql/cj/util/Base64Decoder$IntWrapper.class",
        "com/mysql/cj/util/Base64Decoder.class",
        "com/mysql/cj/util/DataTypeUtil.class",
        "com/mysql/cj/util/EscapeTokenizer.class",
        "com/mysql/cj/util/LRUCache.class",
        "com/mysql/cj/util/LazyString.class",
        "com/mysql/cj/util/LogUtils.class",
        "com/mysql/cj/util/PerVmServerConfigCacheFactory$1.class",
        "com/mysql/cj/util/PerVmServerConfigCacheFactory.class",
        "com/mysql/cj/util/StringUtils$SearchMode.class",
        "com/mysql/cj/util/StringUtils.class",
        "com/mysql/cj/util/TestUtils.class",
        "com/mysql/cj/util/TimeUtil.class",
        "com/mysql/cj/util/TimeZoneMapping.properties",
        "com/mysql/cj/util/Util.class",
        "com/mysql/cj/x/",
        "com/mysql/cj/x/protobuf/",
        "com/mysql/cj/x/protobuf/Mysqlx$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$Type$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages$Type.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessages.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ClientMessagesOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$Severity$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error$Severity.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Error.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ErrorOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Ok$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Ok$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$Ok.class",
        "com/mysql/cj/x/protobuf/Mysqlx$OkOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$Builder.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$Type$1.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages$Type.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessages.class",
        "com/mysql/cj/x/protobuf/Mysqlx$ServerMessagesOrBuilder.class",
        "com/mysql/cj/x/protobuf/Mysqlx.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capabilities$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capabilities$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capabilities.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGet$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGet$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGet.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesGetOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSet$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSet$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSet.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilitiesSetOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capability$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capability$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Capability.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CapabilityOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Close$1.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Close$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$Close.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection$CloseOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxConnection.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Collection$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Collection$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Collection.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CollectionOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Column$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Column$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Column.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ColumnOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateView$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateView$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateView.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$CreateViewOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DataModel$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DataModel.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Delete$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Delete$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Delete.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DeleteOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropView$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropView$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropView.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$DropViewOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLock$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLock.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLockOptions$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find$RowLockOptions.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Find.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$FindOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRow$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRow$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRow.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert$TypedRowOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Insert.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$InsertOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Limit$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Limit$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Limit.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$LimitOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyView$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyView$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyView.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ModifyViewOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$Direction$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order$Direction.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Order.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$OrderOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Projection$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Projection$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Projection.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ProjectionOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Update$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Update$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$Update.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$UpdateType$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation$UpdateType.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperation.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOperationOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$UpdateOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewAlgorithm$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewAlgorithm.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewCheckOption$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewCheckOption.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewSqlSecurity$1.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud$ViewSqlSecurity.class",
        "com/mysql/cj/x/protobuf/MysqlxCrud.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Any.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$AnyOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Array$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Array$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Array.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$ArrayOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectField$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectField$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectField.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object$ObjectFieldOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Object.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$ObjectOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Octets$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Octets$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Octets.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$OctetsOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$String$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$String$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$String.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$StringOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$Scalar.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes$ScalarOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxDatatypes.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Close$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Close$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Close.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$CloseOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$ConditionOperation$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$ConditionOperation.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$Key$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition$Key.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$Condition.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$ConditionOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$CtxOperation$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open$CtxOperation.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$Open.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect$OpenOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpect.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Array$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Array$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Array.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ArrayOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifier$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifier$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifier.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ColumnIdentifierOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItem.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$DocumentPathItemOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Expr.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ExprOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCall$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCall$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCall.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$FunctionCallOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Identifier$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Identifier$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Identifier.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$IdentifierOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectField$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectField$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectField.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object$ObjectFieldOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Object.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$ObjectOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Operator$1.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Operator$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$Operator.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr$OperatorOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxExpr.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Scope$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Scope.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Type$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame$Type.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Frame.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$FrameOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$Parameter$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged$Parameter.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChanged.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionStateChangedOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChanged$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChanged$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChanged.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$SessionVariableChangedOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$Level$1.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning$Level.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$Warning.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice$WarningOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxNotice.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$FieldType$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData$FieldType.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaData.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ColumnMetaDataOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_BYTES$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_BYTES.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_DATETIME$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$ContentType_DATETIME.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDone$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDone$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDone.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParams$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParams$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParams.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreOutParamsOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsets$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsets$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsets.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneMoreResultsetsOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$FetchDoneOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$Row$1.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$Row$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$Row.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset$RowOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxResultset.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinue$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinue$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinue.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateContinueOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOk$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOk$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOk.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateOkOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStart$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStart$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStart.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$AuthenticateStartOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Close$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Close$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Close.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$CloseOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Reset$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Reset$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$Reset.class",
        "com/mysql/cj/x/protobuf/MysqlxSession$ResetOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSession.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecute$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecute$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecute.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOk$1.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOk$Builder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOk.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOkOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql$StmtExecuteOrBuilder.class",
        "com/mysql/cj/x/protobuf/MysqlxSql.class",
        "com/mysql/cj/x/protobuf/package-info.class",
        "com/mysql/cj/xdevapi/",
        "com/mysql/cj/xdevapi/AbstractColumnDef$1.class",
        "com/mysql/cj/xdevapi/AbstractColumnDef.class",
        "com/mysql/cj/xdevapi/AbstractDataResult.class",
        "com/mysql/cj/xdevapi/AbstractFindParams.class",
        "com/mysql/cj/xdevapi/AddResult.class",
        "com/mysql/cj/xdevapi/AddResultImpl.class",
        "com/mysql/cj/xdevapi/AddStatement.class",
        "com/mysql/cj/xdevapi/AddStatementImpl.class",
        "com/mysql/cj/xdevapi/Collection.class",
        "com/mysql/cj/xdevapi/CollectionImpl.class",
        "com/mysql/cj/xdevapi/Column.class",
        "com/mysql/cj/xdevapi/ColumnDef.class",
        "com/mysql/cj/xdevapi/ColumnDefinition$GeneratedColumnDefinition.class",
        "com/mysql/cj/xdevapi/ColumnDefinition$StaticColumnDefinition.class",
        "com/mysql/cj/xdevapi/ColumnDefinition.class",
        "com/mysql/cj/xdevapi/ColumnImpl$1.class",
        "com/mysql/cj/xdevapi/ColumnImpl.class",
        "com/mysql/cj/xdevapi/CreateIndexParams$IndexField.class",
        "com/mysql/cj/xdevapi/CreateIndexParams.class",
        "com/mysql/cj/xdevapi/DatabaseObject$DbObjectStatus.class",
        "com/mysql/cj/xdevapi/DatabaseObject$DbObjectType.class",
        "com/mysql/cj/xdevapi/DatabaseObject.class",
        "com/mysql/cj/xdevapi/DatabaseObjectDescription.class",
        "com/mysql/cj/xdevapi/DbDoc.class",
        "com/mysql/cj/xdevapi/DbDocFactory.class",
        "com/mysql/cj/xdevapi/DbDocImpl.class",
        "com/mysql/cj/xdevapi/DbDocValueFactory.class",
        "com/mysql/cj/xdevapi/DeleteStatement.class",
        "com/mysql/cj/xdevapi/DeleteStatementImpl.class",
        "com/mysql/cj/xdevapi/DocFindParams.class",
        "com/mysql/cj/xdevapi/DocResult.class",
        "com/mysql/cj/xdevapi/DocResultImpl.class",
        "com/mysql/cj/xdevapi/ExprParser$1.class",
        "com/mysql/cj/xdevapi/ExprParser$ParseExpr.class",
        "com/mysql/cj/xdevapi/ExprParser$Token.class",
        "com/mysql/cj/xdevapi/ExprParser$TokenType.class",
        "com/mysql/cj/xdevapi/ExprParser.class",
        "com/mysql/cj/xdevapi/ExprUnparser$1.class",
        "com/mysql/cj/xdevapi/ExprUnparser.class",
        "com/mysql/cj/xdevapi/ExprUtil.class",
        "com/mysql/cj/xdevapi/Expression.class",
        "com/mysql/cj/xdevapi/FetchResult.class",
        "com/mysql/cj/xdevapi/FilterParams.class",
        "com/mysql/cj/xdevapi/FilterableStatement.class",
        "com/mysql/cj/xdevapi/FindParams$RowLock.class",
        "com/mysql/cj/xdevapi/FindParams$RowLockOptions.class",
        "com/mysql/cj/xdevapi/FindParams.class",
        "com/mysql/cj/xdevapi/FindStatement.class",
        "com/mysql/cj/xdevapi/FindStatementImpl$1.class",
        "com/mysql/cj/xdevapi/FindStatementImpl.class",
        "com/mysql/cj/xdevapi/ForeignKeyDef.class",
        "com/mysql/cj/xdevapi/ForeignKeyDefinition$1.class",
        "com/mysql/cj/xdevapi/ForeignKeyDefinition$ChangeMode.class",
        "com/mysql/cj/xdevapi/ForeignKeyDefinition.class",
        "com/mysql/cj/xdevapi/GeneratedColumnDef.class",
        "com/mysql/cj/xdevapi/InsertParams.class",
        "com/mysql/cj/xdevapi/InsertResult.class",
        "com/mysql/cj/xdevapi/InsertResultImpl.class",
        "com/mysql/cj/xdevapi/InsertStatement.class",
        "com/mysql/cj/xdevapi/InsertStatementImpl.class",
        "com/mysql/cj/xdevapi/JsonArray.class",
        "com/mysql/cj/xdevapi/JsonLiteral.class",
        "com/mysql/cj/xdevapi/JsonNumber.class",
        "com/mysql/cj/xdevapi/JsonParser$EscapeChar.class",
        "com/mysql/cj/xdevapi/JsonParser$StructuralToken.class",
        "com/mysql/cj/xdevapi/JsonParser$Whitespace.class",
        "com/mysql/cj/xdevapi/JsonParser.class",
        "com/mysql/cj/xdevapi/JsonString.class",
        "com/mysql/cj/xdevapi/JsonValue.class",
        "com/mysql/cj/xdevapi/ModifyStatement.class",
        "com/mysql/cj/xdevapi/ModifyStatementImpl.class",
        "com/mysql/cj/xdevapi/RemoveStatement.class",
        "com/mysql/cj/xdevapi/RemoveStatementImpl.class",
        "com/mysql/cj/xdevapi/Result.class",
        "com/mysql/cj/xdevapi/Row.class",
        "com/mysql/cj/xdevapi/RowFactory.class",
        "com/mysql/cj/xdevapi/RowImpl.class",
        "com/mysql/cj/xdevapi/RowResult.class",
        "com/mysql/cj/xdevapi/RowResultImpl.class",
        "com/mysql/cj/xdevapi/Schema.class",
        "com/mysql/cj/xdevapi/SchemaImpl.class",
        "com/mysql/cj/xdevapi/SelectStatement.class",
        "com/mysql/cj/xdevapi/SelectStatementImpl$1.class",
        "com/mysql/cj/xdevapi/SelectStatementImpl.class",
        "com/mysql/cj/xdevapi/Session.class",
        "com/mysql/cj/xdevapi/SessionFactory.class",
        "com/mysql/cj/xdevapi/SessionImpl.class",
        "com/mysql/cj/xdevapi/SqlDataResult.class",
        "com/mysql/cj/xdevapi/SqlResult.class",
        "com/mysql/cj/xdevapi/SqlResultImpl.class",
        "com/mysql/cj/xdevapi/SqlStatement.class",
        "com/mysql/cj/xdevapi/SqlStatementImpl.class",
        "com/mysql/cj/xdevapi/SqlUpdateResult.class",
        "com/mysql/cj/xdevapi/Statement$LockContention.class",
        "com/mysql/cj/xdevapi/Statement.class",
        "com/mysql/cj/xdevapi/Table.class",
        "com/mysql/cj/xdevapi/TableFindParams.class",
        "com/mysql/cj/xdevapi/TableImpl.class",
        "com/mysql/cj/xdevapi/Type.class",
        "com/mysql/cj/xdevapi/UpdateParams.class",
        "com/mysql/cj/xdevapi/UpdateResult.class",
        "com/mysql/cj/xdevapi/UpdateSpec.class",
        "com/mysql/cj/xdevapi/UpdateStatement.class",
        "com/mysql/cj/xdevapi/UpdateStatementImpl.class",
        "com/mysql/cj/xdevapi/UpdateType.class",
        "com/mysql/cj/xdevapi/Warning.class",
        "com/mysql/cj/xdevapi/WarningImpl.class",
        "com/mysql/cj/xdevapi/XDevAPIError.class",
        "com/mysql/cj/xdevapi/package-info.class",
        "com/mysql/jdbc/",
        "com/mysql/jdbc/Driver.class",
        "com/mysql/jdbc/SocketFactory.class",
        "com/mysql/jdbc/SocketFactoryWrapper.class",
        "META-INF/INDEX.LIST"
      ]
    },
    "archive/Fall 2021/SD/Patches/final-disconnect.patch": {
      "key": "9c154e4f0a996db200b2c01f1ca54d03b73e713516474137d1662a4ed7a6d9d9",
      "size": 567
    },
    "archive/Fall 2021/SD/Patches/final-observer.patch": {
      "key": "00719386f5b4168b39d0e05510070e88075870d0b3bafdc9081b7b44699512c6",
      "size": 378
    },
    "archive/Fall 2021/SD/Patches/indexing.patch": {
      "key": "80d662a30a9e2041023104584863435444ee5e5ac68567904dc4d32acf56e6a1",
      "size": 5675
    },
    "archive/Fall 2021/SD/Patches/output-errors.patch": {
      "key": "2b05ff00b929858b0d6cca5b8d3245e7e4753090fbdeb4e1a6d7e0257abf809c",
      "size": 1643
    },
    "archive/Fall 2021/SD/README.md": {
      "key": "881f0709fd7bc9f691faee4be889ea1cb46b78fecf893aa8f9d2db2ebb84445d",
      "size": 2774
    },
    "archive/Fall 2021/SD/check_archived_inputs.py": {
      "key": "6de6a25168180e552bcf556d06563c155f1139f34c225bb527e04045fcaefdae",
      "size": 3617
    },
    "archive/Fall 2021/SD/check_coursework.py": {
      "key": "84f8dc1ca80069e73f78a49e588a7d82898bf98494227d103b5bc7a97ea64940",
      "size": 5841
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Client/Client.java": {
      "key": "2eb14fa350f5524ee9fbb72d2d6f2275cac7cd8989d1e061944b576dc8a56305",
      "size": 1548
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Client/client.png": {
      "key": "199033717c19d8e248ee9b029a32eea1975bd9352729b8685489504b193d8f93",
      "size": 63576
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/Alphabetizer.java": {
      "key": "c634cc170254ad015ce2c969da8b6d678909af769fe58f76c1cea3206820a10d",
      "size": 568
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/CircularShifter.java": {
      "key": "3ba212d343fb2d70a5511a63d3470a4e8602c2273a231c35ed034cfb2d66b74f",
      "size": 681
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/Input.java": {
      "key": "812648d96907ea808936a95d14298674b6f82fdd01d579a25c4b9da53133a360",
      "size": 218
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/MasterControl.java": {
      "key": "4e44ed3603b43feb66fdac7a636672550fb1e58ce6d86fcc7891a5cde9400630",
      "size": 463
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/Observer.java": {
      "key": "cb0b2721658e12cdc1641164c626de570ac12d06a48e298d821e8094c2a27ed8",
      "size": 65
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/Server.java": {
      "key": "e78adb7e8f6302987e1465e74af8e54d4e2ec67c2015c133ccf2e5de0a0dc246",
      "size": 2563
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/Subject.java": {
      "key": "02936d57780430c389b25903b760cc6089bab487095d793e029b16b195aa6237",
      "size": 394
    },
    "archive/Fall 2021/SD/final-assignment-student-mangesh-raut/Server/server.png": {
      "key": "50f8242843f35c979173eb97fb7ba9b472670e0fe4582f8f929b4ecd771b3aa9",
      "size": 397920
    },
    "archive/Fall 2021/SD/practice/MidtermPractice.java": {
      "key": "2c034195b79494159183d709bab1c144547c2cbbe8b468a0c30663d135281eae",
      "size": 1331
    },
    "archive/Fall 2021/SD/practice/ObserverCheck.java": {
      "key": "5723ba093ef6f889eb132b2f03e4e450d33034339f13cd0fed431e6019fa67cc",
      "size": 512
    },
    "archive/Fall 2021/SD/practice/PipeCheck.java": {
      "key": "9c1730f73716017337066b4a2335fc3ca78ac8f0f65019456e5681d5f092d230",
      "size": 332
    },
    "archive/Fall 2021/SD/practice/SessionCheck.java": {
      "key": "067073f1b047a496ac4273542137dedf3dc84101e81cd21e1f83a16ab86b6a50",
      "size": 1623
    },
    "archive/Fall 2021/SD/practice/TreeCheck.java": {
      "key": "3da87d22f145b284150654ff80ce9a919fde7a2554a9d5943de322b75356a575",
      "size": 1148
    },
    "archive/Fall 2021/SD/swing-check/README.md": {
      "key": "16d3b9db7d10e6e05d270c8da20edd9ead362b6fb0bbd6cdc1037de8f72a5322",
      "size": 3281
    },
    "archive/Fall 2021/SD/swing-check/SwingCheck.java": {
      "key": "086986fb14176d7b8bb82bb10510913d678b00c341bc3b4b6acd13438f233ee0",
      "size": 13954
    },
    "archive/Fall 2021/SD/swing-check/legacy.patch": {
      "key": "d694a3505ee16c260b22b30a1b025a7ec7bd4824bb2a4c92bf905f97bc419dfc",
      "size": 2292
    },
    "archive/Fall 2021/SD/swing-check/photo.patch": {
      "key": "a125fcdbadca94e983859f1f7d635634f832f46b153db87afe2703ab7f445365",
      "size": 1406
    },
    "archive/Fall 2021/SD/swing-check/verify.py": {
      "key": "a5e2cd02c07364677c61e66c1ace8d5949ef3f0b686278967b4c63901a3da3a3",
      "size": 5102
    },
    "archive/Fall 2021/verify.py": {
      "key": "d2d19779398a6b9735bdd91bd572e8b2116291ea63c03d7fea087dedbef16e8c",
      "size": 5919
    },
    "archive/LOCAL-CHECKS.md": {
      "key": "b9dfe8c57526bd69fdacff0400863de03c5db8f57d0e9aaf91f5fdd50b0fe048",
      "size": 17164
    },
    "archive/README.md": {
      "key": "1b52d220f1bea5a58a538b7e897036a7c8ccd18f01ac11ec27ba67385a2c1b6f",
      "size": 8934
    },
    "archive/SHA256SUMS": {
      "key": "1130b3a5295edad4eaa0e53377c95fbddc3628d6b7bf0eb47d2949091b9abbb5",
      "size": 689
    },
    "archive/Spring 2022/CS 501/COURSEWORK.md": {
      "key": "c85a15850322d89cdc35fa73689aeda4b08a2ce02ce054251a77913e40fa6111",
      "size": 9976
    },
    "archive/Spring 2022/CS 501/Final/Contact.java": {
      "key": "15fd5f2296f35f58fbd9e4ea1c56825c530b5b65ec5381d6a5204d943ee4d422",
      "size": 1336
    },
    "archive/Spring 2022/CS 501/Final/Digital.java": {
      "key": "65cb416d22f6e77edf988103c539c7ae2d70495c09160143a0fed179ea5db8dc",
      "size": 315
    },
    "archive/Spring 2022/CS 501/Final/Physical.java": {
      "key": "3364b31831adaf9527243bf69ab5e832bf756ff337411f86f18bb552d460b479",
      "size": 1455
    },
    "archive/Spring 2022/CS 501/Final/final.png": {
      "key": "c595dae6c702d9923c6f73e4daf6584623f5cf144ea0a7d638af4c530d8c6a8f",
      "size": 149850
    },
    "archive/Spring 2022/CS 501/Proj1Final/ExponentResults.txt": {
      "key": "09143d8a90420a58fc89744e3d6064ae2c259e4a772468731b7939c62903432b",
      "size": 1162
    },
    "archive/Spring 2022/CS 501/Proj1Final/ExponentTimings.java": {
      "key": "e2a8c660962609a8e3926e4c60249edf67ea3f80e12af69d4c2eb66ab9313922",
      "size": 6790
    },
    "archive/Spring 2022/CS 501/Proj1Final/readme.rtf": {
      "key": "dc3e14e44b33d93f22166ef61b703137d5d3a020569d262ec490a2753c5991be",
      "size": 1963,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/Customer.java": {
      "key": "50e528777296485a3c2ab4f071e4d7dda8b920c61727aaf8b97552c538b89838",
      "size": 802
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/Helper.java": {
      "key": "2dee22442b6a17d49380070c5387c3e4fef56f68adacce57bdd5888e8a4c014b",
      "size": 1621
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/Main.java": {
      "key": "0f213fe77cda5357e396cf2fed0ea25ae9eebe0c664fc06e4af4956e8ae040c6",
      "size": 9655
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/Statistic.java": {
      "key": "147aa8cb2b88b55198f742f0f2bf62170b82e49958c82f2809222a219875cc6a",
      "size": 419
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/WashCard.java": {
      "key": "efc0175543c500adbd9ebf67c87085600fabc0b36f9b1c42605ba6e49c501b49",
      "size": 659
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/WashType.java": {
      "key": "6ea579ef645e671f67c3b1616dbfc7b5ad286f63a805a99771bd330fc0ffdd2e",
      "size": 1157
    },
    "archive/Spring 2022/CS 501/Project2Final/Carwash/carwash.png": {
      "key": "fa30d36cd16e3c529172e0508741890c4c7135d643169206834232192cc3552a",
      "size": 252217
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Backup.java": {
      "key": "96bfe930f84865ab95d3d4c9cb84d35b901b3c802956004cf2aee27913dfa701",
      "size": 466
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Doubleroom.java": {
      "key": "eb21b47892833ae53243d7c396f690505c440fff14b54592adfd35af60b793cc",
      "size": 718
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Food.java": {
      "key": "9c87c0803bb7b68d515ea9bc232b7a731d75ac1150fce92bd1079873c6f6d1b5",
      "size": 491
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Hotel.java": {
      "key": "b2f0666a43c683cdab01e8b3bdf25dfc972e8f189a1388396bde4354c46b2afd",
      "size": 10400
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/HotelTester.java": {
      "key": "ab80a3db10e116013112862c9be07280cdec1206fa04a44b440746e54b3c1416",
      "size": 2878
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Is-Has Relation.png": {
      "key": "6820128275eca6430673e3e88701f24db1f40ea59be53ba760b15449249aa481",
      "size": 146247
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Project 2 Planning.docx": {
      "key": "e0d680ba4366c2b03f4986a35863238406c447d177833cc79decc147a0c625a0",
      "size": 938041,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/README.txt": {
      "key": "071337b9af4ea319da673cdf7ba0d4755156b148cff7f755e6e87da1d378a81b",
      "size": 1964
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/Singleroom.java": {
      "key": "bcb36c976dc6b139cb10f615aa9600339334bbdb3a65bf78c950f17102cec4b2",
      "size": 496
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/Backup.png": {
      "key": "ca66862711c760613bedb9860700f4ecc50363a89daa9948a092f18ca38fbc2f",
      "size": 28401
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/Doubleroom.png": {
      "key": "f705dd94e9404828caad076353b59292f7bad1976475b4a83dad00b3185abe77",
      "size": 90708
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/Food.png": {
      "key": "482885dffea0d2eeb6205d338b06e292572b37547cdd3627399f1c6d89235199",
      "size": 25455
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/Hotel.png": {
      "key": "1a719997ee8cac08a8cf3e9d94a8f9eb2ac48f15dbee25c93feb9afb3d91e763",
      "size": 45497
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/HotelTester.png": {
      "key": "d4cc91053a2e3f7d3061e636312b317f7b45ba8d6b2e14e32f5ec211086ce227",
      "size": 15001
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/Singleroom.png": {
      "key": "dad43024a560c83c7912428efd42d98af5187f7d94c42d68ba650dd087296ca2",
      "size": 42952
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/UML diagram of each class/holder.png": {
      "key": "7645c3d82afb895a588c3195e3473a6493674ab19353fbb113f7a3db05250b13",
      "size": 39091
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/finalUML.png": {
      "key": "ebb277c5028506190fb6155407cc524a128b21dc7b169b74348499f77b2f3285",
      "size": 263403
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/holder.java": {
      "key": "f3caae5a610b104028554c38039053b631bded6b744bd033d7ed72a0cac276ff",
      "size": 371
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2/multiple classes in a relationship.png": {
      "key": "95e2eb5d5313db69a800e4bee26d9047ffd32fcd6916bf8f9a2c00a3117c9671",
      "size": 61259
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/AdvancedHotelSimulation.java": {
      "key": "e0a6be6ad20671e3592d642915c3624d6c43072c9db82018dc81a25fbe3e75e0",
      "size": 1168
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Customer.java": {
      "key": "676873b9ddf36946c5075c42ff3757ed3261363e7f0e1cc6212eada0430d23fe",
      "size": 1716
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Helper.java": {
      "key": "5fc3ac018ab2b32797c051296891ae074ae353e760425ba9772abbcb23ff67f6",
      "size": 1663
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Main.java": {
      "key": "7d527d7309f4337dfa6df10a3d061773b747f4860736e209e1de2698fc8767b6",
      "size": 10447
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/Statistic.java": {
      "key": "a8f0518059e0ee3edc376e065decb0c199729648a3ad6a815542b3f620b7eb5a",
      "size": 461
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/WashCard.java": {
      "key": "44b01b93d5c6ae2913fcd4617b3369513973ed0eacdb3c6047caabe974dba7f2",
      "size": 701
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/carwash/WashType.java": {
      "key": "f1485edc0183e6c222be75801ac86434959bbcdade7a89d44a3a11e1ae7e12da",
      "size": 1199
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Backup.java": {
      "key": "167f213b0fb1a3ad982f6e9c865200e16ae43efae79b6e5bb9282e6d7e49d96a",
      "size": 506
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Doubleroom.java": {
      "key": "82bb9037026e732dc2ab7b6c05e57e828e63bcbac34b4448669836b454cb3447",
      "size": 766
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Food.java": {
      "key": "973da093af127077458f366bb90d72a3facd50ce87f627fd3e9279634c1e2470",
      "size": 531
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Hotel.java": {
      "key": "8bf4b22efaba438c48a97c9c17744c8dc9b4f818345d627e02a667ea732dfe1f",
      "size": 11031
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/HotelTester.java": {
      "key": "ef456ba5766f192e2d00d6b2cb9c703d2562f0aef5220681b6ebff93ff32e867",
      "size": 3266
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/Singleroom.java": {
      "key": "49aab2e6661ab3b8201f49d6bcf635220b2db2e1fbad16449ec88b080f804430",
      "size": 536
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation/hotel/holder.java": {
      "key": "cee7884be286faed280ec09bee29506e0d7c5ed455fc3f5d475e8ff83f8ff456",
      "size": 418
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/Customer.java": {
      "key": "5cd24d3da06c40d0c4fc695078b1ede90dd2630c3b9d67b5bd0720a7ec6f4de6",
      "size": 1716
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/Helper.java": {
      "key": "2dee22442b6a17d49380070c5387c3e4fef56f68adacce57bdd5888e8a4c014b",
      "size": 1621
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/Main.java": {
      "key": "4232af05559222585bede9d00a9e00839e483afe12d52e308a93a4ed2b892cc3",
      "size": 10497
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/Statistic.java": {
      "key": "147aa8cb2b88b55198f742f0f2bf62170b82e49958c82f2809222a219875cc6a",
      "size": 419
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/WashCard.java": {
      "key": "16acb2352397364e9107736bb812951d08f8932ed21e0ead66ecd184ee88da55",
      "size": 751
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/WashType.java": {
      "key": "22efaa422053fe489f62990cf884032822a739c76565a484517a2cd1de7f4ee3",
      "size": 1249
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Carwash/carwash.png": {
      "key": "fa30d36cd16e3c529172e0508741890c4c7135d643169206834232192cc3552a",
      "size": 252217
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/AdvancedHotelSimulation.java": {
      "key": "f5c7445db6e88f4e634b5f987640d49610598e2728b38202f7731056b2bb5399",
      "size": 1164
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Backup.java": {
      "key": "de2baf50260562c5b73f4aea0ec59ad960a577860687fe5db51c423e392ec288",
      "size": 558
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Doubleroom.java": {
      "key": "aaf1d9fa7f483ef18ad0a5da81ecafa59195b21149a565a10a2fe5816f7a177f",
      "size": 818
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Food.java": {
      "key": "39dc0b57e906df718815d7ac39896b99570a00ae4c1d078aa246ff83506a8095",
      "size": 583
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Hotel.java": {
      "key": "27a205e3bd332da3862bd11640d8f07616fe257c6cfa030793fbd0adc7844ee7",
      "size": 11083
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/HotelTester.java": {
      "key": "5a953464c4f39ea01e35f8e4980d6d228c9ae9a92421245edd53b2618dbd9c0c",
      "size": 3183
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Is-Has Relation.png": {
      "key": "6820128275eca6430673e3e88701f24db1f40ea59be53ba760b15449249aa481",
      "size": 146247
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Project 2 Planning.docx": {
      "key": "e0d680ba4366c2b03f4986a35863238406c447d177833cc79decc147a0c625a0",
      "size": 938041,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/README.txt": {
      "key": "071337b9af4ea319da673cdf7ba0d4755156b148cff7f755e6e87da1d378a81b",
      "size": 1964
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/Singleroom.java": {
      "key": "954c188d71bb6942a6201bbd76595c820ac318a57b597a60b798d2893d2dd3e4",
      "size": 588
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/Backup.png": {
      "key": "ca66862711c760613bedb9860700f4ecc50363a89daa9948a092f18ca38fbc2f",
      "size": 28401
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/Doubleroom.png": {
      "key": "f705dd94e9404828caad076353b59292f7bad1976475b4a83dad00b3185abe77",
      "size": 90708
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/Food.png": {
      "key": "482885dffea0d2eeb6205d338b06e292572b37547cdd3627399f1c6d89235199",
      "size": 25455
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/Hotel.png": {
      "key": "1a719997ee8cac08a8cf3e9d94a8f9eb2ac48f15dbee25c93feb9afb3d91e763",
      "size": 45497
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/HotelTester.png": {
      "key": "d4cc91053a2e3f7d3061e636312b317f7b45ba8d6b2e14e32f5ec211086ce227",
      "size": 15001
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/Singleroom.png": {
      "key": "dad43024a560c83c7912428efd42d98af5187f7d94c42d68ba650dd087296ca2",
      "size": 42952
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/UML diagram of each class/holder.png": {
      "key": "7645c3d82afb895a588c3195e3473a6493674ab19353fbb113f7a3db05250b13",
      "size": 39091
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/finalUML.png": {
      "key": "ebb277c5028506190fb6155407cc524a128b21dc7b169b74348499f77b2f3285",
      "size": 263403
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/holder.java": {
      "key": "34a2b0597897d6d75fddc8bdbf13d3ccb5e39efefe8b2838ae55bdc41aca42a1",
      "size": 470
    },
    "archive/Spring 2022/CS 501/Project2Final/Project2Final/Project2/multiple classes in a relationship.png": {
      "key": "95e2eb5d5313db69a800e4bee26d9047ffd32fcd6916bf8f9a2c00a3117c9671",
      "size": 61259
    },
    "archive/Spring 2022/CS 501/Project2Final/check_flows.py": {
      "key": "a0074b5d774689962d7e9d3fda89bcd265266ee4cb89ebd5e38c55bbd7f110ef",
      "size": 5449
    },
    "archive/Spring 2022/CS 501/README.md": {
      "key": "575af6c045c9bff64670727248f6c0023f0cbd653678f59b92dba3c883ed70fd",
      "size": 4999
    },
    "archive/Spring 2022/CS 501/Week0/Outline.docx": {
      "key": "c43f62efa4a5cb7421eda5b7431d1b12e5e756f3d9ec230d52dc03cd70c2dded",
      "size": 13090,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week0/Week 0 Assignment(1).docx": {
      "key": "a2dd2d1bc35c15e331c60031766ac3eaeb38029db50a273780e15229bb63c4f2",
      "size": 14774,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week0/practice.py": {
      "key": "9d29caf8c60c7bd6ba8181e65b189eb4446b2ba0b750b858c1477044fa818ba1",
      "size": 1704
    },
    "archive/Spring 2022/CS 501/Week1/1_student_lab1/Calorie.java": {
      "key": "65ffdcb1355d31ea6a9b961ff19068376fe523b9ac61d7dc3309de111a11adf9",
      "size": 1147
    },
    "archive/Spring 2022/CS 501/Week1/Week1Meet/Paint.java": {
      "key": "2b8037d408e2b164137993b0b3910d9e68e2a5239dc28f7ceda4b9b0ff59cab4",
      "size": 588
    },
    "archive/Spring 2022/CS 501/Week2/2_student_lab2/TestScoreStatistics.java": {
      "key": "1c15d3e57ff2fd44884b2f49ffdb47377c28d5c1cad15bb7338c31cd06e1c49d",
      "size": 956
    },
    "archive/Spring 2022/CS 501/Week2/Week2Lab.docx": {
      "key": "babf490721920f51a27df60ddc252d6116cfede567045140ab33436fb9b5cb19",
      "size": 27754,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week2/Week2Meet/Identity.java": {
      "key": "3adbbc052d475ea62b06fc49f1aa19fde3129168d8be6de7a7164034c5257462",
      "size": 744
    },
    "archive/Spring 2022/CS 501/Week2/Week2Meet/Week2Meet.docx": {
      "key": "f1a3f3e53a0ce2934cb235ece5f03c421820bf81c17a21e71f6a686d4043d36f",
      "size": 19214,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week2/Week2Meet_Template.docx": {
      "key": "5059b3ef96b3894268f6865dc836f703bd02fb5aba10d247f6657bc67314e092",
      "size": 19215,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week3/3_student_lab3/BinaryToDec.java": {
      "key": "6d1f0559611945b29983791736d5db433302ba2564b3a987130c583b4a6f4b81",
      "size": 476
    },
    "archive/Spring 2022/CS 501/Week3/3_student_lab3/BinarytoDecimalScanner.java": {
      "key": "ce86ac177e5657646c2865f7f318606a735621dc4d6f7978e66fb0a7cca1195a",
      "size": 1301
    },
    "archive/Spring 2022/CS 501/Week3/Week3Lab.docx": {
      "key": "aed8e6625097287dc94b04e2570bba178ff78020eb8925d23441117033b9a623",
      "size": 97962,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week3/Week3Meet/PaintTakeTwo.java": {
      "key": "57352a92026c76d5efcfba53dfdb5983d155bd3368fe1c62cf8c9a6cb267afb3",
      "size": 1304
    },
    "archive/Spring 2022/CS 501/Week3/Week3Meet/PuzzlePage.java": {
      "key": "3263828cc08d63bcdab60ff8f95bb0899e8422976f5d19b4ae55563a291412f3",
      "size": 618
    },
    "archive/Spring 2022/CS 501/Week3/Week3Meet/WordScramble.java": {
      "key": "4233ffc6c09e4ed0dfa49eae1d096f4bde5a6cc7cbbb634091d550fc55bea393",
      "size": 1579
    },
    "archive/Spring 2022/CS 501/Week3/Week3Meet_Template.docx": {
      "key": "9fc625792d5cdae351df1342d01bbb2e5f9cd73f71893c33e02444fed13dd99f",
      "size": 64505,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week4/4_student_lab4/Driver.java": {
      "key": "d5ba2fa295420d146e1180ce39d2cca4f23d10670faefbf34c7b2a20b1e054e1",
      "size": 2034
    },
    "archive/Spring 2022/CS 501/Week4/4_student_lab4/Ingredients.java": {
      "key": "6cf46c7c30ea5bfb8e6d879d1d9b50617277813197aee3147e6ba59854f05d07",
      "size": 656
    },
    "archive/Spring 2022/CS 501/Week4/Week4Lab.docx": {
      "key": "bb7d0b37129c0b083fa441e074ea89f69c91defb34bc388afb738ca73e00f74b",
      "size": 728600,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week4/Week4Meet.docx": {
      "key": "08beb616abaf7466943579067e2bed7d7af6783abd13c19e3dcefe5e95ccf315",
      "size": 72205,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week4/Week4Meet/Cafe.java": {
      "key": "139628ea0e5f970612bd9b6307b34f1442d01ae99aacebdbe78b0089e9c881f8",
      "size": 664
    },
    "archive/Spring 2022/CS 501/Week4/Week4Meet/TestPrep.java": {
      "key": "5d944de335ad2c640dd002b57489e511b641386f2b5e3cdf08de41a1cb91482a",
      "size": 2920
    },
    "archive/Spring 2022/CS 501/Week5/5_student_lab5/Bodega.java": {
      "key": "19f36de2a6832c5bd5e3f84908db480c0b62f77e0e320bbbd7ff4935984fbf0a",
      "size": 2465
    },
    "archive/Spring 2022/CS 501/Week5/5_student_lab5/BodegaTester.java": {
      "key": "4ad1755af39d13051a6fa7b7de811012f5af983457bec9fd9b96f00d437ea214",
      "size": 1764
    },
    "archive/Spring 2022/CS 501/Week5/5_student_lab5/Food.java": {
      "key": "eec6471a7dc808bf6b5ce6e7f92d88865bf17fb0cfa92ead0331fd37461d9c61",
      "size": 792
    },
    "archive/Spring 2022/CS 501/Week5/5_student_lab5/inventory.java": {
      "key": "0e302f6103fb3f2d1234a673e2f886c38c5a237b56eea673c9180cd426e652bc",
      "size": 101
    },
    "archive/Spring 2022/CS 501/Week5/Week5Lab.docx": {
      "key": "e445a15f831b53c4185387e47e352d2d5d6ea6d87cfd72828b8772b750ad4469",
      "size": 242818,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week5/Week5Meet/Fuelable.java": {
      "key": "72e3bec38507faf4a9d31c671335c0cb72906e2ea4a03329eaa65de1c3848752",
      "size": 127
    },
    "archive/Spring 2022/CS 501/Week5/Week5Meet/Pallet.java": {
      "key": "df25fbb74eecd6da15de83afc54bb847dda554260d6805ac491c96bd0a8a7095",
      "size": 1261
    },
    "archive/Spring 2022/CS 501/Week5/Week5Meet/Truck.java": {
      "key": "7b1dc7297ee0849e9fc358a81f43f35ec8255b9c81092143a7156d26408f0544",
      "size": 1836
    },
    "archive/Spring 2022/CS 501/Week5/Week5Meet/TruckTester.java": {
      "key": "36a8fb57b6ff3766b36f399c9d1538212ed3cac12afa9cacefb1acc453dd3ed3",
      "size": 1607
    },
    "archive/Spring 2022/CS 501/Week5/Week5Meet_Template.docx": {
      "key": "bf8cda99689ba43e89e5a2853aee6791177bfaea44d60f8234a1b2b652f2e5bb",
      "size": 23606,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week6/6_student_lab6/RandomArray.java": {
      "key": "e826b37930478e793223e7d8ff695bf37a1989f3eb7f8aa22dc2bca57ae37ba6",
      "size": 1762
    },
    "archive/Spring 2022/CS 501/Week6/6_student_lab6/RandomArrayTester.java": {
      "key": "7eea3def9e12929187664c10ad89ffa7adcf5a88b5910770ff97227c31f2e3b0",
      "size": 298
    },
    "archive/Spring 2022/CS 501/Week6/Week6Lab.docx": {
      "key": "d59d6422db203e05a01b4d9b73d5f7add916f8ba8aecf4adc145cc1512653551",
      "size": 237862,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week6/Week6Meet/Meeting6.java": {
      "key": "f4ca45c214f01a2b14d769d659aa5668135b19148b7a3d745c2b1c03a748e605",
      "size": 1503
    },
    "archive/Spring 2022/CS 501/Week6/Week6Meet_Template.docx": {
      "key": "c13fdf5299cf37ee0015d20527996f408473193ed673428aa44a4f6cb317f1fe",
      "size": 25048,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week7/7_student_lab7/Currency.java": {
      "key": "692e65746164d0004e69b2791d8883efecb50e3f71d878996a224e353ffdb56f",
      "size": 1902
    },
    "archive/Spring 2022/CS 501/Week7/7_student_lab7/MusicalInstruments.java": {
      "key": "6bda7e799a8f433a44c80ef00e5a306b9a4302940db987f397e267692066cdc5",
      "size": 560
    },
    "archive/Spring 2022/CS 501/Week7/7_student_lab7/SoundTesting.java": {
      "key": "30486792e4ef34ea403155ff867d0417c4661b995e37d09a87893313babdda68",
      "size": 355
    },
    "archive/Spring 2022/CS 501/Week7/Week7Lab.docx": {
      "key": "a469138125d55f57d4bab36093060bc36f58a096061c9adf1f8040f8ed4b281b",
      "size": 125152,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week7/Week7Meet/Meeting7.java": {
      "key": "08985a093c146d02dfd953c0bbd5704a94ef273ed557538e7e3d9635483b5e83",
      "size": 3398
    },
    "archive/Spring 2022/CS 501/Week7/Week7Meet_Template.docx": {
      "key": "3c0a93b7de05396324e5c502451f4350c79b94e281546cce10e861c9d38c9ab5",
      "size": 136351,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week8/8_student_lab8/Temp.java": {
      "key": "dbe4a8922a228eb621c560d79ea6ce4b3173da617cfdced923ac3ca0777fc38c",
      "size": 2155
    },
    "archive/Spring 2022/CS 501/Week8/Week8Lab.docx": {
      "key": "c29b146b0637e8cc34226025ea586f641d935285e5a0c37368ebd398bbe0e6f4",
      "size": 26779,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week8/Week8Meet/Meeting8.java": {
      "key": "6d6995689d0a4ee22465806b8616975ebd72ba7bfc857927f24a72c6af9e1f45",
      "size": 2463
    },
    "archive/Spring 2022/CS 501/Week8/Week8Meet_Template.docx": {
      "key": "2a89470d71004197d495ec2b19be11e5426c34b01d7104f0a6a86bb9b01ee99e",
      "size": 26142,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week9/9_student_lab9/CreateDoublyLinkedList.java": {
      "key": "cd11fedfd7f63b859d690ea07a8d3270d70cab8f72530c8735ff6b241011b4bd",
      "size": 2230
    },
    "archive/Spring 2022/CS 501/Week9/Week9Lab.docx": {
      "key": "7104c4f09b87c8a58c4f9754e494f71d710913960e377e727756d1c7048edb32",
      "size": 89704,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/Week9/Week9Meet/Meeting9.java": {
      "key": "e467019c7446aa4c3af3b6428934111fd1c84bfcfaa3943dc16d1967a2e3d54e",
      "size": 2362
    },
    "archive/Spring 2022/CS 501/Week9/Week9Meet_Template.docx": {
      "key": "6c3d227b573f57e796b240c0fd0287017f4f4de8b37ac612aff2073c45237ddd",
      "size": 25340,
      "pdf": true
    },
    "archive/Spring 2022/CS 501/check_archived_powers.py": {
      "key": "245852ae5636c61e1bdc40a187345bc29006687deb0bcb49a6e53d0322c90246",
      "size": 1583
    },
    "archive/Spring 2022/CS 501/check_course.py": {
      "key": "6eb05e2c5c510acd58e4a631f9f82b1d4792913d975920fa0ff7440d9f55cf89",
      "size": 8104
    },
    "archive/Spring 2022/CS 501/exponentTimings.java": {
      "key": "2a61862268e622fa61a7100f8074a2e7a00ab8233caec0d52fb13bf97a1364d5",
      "size": 1480
    },
    "archive/Spring 2022/CS 501/practice/LabPractice.java": {
      "key": "4926070fdef7b2f57e4f7db2030d84bbefc98b2127d7e661b28eef75ff9ef21a",
      "size": 7875
    },
    "archive/Spring 2022/CS 501/student_midterm/Driver.java": {
      "key": "d188535bc36d77eaccd289fb28dc4949c78a5aad6e6e42de7b33bff9b536d7a5",
      "size": 1442
    },
    "archive/Spring 2022/CS 501/student_midterm/Game.java": {
      "key": "50a422aa82fb2de5c2bcff01c28642493bce5e526dab9b8d7f99ace4fd518388",
      "size": 978
    },
    "archive/Spring 2022/CS 501/student_midterm/gamedriver.txt": {
      "key": "74e499b59c257953a1bca8e90edc167f1a9f6556a30418c3e774498ee7170c44",
      "size": 901
    },
    "archive/Spring 2022/CS 503/COURSEWORK.md": {
      "key": "df1551f13285ee9b04082a92ab417dd4a40fbd5b628157d683150116cb5752a5",
      "size": 9198
    },
    "archive/Spring 2022/CS 503/Final/Raut Mangesh.docx": {
      "key": "3a8050531a7f053a84466bb20848bb261e230b8f2aa071f4025028abf6ffe290",
      "size": 20051,
      "pdf": true
    },
    "archive/Spring 2022/CS 503/Final/signal_review.c": {
      "key": "90816373e7226a1858535da5e329ead34660fac628be4380c4cda9aebacc0b2d",
      "size": 1412
    },
    "archive/Spring 2022/CS 503/Final/thread0.c": {
      "key": "f01024fb38f08f4c957678a5c714d2975730efd8f1dc7357210e4dcee875e37e",
      "size": 1244
    },
    "archive/Spring 2022/CS 503/README.md": {
      "key": "930b5e9504305d7ac412410efcbdceeec6c44c4876812bcc166e52e5bfdd7609",
      "size": 3119
    },
    "archive/Spring 2022/CS 503/Week2/add.asm": {
      "key": "174ec624f7a979d38529d83cb0081b1e6ed52f949d5c7c6c27a8ef4a8746013a",
      "size": 512
    },
    "archive/Spring 2022/CS 503/Week2/check_mips.py": {
      "key": "34fdd6f07b3575a39ef82e4fc5866af01adcf08eb976b2fdbfad20d0af64d6e6",
      "size": 1079
    },
    "archive/Spring 2022/CS 503/Week2/countdown.asm": {
      "key": "c76024028bdbc0a24f94d645cf39a34bf6a4f50da6b3c0ccb0118366b2ce9902",
      "size": 415
    },
    "archive/Spring 2022/CS 503/Week2/nsum.asm": {
      "key": "58364654f179581afc003dfc026d0c1be065a0ce7b9552b04dd2269798ceb889",
      "size": 1338
    },
    "archive/Spring 2022/CS 503/Week2/student_HW2_Project_1  .docx": {
      "key": "31fa334d368fd7ee24cca1b035bbe215858b5bc831161d918181553344674cf6",
      "size": 2339767,
      "pdf": true
    },
    "archive/Spring 2022/CS 503/Week2/student_HW2_Project_1  /a.asm": {
      "key": "5bcc82e705ad0d192b74e5c49feda9ab7293b0fd9ce0166942ecb0edfd81e933",
      "size": 227
    },
    "archive/Spring 2022/CS 503/Week3/student-HW3-Project2/hw3.c": {
      "key": "1b02ca2277392eb124732351a04caf3669a2ceab8cbb6d30137db202aa1407cb",
      "size": 347
    },
    "archive/Spring 2022/CS 503/Week4/HW-4-Assignment-3-UNIX  .docx": {
      "key": "788265a4c71e80d2421ff48403e3238b3b1ae7b05b4fd87d6a8ab9d2852c3149",
      "size": 344113,
      "pdf": true
    },
    "archive/Spring 2022/CS 503/Week4/student-HW-4-Assignment-3-UNIX  /etox.c": {
      "key": "32f0a36da5e2db7199e6b9c5d349fde30eb647a63ca608a648beba69a413e073",
      "size": 633
    },
    "archive/Spring 2022/CS 503/Week5/data.txt": {
      "key": "22d1332cc6756112bcb68957dc0f3b63a5727c71f81f81fb0d6385cad62853cf",
      "size": 8
    },
    "archive/Spring 2022/CS 503/Week5/file": {
      "key": "bd8eba21fd16d36237ba8609ebd2c23a30c38598c675e432b3fc938f92732583",
      "size": 33985
    },
    "archive/Spring 2022/CS 503/Week5/file.c": {
      "key": "006ab1867c460e32b01932270548931323c25a5f5d4239659e1f2460a78f1349",
      "size": 1791
    },
    "archive/Spring 2022/CS 503/Week5/output.txt": {
      "key": "a948904f2f0f479b8f8197694b30184b0d2ed1c1cd2a1ec0fb85d299a192a447",
      "size": 12
    },
    "archive/Spring 2022/CS 503/Week6/student-HW-6-Project-5-Basic-Processes.docx": {
      "key": "a21dceac0669f7423e01240adbd8755d2c083cbb042e6264fd2ba0a3186294c2",
      "size": 19531,
      "pdf": true
    },
    "archive/Spring 2022/CS 503/Week6/student-HW-6-Project-5-Basic-Processes/chat.c": {
      "key": "97e0ee4e16208f9006955688e19c2cb29261fd99974a14396d2c9e3d999d6d6e",
      "size": 2044
    },
    "archive/Spring 2022/CS 503/Week7/HW-7-Project-6-Shell-Part-1-Solution.c": {
      "key": "751e2b630a2f0a98689d1c4d2adf1947494ff981e6e6a2dfa425d5c26e629d28",
      "size": 7081
    },
    "archive/Spring 2022/CS 503/Week7/shellex.c": {
      "key": "56b07fe1cf5f17cc32284f17af186b80699bba6636e47e53e221363b8b6afd2c",
      "size": 5744
    },
    "archive/Spring 2022/CS 503/Week8/shellex.c": {
      "key": "3c3ada0e5617e9425152a748c6359e9c73d8cec6cde483527d7c15b957c9a1f4",
      "size": 6299
    },
    "archive/Spring 2022/CS 503/Week9/Threads.c": {
      "key": "5d0fd74819f0b62e7d2b6f54e8f22795bb65e1098dd025e040c457d7870463cd",
      "size": 1211
    },
    "archive/Spring 2022/CS 503/Week9/project9.c": {
      "key": "9b1101b784ff3eaa173990c3d0ab850cb0bbc2bd776f439b2732c61ca67a74b6",
      "size": 2232
    },
    "archive/Spring 2022/CS 503/csapp.h": {
      "key": "eb6f8ca07458d6f0c60853013cf448194074000762c8ec4920be067437224039",
      "size": 727
    },
    "archive/Spring 2022/CS 503/practice/early.c": {
      "key": "758e7428a9ed38a9cb2c663aba15edca448d959bf7d848f7586316eff0666a66",
      "size": 336
    },
    "archive/Spring 2022/CS 503/practice/midterm.py": {
      "key": "9175d78aedbdef93fc2e0a0e5a3049d548c59200a12655ad15c579e0b1f682b5",
      "size": 1223
    },
    "archive/Spring 2022/CS 503/practice/shell-review.patch": {
      "key": "49a8c18c2fdb914a595eebb3c43cdfc7f198f9821ed47a8617d167d43bbd911a",
      "size": 8146
    },
    "archive/Spring 2022/CS 503/shell_args.h": {
      "key": "3fe058513cc306f5f55369712d5c1f9c912255e5c7ac1dff97bbab6a230d8ec2",
      "size": 1325
    },
    "archive/Spring 2022/CS 503/verify.py": {
      "key": "a90686c5c1872008d98127d8ad7772375008c086a27ea2b8700447e504ae5c3d",
      "size": 7600
    },
    "archive/Spring 2022/INFO 648/COURSEWORK.md": {
      "key": "e69f8c8d0a6550a064df856d76e5eccd4f1ba7cee022b3f975942df6c1550692",
      "size": 10515
    },
    "archive/Spring 2022/INFO 648/Course materials/INFO 648 Spring 2022 Syllabus 031822(1).docx": {
      "key": "4dbd9a15ee18e5d37917ce363afa421c578ff518bc0bce925c4a666a4c8e731e",
      "size": 97756,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Course materials/Reflective_Evaluation_Fall2021.docx": {
      "key": "41d06db3fffdb9b6c2e1fb68a5354860533de6782d84433dc5c567a91b431c3f",
      "size": 16788,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Course materials/Student paper example Program Evaluation Annotated Bibliography.docx": {
      "key": "49557845ba1a23d32fc8ac95584bf31649bf881c026a30101409c42b77ee3d71",
      "size": 18729,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Data review/ALLOCATIONS.md": {
      "key": "3eaa7b1aeeb7a3c469fa0efde63bba9f619335707a2db0333b7ca7efc988e41f",
      "size": 1759
    },
    "archive/Spring 2022/INFO 648/Data review/DATASET-REVIEW.html": {
      "key": "58e133d768435155331c0bc670e83b3376566054c94a963b5ed8a8b1e4183684",
      "size": 3285
    },
    "archive/Spring 2022/INFO 648/Data review/Data Sets Review short paper(1).docx": {
      "key": "8243c859f7e436a8541db75e9c8fbdec0cb41c9e4ee691c9931646837277ce5e",
      "size": 15659,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Data review/Dataset.docx": {
      "key": "ff05db748acc3b57e4a6617a3b52982396b43e92f6592219e8c59128d3077cce",
      "size": 16356,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Data review/Datasets Review Rubric template.docx": {
      "key": "f381de6f93439d9ccfcf1e5ec63bb2443c7b54056d8217e33e6c6b7e0379e666",
      "size": 13231,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Data review/Healthcare Data Set Review example #1.docx": {
      "key": "527c2d2d919045cfc9549263e1b056094d5a227a302805e412809acc7f1358a6",
      "size": 22243,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Data review/Healthcare Data Set Review example #2.docx": {
      "key": "6258641edd38d90c71d2c3fb98e12683beef341b947be594bab2219645e31ea1",
      "size": 17845,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Data review/allocations.csv": {
      "key": "20104646fe183441fe45c0ff574131147e1b57f60889229b18c85277c929d795",
      "size": 94695
    },
    "archive/Spring 2022/INFO 648/Data review/check_allocations.py": {
      "key": "77eedbee59ffb97b99f3cb3b1a2a92351c466786235d30dbf7ee494489f3f93e",
      "size": 2297
    },
    "archive/Spring 2022/INFO 648/Data review/weekly.csv": {
      "key": "a1076a8440a89be96b864b8bb5b36528eeb28d62cdc05d4ef05e151c6e72feb6",
      "size": 917
    },
    "archive/Spring 2022/INFO 648/Discussions/DB4.docx": {
      "key": "1c08d800126ed5377bc1e4c4244b9af6b748cd551acfa5b467ed116a8f0cdb88",
      "size": 14053,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Discussions/DISCUSSION-PRACTICE.md": {
      "key": "5d5fc6daaa9d068c994546c49147698cf4b181edc024d9059e970075fca2bd06",
      "size": 4279
    },
    "archive/Spring 2022/INFO 648/Discussions/Forum- DB#3 (Week 5) Safety, Quality & Value; EBM & Guidelines .docx": {
      "key": "d784774991f619d24e166c40c2aa9d8eb528f75962875ac120fe51e38c159f4f",
      "size": 18313,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Discussions/db-5.docx": {
      "key": "417e68856dfd7f4b51e8e2a6e51f51b58eed485b6ad9e4ad7849363e0cddbbfc",
      "size": 15693,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/Annotated Bibliography.docx": {
      "key": "e18943cf8598a3b06862ad12ae6288c9f30dee47efa8fb1eaf8d80fd1e291263",
      "size": 17685,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/Artificial Intelligence in Healthcare.docx": {
      "key": "c5855f8211c8270320f15f5894e5ec8ecb7436ae73d5613db9bd8827b3b54b63",
      "size": 36083,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/BIBLIOGRAPHY-SUPPLEMENT.md": {
      "key": "b0d46052aa6e0dd361555f82a91f10f72db532aa39b444a5deda048035c61209",
      "size": 1474
    },
    "archive/Spring 2022/INFO 648/Papers/Briefing Paper final.docx": {
      "key": "52d806cfa2363c3e9479123e2e2f8dfe77c9ade5c7eadc6ba8de9b944d1b5918",
      "size": 17584,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/Briefing Paper.docx": {
      "key": "4853bad6604f1446a417a20132ad2fd369f3bbd66653e97dd6f66c5e595fbce5",
      "size": 18998,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/CPT.docx": {
      "key": "986460d46e8886c3f796c7734c530d168e7f5b4062aaf408dacdeb3a77b8847c",
      "size": 46739,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/CPT.pptx": {
      "key": "a0baab553ff510573fe15531cff5ee45caf4715013f99944bc314223bd062c25",
      "size": 110834,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Papers/WRITING-SUPPLEMENT.html": {
      "key": "609949eb8d694d3a3e96aab610930f3b0b3bbe442fae53f3d578618ca08305cb",
      "size": 6365
    },
    "archive/Spring 2022/INFO 648/README.md": {
      "key": "ec79663e438055a7fa6bf4912e0dc161da0fcaae2bcdb1cac105613e220c0b4d",
      "size": 923
    },
    "archive/Spring 2022/INFO 648/Team work/Group project info 648.pptx": {
      "key": "608e37c0b04e1db8444c980064c4342ea4f06ef32c3435c44147ef93f93f849d",
      "size": 12833796,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Team work/INFO-648 Team Purple.docx": {
      "key": "5a962ca1e6fcef3cc6d4cc994dbb4259629f0a0024f8941d54270a5b83faf36c",
      "size": 13685,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Team work/Peer Assessment form INFO 648.md": {
      "key": "c5e435b4dda371f4531631b1b04929ff0040199a9b7de43dcb7b4c4153efb275",
      "size": 485
    },
    "archive/Spring 2022/INFO 648/Team work/Rehearsal.pptx": {
      "key": "6c1d498ffe615b4dcd0e2dbc164376f569a5f658c8b2f6423a160fc1b487ce11",
      "size": 9474723,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Team work/Rubric for team project.docx": {
      "key": "690d6bed8c820813842e52387010ac15a8bcf468705c31a3f126935d27be79bc",
      "size": 12941,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Team work/TEAM-SUPPLEMENT.md": {
      "key": "593b6c81eafad43d59eb686d6228f4269bd9eba08873dcf95cf397ae508cbe36",
      "size": 5081
    },
    "archive/Spring 2022/INFO 648/Team work/Team Project v3.docx": {
      "key": "a199fe44d2b95ec37b09f06c75607689e870c865d0fa6464cbce64508d597671",
      "size": 16809,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Team work/Tips for Working as a Team.docx": {
      "key": "d9997f5fd80a24bfb0790749ecbff0972adcadc4c8d1c9d8715e8446308150f0",
      "size": 13697,
      "pdf": true
    },
    "archive/Spring 2022/INFO 648/Team work/rehearsal.py": {
      "key": "f82f0849e08c8fb71601d5fa9d817215c1e186efe22e9ce6cdfa457f62668b0d",
      "size": 2457
    },
    "archive/Spring 2022/INFO 648/verify.py": {
      "key": "75aa9e47b91e76fd11ecd94195022759e83c9dae66c3be37034118ef3f57e6f5",
      "size": 5015
    },
    "archive/Spring 2022/README.md": {
      "key": "49b136514579271c9cd8fa51404e3e64c016313516e164c846347c12ecd2fb68",
      "size": 1518
    },
    "archive/Spring 2023/CS583/Automatic-results/auto-page1.png": {
      "key": "5312b49322d9ebc9eb0028726b0f807031d4585d148e63c1d54b1c05c2d23658",
      "size": 702031
    },
    "archive/Spring 2023/CS583/Automatic-results/auto-page2.png": {
      "key": "48896c85ebbd3a9921daee7c6fa7f605f6f0c1f090e91f1ac8bd5b96cd14dac6",
      "size": 2400818
    },
    "archive/Spring 2023/CS583/Automatic-results/corners1.csv": {
      "key": "48088c2abdc35d2915e6cb4bf8821869675c321b73b5d9af58dbfc45186dd35d",
      "size": 33
    },
    "archive/Spring 2023/CS583/Automatic-results/corners2.csv": {
      "key": "074dec4e74e25605752b7380329bf7bfd1e752c66b71f3a3bedf626452b08736",
      "size": 35
    },
    "archive/Spring 2023/CS583/COURSEWORK.md": {
      "key": "fcb9914cf496c86231bce1010579e8b2a29566c6e08c8b98b6f72f08c1180ee9",
      "size": 5974
    },
    "archive/Spring 2023/CS583/Final Project CV583/Automatic borders for Image 1.png": {
      "key": "42a3e51ca8ae53c3b3b0564dd8e0f67fa4316500d6a68d2149859ee7bcd4a23b",
      "size": 7148
    },
    "archive/Spring 2023/CS583/Final Project CV583/Automatic borders for Image 2.png": {
      "key": "fea95c2282420a1bd53abfb1c7c89402fead40afbe958b8f5913cff7dd73cca8",
      "size": 31221
    },
    "archive/Spring 2023/CS583/Final Project CV583/Detected Peaks for Image 1.png": {
      "key": "4bc5d1f01aa32b9d998af654e9ba533cae8ab295a3ee25cd7f2c18574481b7cf",
      "size": 56257
    },
    "archive/Spring 2023/CS583/Final Project CV583/Detected Peaks for Image 2.png": {
      "key": "40215517a70f3e4a9180e419db657e4b57eb16a5de8a844e72ad83183e078786",
      "size": 48038
    },
    "archive/Spring 2023/CS583/Final Project CV583/Edge Image 1.png": {
      "key": "3cb34bedd257536be3e304fbb3b48cf0f8c649d18cd9fd8a10bb7a072bbc97ff",
      "size": 171204
    },
    "archive/Spring 2023/CS583/Final Project CV583/Edge Image 2.png": {
      "key": "b38b98cbd920749660f0e0da48e4e1d7b448fa84676ef65f35eec0de83be8945",
      "size": 304782
    },
    "archive/Spring 2023/CS583/Final Project CV583/Hough Transform for Line Image 1.png": {
      "key": "fd1e646a16714e9c62f3a48378b81052dcc4e9ed9b69866d00040daf354f12b1",
      "size": 45786
    },
    "archive/Spring 2023/CS583/Final Project CV583/Hough Transform for Line Image 2.png": {
      "key": "9832189be80ac7e9a50c265fddb4d5fd8b896992720d4916fb60356952566a71",
      "size": 38610
    },
    "archive/Spring 2023/CS583/Final Project CV583/Manual borders for Image 1.png": {
      "key": "68f7f7c9d90baa6762f8219c33ef68e9a76a96a95c330c892dae17d7b1a75cf1",
      "size": 10000
    },
    "archive/Spring 2023/CS583/Final Project CV583/Manual borders for Image 2.png": {
      "key": "e62e01ff0bb8ed519cab7adcd44c5e2c56891971b6b04950e24637f4eee727ee",
      "size": 28436
    },
    "archive/Spring 2023/CS583/Final Project CV583/README.txt": {
      "key": "5c047bf2ec4bf309aca0d17b17cfa7b6344909fcd339a93d1d6c9ca0a415e5d8",
      "size": 2297
    },
    "archive/Spring 2023/CS583/Final Project CV583/Rectified Image 1.png": {
      "key": "8e10b3db72a177f6928af0f5e4879322ad003848d4e6b05e16d5b900c3cb7dad",
      "size": 293466
    },
    "archive/Spring 2023/CS583/Final Project CV583/Rectified Image 2.png": {
      "key": "3d89d3f9c7bdd0055126849d03327391fe5dc733c95d873dd9103495adaeb1c7",
      "size": 587315
    },
    "archive/Spring 2023/CS583/Final Project CV583/automatic_borders.py": {
      "key": "4d38a9f0e3cac24c141a2e7bbdc5b989bdeb0b62ddc9c1b7c47e1d17fba6f12a",
      "size": 8037
    },
    "archive/Spring 2023/CS583/Final Project CV583/check_geometry.py": {
      "key": "cdbcbaa85a1d021b37e7a7942c845b3991257d1af67d34543e237d90a4ede65b",
      "size": 3311
    },
    "archive/Spring 2023/CS583/Final Project CV583/finalproject.latex": {
      "key": "ac4045aeb06fc663fd7cd89f05ff3611f4f547faf84b13dacb66cd78c10d77a5",
      "size": 8563
    },
    "archive/Spring 2023/CS583/Final Project CV583/finalprojectimage1.m": {
      "key": "0fa3e0729bae79f99781e39aaee7bc1adca0578c0b778a63eae25b6a6bb2a91a",
      "size": 182
    },
    "archive/Spring 2023/CS583/Final Project CV583/finalprojectimage2.m": {
      "key": "0aba4df9c8ad272d713bb7ed1246315fb91233de8b875e14cb5726f03a1037d8",
      "size": 185
    },
    "archive/Spring 2023/CS583/Final Project CV583/input1.png": {
      "key": "54195d7ffe4b21d4549d3c5e244c0506acc81bb95786e44086d86bc597edc4d7",
      "size": 236045
    },
    "archive/Spring 2023/CS583/Final Project CV583/input2.png": {
      "key": "1ebc56c24b4042571f126726e78640b8055a300133506aa8c150c7813e12bb2f",
      "size": 864968
    },
    "archive/Spring 2023/CS583/Final Project CV583/rectifyPage.m": {
      "key": "97de4f5f3b6f223ba0a5cc468e3c5b3df3c94f1e25769a41d0ff947a3657520e",
      "size": 6772
    },
    "archive/Spring 2023/CS583/Guides/ASSESSMENTS.md": {
      "key": "e390a7ea0582163746ace69c0d50d0ef722799da3e59111123b86c30bf55a29c",
      "size": 2888
    },
    "archive/Spring 2023/CS583/Guides/FINAL.md": {
      "key": "593965af80eb405a418f72a0e69db82453853c02f0d236ec566869a7dc1fa8f3",
      "size": 9696
    },
    "archive/Spring 2023/CS583/Guides/HW1-3.md": {
      "key": "55f45c1a948a66554881292d8d70a6fdfa0a65a088f5884e44e425cbdf2b13e5",
      "size": 5246
    },
    "archive/Spring 2023/CS583/Guides/HW4-5.md": {
      "key": "9308638166c3c1dc7bc3ed899036f201335a29140e8a64764dd6b38ab8ff8304",
      "size": 7148
    },
    "archive/Spring 2023/CS583/HW1/Blue_Channel_Histogram.jpg": {
      "key": "d69524abab48f7896f5bbde169e3860d05b7ce8199afa36ab86133fea7c21253",
      "size": 45581
    },
    "archive/Spring 2023/CS583/HW1/Green_Channel_Histogram.jpg": {
      "key": "03de89da65ff9b6cbd4b53d667e9c5b68d11deadcdbd64a61805a2042a86fbef",
      "size": 45720
    },
    "archive/Spring 2023/CS583/HW1/HW1.tex": {
      "key": "65f594baf1549e5bf83d849e04eaa1c4e21ad4fdaa29226b7bf072fcf99439b4",
      "size": 10483
    },
    "archive/Spring 2023/CS583/HW1/Readme HW1.txt": {
      "key": "130b6d71c3c17e2dbc937cb3ba5479794579a3445871735f81d7b8f095e53913",
      "size": 1223
    },
    "archive/Spring 2023/CS583/HW1/Red_Channel_Histogram.jpg": {
      "key": "18880a87a553b52bca1c551849e32ad23192a6817e05c021be8f7afbe5df659e",
      "size": 45232
    },
    "archive/Spring 2023/CS583/HW1/binary_25_t.jpg": {
      "key": "5aa76427565ce53dababb6085e16b1a23eba3935670a46b339041adf28ab1c66",
      "size": 359524
    },
    "archive/Spring 2023/CS583/HW1/binary_50_t.jpg": {
      "key": "8b5e96451bc0993700305b4e79f3efef0fa014d5daa267a4c16727929fa17d49",
      "size": 342100
    },
    "archive/Spring 2023/CS583/HW1/binary_75_t.jpg": {
      "key": "1b0c56fa30643983eaf05b72c91c19d1cfa7a7ff40074a75fa5596d67ff1781a",
      "size": 243409
    },
    "archive/Spring 2023/CS583/HW1/gamma_0.2.jpg": {
      "key": "6f6e0b0371c00e4ead63a73aeb639561eaf0d218a19294e035636bfe6c48e2e7",
      "size": 280172
    },
    "archive/Spring 2023/CS583/HW1/gamma_1.jpg": {
      "key": "f6fa8e786a3c80793ca3c653f49eb61138711159d38a9c290ba9dcf275370a18",
      "size": 305537
    },
    "archive/Spring 2023/CS583/HW1/gamma_50.jpg": {
      "key": "d846bc2355c822d1f2d90e547b7d4e021f636e275ad308143a85055acda22aa8",
      "size": 110194
    },
    "archive/Spring 2023/CS583/HW1/grayscale histogram.jpg": {
      "key": "10cfadcf7e309dd8451f003e17b8770221ee8ab97b525203b27865ef226a67fb",
      "size": 52534
    },
    "archive/Spring 2023/CS583/HW1/grayscale.jpg": {
      "key": "7e1b986e1ae80675a8c1e66d582eed21128401d1ecc75e18bf00a0463a7648f2",
      "size": 270297
    },
    "archive/Spring 2023/CS583/HW1/hue_image.jpg": {
      "key": "08de1c26076055454648c2f195fa7d4d31f63aac598c9e4394bd35a10ba62645",
      "size": 300115
    },
    "archive/Spring 2023/CS583/HW1/hw1.m": {
      "key": "6026384bd58e76f0909004c1766ef6d5c16b5f22903be1ed8ed7b97588d1c17e",
      "size": 5013
    },
    "archive/Spring 2023/CS583/HW1/input_1.jpg": {
      "key": "42614c39cdc024b9daa97bc204e25d2a4ee573a080b69835a360a7db2d169f02",
      "size": 377309
    },
    "archive/Spring 2023/CS583/HW1/mappings.jpg": {
      "key": "e4927df47c07565bb1215d8ea6ec5598002283c67dbf6c15232a94bd6925d8cb",
      "size": 43781
    },
    "archive/Spring 2023/CS583/HW2/3X3 sigma-2.png": {
      "key": "b028029d0ec09554684213f94662ec60b47942e1ad735155af87c18bd4a65251",
      "size": 193120
    },
    "archive/Spring 2023/CS583/HW2/5X5 sigma-3.png": {
      "key": "4c5759d448c3fd9571c36cec84ff7790e3ca48926450515c4ee36def1d8d9d8c",
      "size": 152048
    },
    "archive/Spring 2023/CS583/HW2/7X7 sigma-4.png": {
      "key": "5aa3dfb3fdb5a5fd857d708d3354d97454bd74802b02ba3317492b3d24f14e78",
      "size": 127372
    },
    "archive/Spring 2023/CS583/HW2/9X9 sigma-1.png": {
      "key": "8e0aa59b30303ce362b78568efd759db27805f997edd443ea62f626f8863c32c",
      "size": 173883
    },
    "archive/Spring 2023/CS583/HW2/Gradient magnititude image.png": {
      "key": "13dc14cc178b8f4ba5b0428f91b965024acc1e7bbd2d2aa7f7be0544c3529fbc",
      "size": 1457434
    },
    "archive/Spring 2023/CS583/HW2/HW2.m": {
      "key": "7c7c2328762504acab663e37e84bf37ae2f539c0188751ebc7adfaba214b45cf",
      "size": 3674
    },
    "archive/Spring 2023/CS583/HW2/HW2.tex": {
      "key": "83502a9423af0746055030b2817d1f429a428c7fd105008681684f8352cb1899",
      "size": 16636
    },
    "archive/Spring 2023/CS583/HW2/Hysterisis edge image.png": {
      "key": "92fea707ebd0057c195487a0a93a261ae3d3aa9d79244fd5e79871f0d8582fd2",
      "size": 36730
    },
    "archive/Spring 2023/CS583/HW2/Readme HW2.txt": {
      "key": "1864760f770344c05adeb7e0aa513a97ec6eb53bbe4f84b43130b3137e18937d",
      "size": 780
    },
    "archive/Spring 2023/CS583/HW2/Smoothed image.png": {
      "key": "068c902d461246c674cb1c88bb0da20c60f2572baaaee30e755bba7d4b104d37",
      "size": 1038839
    },
    "archive/Spring 2023/CS583/HW2/circles1.gif": {
      "key": "46123f0953d72f4e311032162422c17d68fc91d36f3cb74ba01d45db58fc4033",
      "size": 236349
    },
    "archive/Spring 2023/CS583/HW2/hysteresis.png": {
      "key": "3114652ec33475b7ad035a6584d4eda1508db8022e94a95b088918386accb873",
      "size": 11396
    },
    "archive/Spring 2023/CS583/HW2/input_1_example.jpg": {
      "key": "bba90651d6057dd8cd41635afc01114b0fb59259d3983fdcdfb09f3213dad4c4",
      "size": 866870
    },
    "archive/Spring 2023/CS583/HW2/magnitude-filter.png": {
      "key": "bb5d4ea6162c5ac7948cad3fda74d47d35c8ef39ee9b7685186c85f79d29bcc9",
      "size": 54429
    },
    "archive/Spring 2023/CS583/HW2/magnitude.png": {
      "key": "b305f8f1739ce9e6348275d7969269b0621b18f24a0af26d36750cf84058cce2",
      "size": 56655
    },
    "archive/Spring 2023/CS583/HW2/nms_mag.png": {
      "key": "9db5b941e5dc37b609cc6e8468061548735edf9570e6eba8618abf99e24ba3f8",
      "size": 212680
    },
    "archive/Spring 2023/CS583/HW2/non-maximum suppression.png": {
      "key": "4dccbc526da3f4463537abfbfbb9322ffeaa904c839a1191c341993657db0994",
      "size": 931211
    },
    "archive/Spring 2023/CS583/HW2/original_grayscale_image.jpg": {
      "key": "386ede97e36955019ae15acf31f8b8c7b04a4d033cf301b131f6f7da95c4ec94",
      "size": 37380
    },
    "archive/Spring 2023/CS583/HW2/part1.png": {
      "key": "4df9b02c7a9d3e510cf4f3c3c0e8ee79c517034093e925eea8063e17a0a4e44c",
      "size": 75431
    },
    "archive/Spring 2023/CS583/HW2/part3.png": {
      "key": "885b73e6ae9a91c043bedd988fb23031bfdf2092017f777a3bfcd601e03556d4",
      "size": 45858
    },
    "archive/Spring 2023/CS583/HW2/x-filter.png": {
      "key": "9dd4248029fd6116b3efbae57ab2c9391816fb3d1be3abfa09c0692b889eb30c",
      "size": 46883
    },
    "archive/Spring 2023/CS583/HW2/x.png": {
      "key": "656a51e9527255524aff98f87b9b0e2743af12b9d2d7b0a2ae2a1f2aa9d5f9a8",
      "size": 40452
    },
    "archive/Spring 2023/CS583/HW2/y-filter.png": {
      "key": "185bb3cad1104ca3026da35504ea26fc6a1b194cfa99b7feced8708e148d01ba",
      "size": 46133
    },
    "archive/Spring 2023/CS583/HW2/y.png": {
      "key": "e984e1efbebd07050003409b0ccac6fdb0266a55e356945d2081a7bcdb09d8a3",
      "size": 39607
    },
    "archive/Spring 2023/CS583/HW3/Dectected circle.png": {
      "key": "63429c283d2da8a392e5d3bf4194c6450e1dd70344d01a6161cd09326d9c5f09",
      "size": 10533
    },
    "archive/Spring 2023/CS583/HW3/HW3.m": {
      "key": "69be62bc051110525df4c7fbae969c0004d0cfd2170a916428cbb5bba2e174cd",
      "size": 3877
    },
    "archive/Spring 2023/CS583/HW3/HW3.tex": {
      "key": "2ec79ef5c742cbca386252f277787af4c27a495f113f4415279ab659fc0ca253",
      "size": 11929
    },
    "archive/Spring 2023/CS583/HW3/Readme HW3.txt": {
      "key": "90e3277bdc8f4cbc11d9c79ba495e4afae118d1c530657043d7121d9c1f8bb77",
      "size": 1084
    },
    "archive/Spring 2023/CS583/HW3/check_circles.py": {
      "key": "8542cc3bc586c85114e4bcec0b91c6e0fb7d08c92703db9631847018a8af2a15",
      "size": 3557
    },
    "archive/Spring 2023/CS583/HW3/circles.gif": {
      "key": "46123f0953d72f4e311032162422c17d68fc91d36f3cb74ba01d45db58fc4033",
      "size": 236349
    },
    "archive/Spring 2023/CS583/HW3/line of part 3.png": {
      "key": "24b2426d6ee91988db43f3862bace1a0d4503d5ad571d223865ac58405f395b1",
      "size": 32947
    },
    "archive/Spring 2023/CS583/HW3/part2.png": {
      "key": "e1e2d269a6a8d8854725f23aad3571b74c5881d88652a47890d3e4fa825c725b",
      "size": 3614
    },
    "archive/Spring 2023/CS583/HW3/part3.png": {
      "key": "3f26bf6c386e3d8968f060b55685667a7455d76111e1a8d80348d46a9c05b71a",
      "size": 124971
    },
    "archive/Spring 2023/CS583/HW3/part4.png": {
      "key": "1e9184a6f9ec5aa81b972c5dbbeae69ec266450ff1fa0b4013e87bad8cc85392",
      "size": 17268
    },
    "archive/Spring 2023/CS583/HW3/part5.png": {
      "key": "c56052617a5349c0c7b9111e85c840a21b2e8a03135113606e89458a41f402c0",
      "size": 72572
    },
    "archive/Spring 2023/CS583/HW3/part6.png": {
      "key": "6a65f076217d88092685af73c93af489108242bc2be7fdccfcc01d0ba6a3fc2f",
      "size": 84070
    },
    "archive/Spring 2023/CS583/HW3/testMajorCircles.m": {
      "key": "7ef110de960a71387e7d97704e68e197309ebf6b5a289d5610ad9f24c0a1eb30",
      "size": 696
    },
    "archive/Spring 2023/CS583/HW4/HW4.m": {
      "key": "e88ac7b47919a06a42f0c78f05fdaa4e9693b11bd4bac073c7afe8181471263c",
      "size": 843
    },
    "archive/Spring 2023/CS583/HW4/HW4.tex": {
      "key": "a67b371ae110cda0c6fdc972c71072a638184ed75a2a216b0c3f27a45a9efe6d",
      "size": 8243
    },
    "archive/Spring 2023/CS583/HW4/ReadMe HW4.txt": {
      "key": "d648cc22a89dd83825291531fee3c92084436b2dcb2392c37e9e7ad3940225bb",
      "size": 497
    },
    "archive/Spring 2023/CS583/HW4/check_archive.py": {
      "key": "fec4ad08cb9520813dbf5d71bc46b52a7fd202a3db7c32cd5ba8a78012909519",
      "size": 1129
    },
    "archive/Spring 2023/CS583/HW4/computeEnergy.m": {
      "key": "e03df6abc340fc7f8a064859547eed72932d511d2ecb0bd212c216985aac345f",
      "size": 376
    },
    "archive/Spring 2023/CS583/HW4/energy.png": {
      "key": "419c55721291ae7ef01d6ccb68a1426bdca9ec87ebd72256b16bced55e136371",
      "size": 2181202
    },
    "archive/Spring 2023/CS583/HW4/image1 350 300.png": {
      "key": "5179e38ffad2fc589e2e1c7676afd75672c36db4e8d5d4aa6bc06b0e137ce092",
      "size": 436330
    },
    "archive/Spring 2023/CS583/HW4/image1 550 350.png": {
      "key": "e77499a440ddf41a99e88e0f5b170140b6359e6e609c0310a049bcb8efdd86ba",
      "size": 387734
    },
    "archive/Spring 2023/CS583/HW4/image2 350 300.png": {
      "key": "c0efd2980885af5a3229ab22ce450c5addc16c15b3d44beca201d5c5d8adaf2a",
      "size": 535865
    },
    "archive/Spring 2023/CS583/HW4/image2 550 350.png": {
      "key": "bbf88eb43ebb42156d36b4e164ed5862157bdc8033a291840aab19496c0a49c0",
      "size": 479453
    },
    "archive/Spring 2023/CS583/HW4/input_1.png": {
      "key": "35c54e7ae99beb8b71b3a4118315566ada4965e3fd56faeef3f7d1296aa49650",
      "size": 2277508
    },
    "archive/Spring 2023/CS583/HW4/input_2.png": {
      "key": "aaf4151285f9660222c15fc9eb451b47ca2904018f201554b65b839c94f8776f",
      "size": 1316297
    },
    "archive/Spring 2023/CS583/HW4/masks.png": {
      "key": "c39309ed4a381ab6d7e998dd694e16da2590c286e7b9898bc50d6b7f7c0845d6",
      "size": 100061
    },
    "archive/Spring 2023/CS583/HW4/optimalSeam.m": {
      "key": "ceecbd300e48e8274d39d6fa8bdaf3d118fb469f33f4fd2cf2193f5553b5118b",
      "size": 552
    },
    "archive/Spring 2023/CS583/HW4/removeSeam.m": {
      "key": "332bf871ff5c05b1dae449e17e8eb960919c977d7d15841ed466e92a39e421c3",
      "size": 559
    },
    "archive/Spring 2023/CS583/HW4/resizeSamples.m": {
      "key": "ad0959a22d740e41afcecc88a7d576fee805daa20d610cd14eaa8e346d327b7d",
      "size": 1015
    },
    "archive/Spring 2023/CS583/HW4/seam.png": {
      "key": "b4c390e5848eb5b5e36ad655d740bcb6ed4d91827508c938da80d63914a07892",
      "size": 1190265
    },
    "archive/Spring 2023/CS583/HW4/seamCarvingVideo.m": {
      "key": "e6cb788644f9a3f775548d4d11010e96e058f5625f43ee3d33ed74167a56cb56",
      "size": 2385
    },
    "archive/Spring 2023/CS583/HW4/testHW4.m": {
      "key": "4b5617f85a5b05a6ab7e6e1f5d81354214a0a78e9231531f3b4024b3a77cde0b",
      "size": 1725
    },
    "archive/Spring 2023/CS583/HW5/CarData/Evaluator.java": {
      "key": "556ab6568c09349b094aff7d44d2743f9158e5b1147636e289187a34a688e9b7",
      "size": 11212
    },
    "archive/Spring 2023/CS583/HW5/CarData/Evaluator_Scale.java": {
      "key": "a8049fdee9fd248238dd05480fbf441eb4d0f4eddd7f50af1ffb682d849c8943",
      "size": 12725
    },
    "archive/Spring 2023/CS583/HW5/CarData/README.txt": {
      "key": "acf92a8fc77be49900ef3c2731ad37016dde8d9ad6f012c08298da7edae7ecd7",
      "size": 6694
    },
    "archive/Spring 2023/CS583/HW5/CarData/grayscale_histograms.mat": {
      "key": "57174eeec8e00af0d9bc15d774818cc289de808bd377f1eb3c6db3709ab75c31",
      "size": 251583,
      "summary": {
        "title": "MATLAB variables",
        "text": "X   (1050, 256)   double\nY   (1050, 1)   double"
      }
    },
    "archive/Spring 2023/CS583/HW5/CarData/trueLocations.txt": {
      "key": "3b215a924abcb573e6623da31a23074b684fb01783ffdcc805a9ac6ab57d5578",
      "size": 2354
    },
    "archive/Spring 2023/CS583/HW5/CarData/trueLocations_Scale.txt": {
      "key": "dc9a074d0d6c2185c3fa3065276e04fb061eb641fda8ceed5e7c6016bdaed176",
      "size": 2138
    },
    "archive/Spring 2023/CS583/HW5/Gists.png": {
      "key": "a5bf9c1dc8d9a6bde4c4fbb3a8cda0c93075351992be20fc9b1b4f9d0cc45283",
      "size": 47241
    },
    "archive/Spring 2023/CS583/HW5/Grayscale Histogram.png": {
      "key": "c41dc03ba137c57dd1aa224d8206cbe8a38e4bdf4cf177ee532f53af49e8aad1",
      "size": 47393
    },
    "archive/Spring 2023/CS583/HW5/HW5.m": {
      "key": "c6ff1c734cec583977fa781a4f2ef7e18ca7d9680765ed423bdab1223dd100bb",
      "size": 2616
    },
    "archive/Spring 2023/CS583/HW5/HW5.tex": {
      "key": "3625db81986bc83cf0c202a237d385c1877c016bb4f984a894db570096cd788e",
      "size": 7141
    },
    "archive/Spring 2023/CS583/HW5/HW5ReadMe.txt": {
      "key": "188cbc5009578e00d08bb6477058aa68749227862b17a32f55e34fcd0fe43782",
      "size": 1169
    },
    "archive/Spring 2023/CS583/HW5/check_inputs.py": {
      "key": "c60282b22dcdb7aa2d0dd622af3fe63993b023338c24704a04e3596977fdbbef",
      "size": 4717
    },
    "archive/Spring 2023/CS583/HW5/evaluate_scenes.py": {
      "key": "3735baaad7fb3522f68db3f865b8d0cafc2a5a8fd4d6a19d1158fece6a1d4b6b",
      "size": 4155
    },
    "archive/Spring 2023/CS583/HW5/feature_vectors.mat": {
      "key": "68d0b6735f8586884ca30309852e4cc03a4bb6f65cf4da4a8d88312cf5cd3982",
      "size": 118522,
      "summary": {
        "title": "MATLAB variables",
        "text": "X   (1050, 256)   double"
      }
    },
    "archive/Spring 2023/CS583/HW5/labels.mat": {
      "key": "4e680ce6d65bc36776cd7c14602ea69cf43d5531a229fc8af0ac7cae5ebe09ae",
      "size": 188,
      "summary": {
        "title": "MATLAB variables",
        "text": "Y   (1050, 1)   double"
      }
    },
    "archive/Spring 2023/CS583/HW5/new graph.png": {
      "key": "3e8d27d857dbb9a565094c5b411b2f322412d9501aad3a74e73055c6a07f9fb5",
      "size": 74234
    },
    "archive/Spring 2023/CS583/HW5/theory.m": {
      "key": "b34f4346e768cca374a544bfbd9f1d96882fdb0a6492751918f3cd23b1bde4e6",
      "size": 3984
    },
    "archive/Spring 2023/CS583/Hough-results/auto-page1.png": {
      "key": "657e669e1cd8339a064528b1b19a3658ce66398062a69b07c10047236c8e1f90",
      "size": 692755
    },
    "archive/Spring 2023/CS583/Hough-results/auto-page2.png": {
      "key": "617da8e9b2f41a232b5c19368ae49e3c2749463537fd4eb50de531d61eb82d7d",
      "size": 2415903
    },
    "archive/Spring 2023/CS583/Hough-results/corners1.csv": {
      "key": "8ad835ecedec0cda62fc09830f247e44fc3968ceb805ab1de6edd61ec89cd663",
      "size": 155
    },
    "archive/Spring 2023/CS583/Hough-results/corners2.csv": {
      "key": "d72b608e839f11007b4644234e67a49ab20f72e7fdf118c1b604fdc4c12cb8b9",
      "size": 156
    },
    "archive/Spring 2023/CS583/MATLAB-results/Gradient.png": {
      "key": "86a0891b2df22a3ad15300e8d5d05ad6bfa3d9a67046162d6d4851fce2ec7969",
      "size": 40149
    },
    "archive/Spring 2023/CS583/MATLAB-results/Grayscale.png": {
      "key": "55909a812101f4237155c32bd1a064048817344a0f84ceeca645f44a79e8a179",
      "size": 40410
    },
    "archive/Spring 2023/CS583/MATLAB-results/page1.png": {
      "key": "00dcc09002ea199e8f6565054e77aaa5394cffd3a1cf61a23d31d4dbd23af6bd",
      "size": 739393
    },
    "archive/Spring 2023/CS583/MATLAB-results/page2.png": {
      "key": "73896c75fc96548ce93b1acf296fda565c348ffa9e91f6f73c536ab6849af802",
      "size": 2497103
    },
    "archive/Spring 2023/CS583/MATLAB-results/verification.txt": {
      "key": "7679e657eb5039fa1032050f07c9c0815880192397b9fa969c1f25305a59f313",
      "size": 1318
    },
    "archive/Spring 2023/CS583/Octave-results/page1.png": {
      "key": "b782aa550e85dfff560c4e09be8ea3b0a9f1c2e0d7025e6ef29fc4cb1252912a",
      "size": 735961
    },
    "archive/Spring 2023/CS583/Octave-results/page2.png": {
      "key": "74ba7a13e3a58c3573dc2bc5cd602d91ae2602661fab926f37ae5f919f94fe72",
      "size": 2488592
    },
    "archive/Spring 2023/CS583/Octave-results/verification.txt": {
      "key": "73b6a1cf3c9538dd7a76e74d045b0a1eb8cb4ecc0d9db7f434d4a34a9beab7b8",
      "size": 956
    },
    "archive/Spring 2023/CS583/README.md": {
      "key": "8e3a9ce453376a056ddd634698a9632be9d8574378f8128b2f43166d2fcb8063",
      "size": 4379
    },
    "archive/Spring 2023/CS583/build/HW1.pdf": {
      "key": "6fade1417603fcb333f622ec091207126c78916d73b355b9e3aabc654fca9441",
      "size": 2859660
    },
    "archive/Spring 2023/CS583/build/HW2.pdf": {
      "key": "77cdf526c910672167c6695ba23e94273aeb5a3bb49f13c4bc09268c8064b09b",
      "size": 4451221
    },
    "archive/Spring 2023/CS583/build/HW3.pdf": {
      "key": "b073a3c09bb1ec5a7119f8f914d1ce0d10436013563933c50b92689e294cdd65",
      "size": 254278
    },
    "archive/Spring 2023/CS583/build/HW4.pdf": {
      "key": "0cda8ee1964d58334c6aa127fe506a5c6d25ab510e0616a1963c1b7a0929cd92",
      "size": 3494084
    },
    "archive/Spring 2023/CS583/build/HW5.pdf": {
      "key": "f761d8b93b8d4de51ddca844590ac4e11c78f13337e46449eab8ce81e5add100",
      "size": 47447
    },
    "archive/Spring 2023/CS583/build/finalproject.pdf": {
      "key": "f9fc6b0d84b690365aac2c2a4df175cd9f97bede0413c0f1140c3724dc8aebdc",
      "size": 2450957
    },
    "archive/Spring 2023/CS583/build_reports.py": {
      "key": "bfdd953e11c3c901b28b2b839a35f119254f6385d72a4156e0b6f51c9fe9de7e",
      "size": 2239
    },
    "archive/Spring 2023/CS583/check_practice.py": {
      "key": "f5eb25500610af6f5f6bd91c81aa2ee2caaaf314f74a5097482d8ab401292d28",
      "size": 3219
    },
    "archive/Spring 2023/CS583/run-octave": {
      "key": "dc138c8911ebbad0db3c4634271ad65accf0f063765c8aac2f5a4d8eadb3ad14",
      "size": 827
    },
    "archive/Spring 2023/CS583/supplements/build.py": {
      "key": "f52f1b1e712c54d2ae14bec89876567e6c75c2d04d8973bbe9610a04f3f8d895",
      "size": 2991
    },
    "archive/Spring 2023/CS583/supplements/testPanels.m": {
      "key": "c7ea1f7d4672cade8f2dd4001f9b463c4d274a8f52307ce9d58f21af20c9f7df",
      "size": 1167
    },
    "archive/Spring 2023/CS583/supplements/worked.pdf": {
      "key": "8e363e9c1eb035cc720506dfc6c74ab518235b690b48e84e9f61e0c99585719a",
      "size": 11310760
    },
    "archive/Spring 2023/CS583/supplements/worked.tex": {
      "key": "88d2357bd2614b1319b5a9bf550cd8d0a2114741d01ad1e4f62e809c0b7e4190",
      "size": 5299
    },
    "archive/Spring 2023/CS583/verifyCourse.m": {
      "key": "1217b11f22ddf7a7187abfb4fdf03edcab25c47b311000139bfe5210be8ab9fa",
      "size": 5519
    },
    "archive/Spring 2023/CS583/verifyNative.m": {
      "key": "41cb5aca32959747594e46c6a8e14b766222a1b93ca992823da6f4bfdb521195",
      "size": 253
    },
    "archive/Spring 2023/README.md": {
      "key": "c31ceab8152580582ec3bd6d1a146f2b5f48ea756d3ce68a9012b315e3e7a732",
      "size": 5171
    },
    "archive/Summer 2022/CS521/COURSEWORK.md": {
      "key": "fc26e04c9126fa628d186ac022c479c2049902cf49643326c32c1993d029f702",
      "size": 22808
    },
    "archive/Summer 2022/CS521/Handouts/CS_521_Final_2022.tex": {
      "key": "a2fc9e461619f20af630dfd91d02596260a67f7d40f3a19a43fa13c4058cb96f",
      "size": 23614
    },
    "archive/Summer 2022/CS521/Handouts/CS_521_hw1_2022.tex": {
      "key": "39147d159db2461bdcbd7365beefab01c804b3e7bd0a9ac0fe84b9bf758f9360",
      "size": 2336
    },
    "archive/Summer 2022/CS521/Handouts/CS_521_hw2_2022.tex": {
      "key": "0aa00963f98bea322bbe6d05114837cbe7d0cdf9c2491e24ba4c960e06a5aa93",
      "size": 3343
    },
    "archive/Summer 2022/CS521/Handouts/CS_521_hw3_2022.tex": {
      "key": "9bbab6374e506d4ba74bfbde1ba7a92aec12f42bb4f6b66048c6f151315dfed0",
      "size": 18046
    },
    "archive/Summer 2022/CS521/Handouts/CS_521_hw4_2022.tex": {
      "key": "63758f8b34d8206f07723b9194ee18283144f4d52f1c9aa5cea0f9e1cd4bb923",
      "size": 22450
    },
    "archive/Summer 2022/CS521/HeavyHitters.java": {
      "key": "96727e5b3bd6cef4d716095a1c4839ef0036524b1fbff3c1140b17b4c051a7dd",
      "size": 1031
    },
    "archive/Summer 2022/CS521/MIDTERM-PRACTICE.md": {
      "key": "545258b1ff8e91e560c0eaa21c1ed13e23f03812e6eee4c1b7afa37cfd250feb",
      "size": 3221
    },
    "archive/Summer 2022/CS521/README.md": {
      "key": "c695b9723a47cc5fa79a443b7aa9238ef4206fdbe89d05caee7ffafd52db4c0b",
      "size": 1819
    },
    "archive/Summer 2022/CS521/build.py": {
      "key": "d0acdab0858fcdb385c968a5deb7174eb1813fa672e8483666b1fb70246e0a13",
      "size": 2550
    },
    "archive/Summer 2022/CS521/build/CS_521_Final_2022.pdf": {
      "key": "b66dee595ba03fc5cbd12067ff40e5110a9366a963a3e968ea16da6eae217a67",
      "size": 87827
    },
    "archive/Summer 2022/CS521/build/CS_521_hw1_2022.pdf": {
      "key": "09a4d9f6a726e9926909fb7906eeb8c3ff310cafc9c4f5ed8df6b3f14c16820d",
      "size": 28236
    },
    "archive/Summer 2022/CS521/build/CS_521_hw2_2022.pdf": {
      "key": "809f32e8327573baa9043eba1563bcc877774703b0fb3d3c47911293663919d7",
      "size": 30268
    },
    "archive/Summer 2022/CS521/build/CS_521_hw3_2022.pdf": {
      "key": "dbbf03a7d4fe579460cc9169a373e5784db1e230267e3afcaaa5847662ac3f7f",
      "size": 48812
    },
    "archive/Summer 2022/CS521/build/CS_521_hw4_2022.pdf": {
      "key": "0f22fe3176f47e6e0a830aabe1cbf48d03fab2dd75f40ba1980539cab43d1917",
      "size": 62036
    },
    "archive/Summer 2022/CS521/check_listings.py": {
      "key": "fef7d4fd64737b8383966859d8b83fa711dcbccae8236422f89ba2259bbb55a8",
      "size": 5204
    },
    "archive/Summer 2022/CS521/mat.h": {
      "key": "64176b9af018d42ff2ce860d77896eab8a4db20f68c481b98b9b14503a13efb0",
      "size": 754
    },
    "archive/Summer 2022/CS521/practice.py": {
      "key": "b52ab56e683878601fb20b7b90f79017c9ccead8f59851a4016acc3f5c4ef47c",
      "size": 7830
    },
    "archive/Summer 2022/CS521/verify.py": {
      "key": "21b5745f3822a4fe542bd30ad9cccc40a5d5523c247ef10e326be1cd5f785068",
      "size": 5357
    },
    "archive/Summer 2022/DSCI521/Assignment 1/module A/A1_module_A.ipynb": {
      "key": "d5fa808c8c3024f4caa422b7b680c37a394af2f5692e35553b048416501ba876",
      "size": 27221
    },
    "archive/Summer 2022/DSCI521/Assignment 1/module B/A1_module_B.ipynb": {
      "key": "54fe904483fcfad9c2103cc1f6f327665f5ccebab4a678fca395c86cf0997bb6",
      "size": 18876
    },
    "archive/Summer 2022/DSCI521/Assignment 1/module C/A1_module_C-completed.ipynb": {
      "key": "3b6a2fc30a05245bb9f133bcde9981cf5f6f3c8633505a16b577f26e6c93201e",
      "size": 13090
    },
    "archive/Summer 2022/DSCI521/Assignment 1/module C/A1_module_C.ipynb": {
      "key": "eba8a9ed094f43e1b44fbc99097ac1c0b438f9c830e3976db48b7ce26e89c458",
      "size": 13577
    },
    "archive/Summer 2022/DSCI521/Assignment 2/A2-module-A.ipynb": {
      "key": "c3b1d8d454427597fdf6ab9d167959b896c5a3647c8982683b0af3ff86a9d99b",
      "size": 60858
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/A2-module-A-completed.ipynb": {
      "key": "16a241f4c29363f0654a36b89ca3c5db7d6bbb2c8cd221594458cce54c59fdad",
      "size": 61353
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/A2-module-A.ipynb": {
      "key": "4eefbc4f8e8cd89f575ea3ef929bca2e04c988b475ee34fd32d247e5e39607d4",
      "size": 60885
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/check_counts.py": {
      "key": "ecc9b276ba45fedba47af53ddf4597ba5ba0d03b4ceef0032cfbd25c9ba75c74",
      "size": 3302
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A10-expected-output.png": {
      "key": "1474322e5f873fb1d5d1b8fe645b08935e58f93ce78a9e713eb3a6ba81bf01a0",
      "size": 85856
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A11-expected-output.png": {
      "key": "f5f86a3df879cf222c6a38d3738a409eb91c015ed8a622f780262e2980e8af4f",
      "size": 49659
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A12-expected-output.png": {
      "key": "5cc5202a729ecc742a255185e169762af180d223328ed71b3a352b5546190499",
      "size": 73950
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A14-expected-output.png": {
      "key": "866629ccc70716e97277f5b5c2e80073db67164df9fd9f461e35a0057086b689",
      "size": 47053
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A2-expected-output.png": {
      "key": "010011101819dcc566a6dbc26062da64c8edb3f8abf886851060424a0f956eab",
      "size": 6548
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A3-expected-output.png": {
      "key": "0871fce933bdab6380efcc305500c6c173323268dc1ca75fa68f660605260bc5",
      "size": 56414
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A5-expected-output.png": {
      "key": "b8fe59b9e7694c99a1a6663bd0d4fa833788f476716124a2eb0510e7f64d501f",
      "size": 6412
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A8-expected-output.png": {
      "key": "02ab0a7eddd9056f3085f0dc6c703a28aa692a852d7477a329b6a769e777a0ac",
      "size": 70907
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-A/img/A9-expected-output.png": {
      "key": "560fb203ccae3e3843b2ba8e3044ec7460b41920c2691b27561cd37ef4ce9c4b",
      "size": 46304
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/A2-module-B-completed.ipynb": {
      "key": "86feb8a32dd1934d61faa03f1150aede576d8051db35263825ab20902aa8d305",
      "size": 47847
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/A2-module-B.ipynb": {
      "key": "d6fb0665cc5c8762c5ca69170335e308d331ceb17386ff0e8847b146cf8fc629",
      "size": 46455
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/img/B11-expected-output.png": {
      "key": "2f5ac51cd2168bbcf6d492219caf467ad909b82e75d7ee0a9a7b5076d14018d3",
      "size": 10989
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/img/B13-expected-output.png": {
      "key": "3c0235c7609d85bf6be6c5c490f6d268218e47cdfce58fa9a0c197b9f4eae82e",
      "size": 41893
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/img/B18-expected-output.png": {
      "key": "e0e1a597d3dab7e02b5d1abed19a07eaa94194310e8b758bf005a90889182dbd",
      "size": 30683
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/img/B7-expected-output.png": {
      "key": "cb79fc22f826b33fae0f92834f5a9cbd9d18608d3fc5ca58134bd354f5f21f7d",
      "size": 27556
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/img/B8-expected-output.png": {
      "key": "6651baa81357aa2d320093c24202c76879190f4da71e898099039c9b54e54afe",
      "size": 9540
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-B/img/B9-expected-output.png": {
      "key": "8095e79b542162d39c2218c91bc3ce150cec0d654a19e3f77c6614ddc6c139fa",
      "size": 8203
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-C/A2-module-C-completed.ipynb": {
      "key": "9d5d62e65886ee914fc8cec01c1af15e1e9d3c0598cc7354f36548855ed3b741",
      "size": 24106
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-C/A2-module-C.ipynb": {
      "key": "d16722e24481af299ceafa7b656bb37dd78110fb4ece0fd0409a27ea1c5ef9bc",
      "size": 24482
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-C/img/c5-expected-output.png": {
      "key": "3e864aa734ed9149593b5a7c33a94ca5a7a3c207afe4ebaf40fd48da4e68938b",
      "size": 10692
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-D/A2-module-D-completed.ipynb": {
      "key": "f8886b17dbf2fa90e5b2c2fea340ca630a6ac6bcbf00ab0beca0d196a5b72600",
      "size": 20639
    },
    "archive/Summer 2022/DSCI521/Assignment 2/module-D/A2-module-D.ipynb": {
      "key": "bce51c7f4993d8e8d175a677655afa730a2a558c018bae9e421cb7637f1cc495",
      "size": 21273
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/A3_module_A-completed.ipynb": {
      "key": "4d35bd96d8decbf3a231bb621830dbd1faccb9bec31e16779a0757f829f7ea73",
      "size": 30337
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/A3_module_A.ipynb": {
      "key": "69461db19e764651778f224e54cc2463bd8342fd144db154a878ce719a8ae280",
      "size": 30290
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/img/A10-expected-output.png": {
      "key": "2d44f99a19c846651c8937fe94831e2c5b1955960971fa559ead9cad68aba669",
      "size": 26759
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/img/A2-expected-output.png": {
      "key": "8a8b1080b5e6f26bb99b48cd0b927ab77144bf3c01680d87e7ea06af1387fbd3",
      "size": 14961
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/img/A3-expected-output.png": {
      "key": "acbc2c4e15105695683b5f6b5968da699906cd5d2bc6366806fd8b06ac6a4362",
      "size": 19900
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/img/A5-expected-output.png": {
      "key": "0df3ca302a21d88ca391d52c06b949457cc8a64e69618d0673a8e62b1c561ec3",
      "size": 23375
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/img/A9-expected-output.png": {
      "key": "f96fa0e48b5b295d8ec5554fb8996b01d9b045de4345e22f7dd8536667525d85",
      "size": 21794
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module A/img/SVM_margin.png": {
      "key": "abd730a061c9e4b449129d1c9e06e9deb3e7e0255f164deb0f992de34f155b00",
      "size": 54692
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module B/A3_module_B-completed.ipynb": {
      "key": "cd097fcc139c239685b740149bfd73459c541ab3101f99953398bb6f8863253f",
      "size": 21213
    },
    "archive/Summer 2022/DSCI521/Assignment 3/module B/A3_module_B.ipynb": {
      "key": "f6381bf3beddddfeaed489355779f5b9a11964503fcedaef061986a0632959f6",
      "size": 20664
    },
    "archive/Summer 2022/DSCI521/Assignment 4/A4-module-A-answer-key.ipynb": {
      "key": "a7523232c7996f578b4c2e1ba52c49b59015ccc87afa4dcdc008f887bc6ba207",
      "size": 19414
    },
    "archive/Summer 2022/DSCI521/Assignment 4/A4-module-B-answer-key.ipynb": {
      "key": "e1bf8bec9810e5d9de046bc3dc5b6a5d4cf1073564ebcb0001c39a9f8162402d",
      "size": 24903
    },
    "archive/Summer 2022/DSCI521/Assignment 4/module-A/module-A-completed.ipynb": {
      "key": "69faa737fd0d9a2a1cecd7ec1db89357722a11ee982cee083bdb6b56a55a3934",
      "size": 21919
    },
    "archive/Summer 2022/DSCI521/Assignment 4/module-A/module-A.ipynb": {
      "key": "004c3c97cbe33f9b2612a587f409ff3a086075a3ceaaa6b826ef0e6810d4247a",
      "size": 17382
    },
    "archive/Summer 2022/DSCI521/Assignment 4/module-B/module-B-completed.ipynb": {
      "key": "431027eae563cc2786aca143e3f362bcf4f97f921ae1f2f746061b6132465013",
      "size": 20879
    },
    "archive/Summer 2022/DSCI521/Assignment 4/module-B/module-B-holdout.ipynb": {
      "key": "3e60db5d637ad8b4cee325e5aa6f8afbe5abd43cea014196526112ce17e1ebee",
      "size": 21497
    },
    "archive/Summer 2022/DSCI521/Assignment 4/module-B/module-B.ipynb": {
      "key": "1498c1ace676bf9213c06e803ed5d0d8e8b27ad54fd8501f3cb4e56c9417d1b1",
      "size": 16052
    },
    "archive/Summer 2022/DSCI521/COURSEWORK.md": {
      "key": "d2fce4f19e017216f17292015fba281a67314aeeb22561b9e168e6e93749ceae",
      "size": 4932
    },
    "archive/Summer 2022/DSCI521/DSCI511 - Term Project/DSCI511 Project.ipynb": {
      "key": "5306949c31079011d9b3d7dad4b926fdaa81e6b463bf6d833b00f068a6506ae2",
      "size": 26712
    },
    "archive/Summer 2022/DSCI521/DSCI511 - Term Project/README.txt": {
      "key": "5ffd25e79f61b5f1481659e1b907916a2dc1ff32b87bc5622f8e4f44909e21d9",
      "size": 11409
    },
    "archive/Summer 2022/DSCI521/DSCI511 - Term Project/Term Project Presentation.pptx": {
      "key": "d44ba64b8c767f9c97dbf7beb460c92bf04613c56b1dbe2eacd3bea233ab293f",
      "size": 2326338,
      "pdf": true
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/DSCI-521 Summer 2022 Emotion Detection From Text.pptx": {
      "key": "386413d3d820b4f44b796998ead3f2ba5dacf770d827cbf6f66606f7656ad269",
      "size": 11484391,
      "pdf": true
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/DSCI_521_Group_Project_2022.ipynb": {
      "key": "152367cd79d541e2d75713f2d7315ec983de560145839e25d35ccff35e390503",
      "size": 38777
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/Readme.txt": {
      "key": "a799ffd03c48ad847432a4a1e70aa9ea9159579cd98308fd78e8ded9dd2b411b",
      "size": 1587
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/check_emotion.py": {
      "key": "60efc2122621265a6f6bad0671576b71ce34e5dacd6315f79850e9120e85213f",
      "size": 3079
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/emotion_cleaner.py": {
      "key": "ad527bf4105aae3383ef54da52a23b3cd330a6eadcc8b231847f7c07afcdf099",
      "size": 2181
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/emotion_review.ipynb": {
      "key": "33cc756dbee6cadc7da9bad5ff8a5dc649f4623a2a09b309a17e3b86dffa8835",
      "size": 35115
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/grouped_emotions.py": {
      "key": "c7f6c6a62d958e0b8aa5b73358bfa5de6b92f99eeec8d8311ba1e5307169a20b",
      "size": 5075
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/project-1.ipynb": {
      "key": "770bfaf65c268d2327f0e868b1a2c2db753652d7385b30303f5e82f123a9a810",
      "size": 9131
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/DSCI_521_Project_Scoping_Kriti_Cynthia_Ansumana.ipynb": {
      "key": "919801faa7a1ef7fd0b3c3b25919bbb2d3a8d3a1fd99e14b4e7998a2e599584b",
      "size": 1118646
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/Phase_1_Report.ipynb": {
      "key": "b5ffb3adb54bd6d54a53d37361cc0cf5fc3e7be53c7d56e802066f3fa474029f",
      "size": 10898
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/data_exhibition.ipynb": {
      "key": "07c838b690efb832ce559018181b4226e5029f35d8000902186eb8d84d76e38d",
      "size": 9729
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/ca_missing.png": {
      "key": "8cc2008c4dfa84937c2ef052d155ec5d4dc787f467942101b4b18840aa04b131",
      "size": 25719
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/data.png": {
      "key": "b31a2ae716a6637b5160aa32d09ebab090e12225e00597c41426509bc492c1fe",
      "size": 27127
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/gender_dist.png": {
      "key": "2f1de749ee3ed6b9702339bb65927c8bb1fa9461a353c195770f5142a19f1c3f",
      "size": 26056
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/heart_disease_dist.png": {
      "key": "a78da9769da1f64d7da4e6b121695b383b6c46b68fa3f56c6aa4545a2783d98f",
      "size": 76560
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/sample_pop.png": {
      "key": "f440157c5927f7d9e32b92bb014c472cee34163755be9a2f16d4c1b333449f94",
      "size": 15045
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie-unpacked/Phase_1_report_Aviv_Hope_Joshua_Willie/img/thal_missing.png": {
      "key": "ffb958550178dd26d8c1884482e560b73c0dfd71c5cb2c97d62a0f091ac7889f",
      "size": 18776
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/Phase_1_Report.ipynb": {
      "key": "d72e2f2d518b4d48a8774e2060355ecebaa00588ff3fc87c8c494ca0ceb41c18",
      "size": 10911
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/data_exhibition.ipynb": {
      "key": "07c838b690efb832ce559018181b4226e5029f35d8000902186eb8d84d76e38d",
      "size": 9729
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/ca_missing.png": {
      "key": "8cc2008c4dfa84937c2ef052d155ec5d4dc787f467942101b4b18840aa04b131",
      "size": 25719
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/data.png": {
      "key": "b31a2ae716a6637b5160aa32d09ebab090e12225e00597c41426509bc492c1fe",
      "size": 27127
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/gender_dist.png": {
      "key": "2f1de749ee3ed6b9702339bb65927c8bb1fa9461a353c195770f5142a19f1c3f",
      "size": 26056
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/heart_disease_dist.png": {
      "key": "a78da9769da1f64d7da4e6b121695b383b6c46b68fa3f56c6aa4545a2783d98f",
      "size": 76560
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/sample_pop.png": {
      "key": "f440157c5927f7d9e32b92bb014c472cee34163755be9a2f16d4c1b333449f94",
      "size": 15045
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Phase_1_report_Aviv_Hope_Joshua_Willie/img/thal_missing.png": {
      "key": "ffb958550178dd26d8c1884482e560b73c0dfd71c5cb2c97d62a0f091ac7889f",
      "size": 18776
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/Project Scoping.ipynb": {
      "key": "46616332f8aafe883489d5eb912be4eb4a26b2ca44ca40a68a99397535f02537",
      "size": 8204
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project-1.ipynb": {
      "key": "dd9d26b350f60c862293bb20b0c01cea638b73b8691a9a13a5aa2e129cc84350",
      "size": 15184
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project-unpacked/project/ProjectScoping_&_EDA.ipynb": {
      "key": "e99442f44cabad85e3ecb0f11ed7704d2905f6cf941a5f3d19c70e813b12de29",
      "size": 10064
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project-unpacked/project/data/stroke.csv": {
      "key": "644d473b05d2797006bd94865e4f8bb057f0c721617911613c82c8fcfc707420",
      "size": 316971
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/project/ProjectScoping_&_EDA.ipynb": {
      "key": "e99442f44cabad85e3ecb0f11ed7704d2905f6cf941a5f3d19c70e813b12de29",
      "size": 10064
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/josh separate project/DSCI 521 Emotion Detection.pptx": {
      "key": "cb5cfd8d33497b37f5250fef26a2bd7e137fbf7bda7d8f9785ca770b9bd6705b",
      "size": 530111,
      "pdf": true
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/josh separate project/DSCI_521_Group_Project.ipynb": {
      "key": "2a4ccf3794ef58b0f7db12b0f0c5c77bba247811defbc995fd86dba5aa674684",
      "size": 35494
    },
    "archive/Summer 2022/DSCI521/DSCI_521_Group_Project/josh separate project/README.txt": {
      "key": "8669604b63e4d3d01b2a6996835c8c0d43eca76b1d2179d7ae63dd748f0f9d14",
      "size": 1846
    },
    "archive/Summer 2022/DSCI521/Guides/ANSWERS.md": {
      "key": "008fb4352bc9c3d26e99914b244bc2d7d31312eb1585a881cb4285cf93fb56cd",
      "size": 5302
    },
    "archive/Summer 2022/DSCI521/Guides/ASSESSMENTS.md": {
      "key": "22d7a5405e1e5f6d391f010cb8a4d96217e2d523cb7b7f6d1c63475e4575c6b9",
      "size": 2765
    },
    "archive/Summer 2022/DSCI521/Guides/PROJECT-REVIEW.md": {
      "key": "4d956f0f076abcb324f5e1d5643818f968a00b5e51e16bcb3eeb4c7fbdc88128",
      "size": 8752
    },
    "archive/Summer 2022/DSCI521/Guides/REFERENCE.md": {
      "key": "cbfaf8e81614d83f8d12910a88f63d82041c6325b16392689c4b0ce9704a19e8",
      "size": 1572
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-01-cell-11.png": {
      "key": "9cb90ed72798b1f1adb3342f293e2ea1186219833f0e6c5a65585331e2d47f8e",
      "size": 14611
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-02-cell-16.png": {
      "key": "6cb14e1d8ef0cb9b3d8cc3f8614376a86a0f4cdd980c9c2e0b9f562af41d9e79",
      "size": 81870
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-03-cell-33.png": {
      "key": "748e6a8010fb5892d33488eedc5ab26fb715ed1d0334bd268e1fbbd14123dc4c",
      "size": 16707
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-04-cell-47.png": {
      "key": "51b41d87c3ae17002e77a89d705d4711c8d9067d98b8b6d63ec7ff88fdd6bd0e",
      "size": 109040
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-05-cell-52.png": {
      "key": "a149f86a24f72e8835954090e642afa5b9f066a80c17dc6a9fab71f7f4005cbf",
      "size": 75186
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-06-cell-58.png": {
      "key": "602c396532ba36c21a106929568c5f83fbaac404308a9e4ce0b39cc1fba6b367",
      "size": 132893
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-07-cell-63.png": {
      "key": "994e9586c64eccbf4bf1537d483c61848160843f133a6e17a5503e228d41f26f",
      "size": 75757
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-08-cell-66.png": {
      "key": "014a103e8fe5fb7d2be72be127b5b5ec43aac16a2a68c4541590362c2aed082d",
      "size": 120564
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2A-09-cell-77.png": {
      "key": "bcaa4c065381a97f312e3f336c3d7109b15ffdfbc04659061c9760face373ab9",
      "size": 66121
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2B-01-cell-30.png": {
      "key": "43c7bfdaddd363262fc70b8ca10058eb5d2ddf780d5f1d99e3075f3ebee7844e",
      "size": 47336
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2B-02-cell-35.png": {
      "key": "024bbe64e23cf19ef45e9abd3db18c9142837a103e352db777b55c3fbfcba90b",
      "size": 13745
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2B-03-cell-38.png": {
      "key": "f845b39fb0a8d1849d7e39f5e19b2be92f164009d23101b4d6eaedc27f48ab2b",
      "size": 12865
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2B-04-cell-47.png": {
      "key": "555d74c740f3b67e9f527b37653d7a9943381138d9d3933ccbf12c1b2b06e4cc",
      "size": 22200
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2B-05-cell-57.png": {
      "key": "3430b5ca5d7edee18859a63957cad38a3c250ee556447c67693380d607ac196c",
      "size": 62467
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2B-06-cell-78.png": {
      "key": "87411128f1aa1180cda5b6ac2a55727fdac8bb47c1eb42c6f6fc256303a5e5e2",
      "size": 72024
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/2C-01-cell-26.png": {
      "key": "b1ad99b4a487c3eb9a97d50691dacfce1fb558e48ad749fb0d766734eff1ebdf",
      "size": 21330
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/3A-01-cell-13.png": {
      "key": "9ad95bfeebb9fe70cc062cc4a0e6f9d0966821e0171ef4c5be03b609b22110ab",
      "size": 23620
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/3A-02-cell-18.png": {
      "key": "5d43c56398236beb22715215b6663b335ff7ccc3c713a20e62ef3c1e4d4b3e84",
      "size": 32128
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/3A-03-cell-27.png": {
      "key": "c975321224d73aed5e7757f4e932ef49f95e7fb40af7b2eb820037e24ff8713b",
      "size": 39796
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/3A-04-cell-42.png": {
      "key": "468077f6b33b7ae7ae889044ac74ab8647301889f13b7490bb33073d7cb16988",
      "size": 35073
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/3A-05-cell-49.png": {
      "key": "fd1e7eab32b30a7746d7d414aa1f805c53abc8261932ba728e4cdf8cc04f6a7f",
      "size": 48703
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/4A-01-cell-10.png": {
      "key": "9b8927b45ca48e73385b9369c09e1adff12c08a03603c0f21ea26a14608f7d9c",
      "size": 1875
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/4A-02-cell-15.png": {
      "key": "72644bff0a805358e984a1c255e10c9c7198c26adba84263767f668ac1493eef",
      "size": 2322
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/4A-03-cell-15.png": {
      "key": "3dd27053188be096de9cc86d8db4e172ccd78b9be2737a3eba6ae5c430c3a364",
      "size": 2522
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/4A-04-cell-15.png": {
      "key": "11cbab2ce3f8086857de0095b8eae22093e0fc2749abd72d50402717dec6ca71",
      "size": 2630
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-01-cell-9.png": {
      "key": "621ca7fd1c311bd41fecb2bdcd8883322e9fa671c84647ed5a204e41e0cbc9ab",
      "size": 19969
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-02-cell-13.png": {
      "key": "da9a22bd1a76569e560cde2b1408e8aa5e7bab818d88316fa170cedf4a3475a1",
      "size": 16932
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-03-cell-17.png": {
      "key": "a97704a71a1df3aa671fa70d579bd452c912eb7fb74b5546aa1ec2d018802c00",
      "size": 12590
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-04-cell-18.png": {
      "key": "51a891d984bce97c9fcd8c995c3549bc4c5fb1f2d724ff0d923b85e08fc0531e",
      "size": 16194
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-05-cell-19.png": {
      "key": "b0effd36ff739ac6d3b00660454690533022da67ad7f50b1ce6c0e7981980724",
      "size": 50409
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-06-cell-26.png": {
      "key": "107cc0cbf65c6d22cf71c3035b23e6d7857066bdb8834db778f3cb272cca77d4",
      "size": 22187
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-07-cell-53.png": {
      "key": "e80b1aa3ebab46a173855557a831c6e9ee395400665275dc6af1c51a6e3a30f4",
      "size": 19111
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-08-cell-55.png": {
      "key": "9fc08796990bafd84339ef892c690d20083d546a695a0e69bd857a6b6f5af1f0",
      "size": 39736
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-09-cell-56.png": {
      "key": "5a1a6bdaf5f5f4a66ba00b70e81efb65ccb60dcc87b9f17f716484732dc06d2b",
      "size": 43116
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-10-cell-57.png": {
      "key": "d884fd98af13bf9f0e1c3abf9998e42817f26563547dea00fc5dff8f3b2c0a16",
      "size": 39576
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-11-cell-59.png": {
      "key": "6e6e65e78ed968bc37ac98ba0a324c9af7526fb167327e0a78913562b2752832",
      "size": 18567
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-12-cell-61.png": {
      "key": "e0f70cf465aba7e7944c73d48126352e5abcf782e388a6a025c8985d6289e5c2",
      "size": 752271
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-13-cell-62.png": {
      "key": "7f166b7684d9225cfebeb7f634349b868db0e8ad891ecfd35e25772ceebba216",
      "size": 757298
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/Emotion-14-cell-63.png": {
      "key": "38ffe76dfd293683f2b28d1592d2e058be00815dcad09cfba2b9169e60265481",
      "size": 740871
    },
    "archive/Summer 2022/DSCI521/Matplotlib-figures/index.html": {
      "key": "1193565fb1c79fb66cbaf94c0fe0d1a4a1dc9c093998a65d1895e83df887a4d8",
      "size": 9856
    },
    "archive/Summer 2022/DSCI521/README.md": {
      "key": "8ef1cdaeeab1e0f93d4c1b49891a8cd2c8ed53786c2a2c9581e05a05705a4a83",
      "size": 6738
    },
    "archive/Summer 2022/DSCI521/assignment-requirements.txt": {
      "key": "31b50aab693b964384ef7aeaba4366aa49299e5e9f70eb6eb270f819982ab27a",
      "size": 154
    },
    "archive/Summer 2022/DSCI521/check_answers.py": {
      "key": "1ff7a4368e8ab35551736ba82f15766433a1d9ed616427f58b805d466a68ec13",
      "size": 3479
    },
    "archive/Summer 2022/DSCI521/check_reference.py": {
      "key": "1c7a4e14422f099ffe73684ac2bab7ccde2353760b0a8c537fcf0e18fc349132",
      "size": 2238
    },
    "archive/Summer 2022/DSCI521/emotion-requirements.txt": {
      "key": "89a228ffba059c638289a6c917612dc1f50800c0d12f38f0390d47d6b71585de",
      "size": 133
    },
    "archive/Summer 2022/DSCI521/practice_assessments.py": {
      "key": "7a239ce6eb9895af7187bce8664a661d8187e1bd9e0f56d6a3882ef0b434b647",
      "size": 3023
    },
    "archive/Summer 2022/README.md": {
      "key": "ba28df9e3eb3825977e2d8970a3399aa9736cde961c665fd92b4017315a19984",
      "size": 960
    },
    "archive/Tools/check_notebooks.py": {
      "key": "2593d5751623787ad35f3671d46ec29f2926d45444d5813e76824c0aeb19448b",
      "size": 3296
    },
    "archive/Tools/check_quarters.py": {
      "key": "9e1419f52cccf4fd66c24c18c5f27a48dddbfa54ac8a90487f55d5edbf8b6142",
      "size": 7111
    },
    "archive/Tools/render_course_figures.py": {
      "key": "f34bdb63c820bebdfa38f82fbc6d9c220819551e8fc37eeaae6b4c55e1bc1833",
      "size": 4184
    },
    "archive/Tools/requirements-coursework.txt": {
      "key": "eece02c0c8d9499582c4fefda634f736ca1135ca8aba4186dfda376c74ddaf2c",
      "size": 236
    },
    "archive/Winter 2022/CS 502/COURSEWORK.md": {
      "key": "b24f5addb2df3458873b0bf653e701ae7bab52a151c137df7ca349d5f8093cdc",
      "size": 7702
    },
    "archive/Winter 2022/CS 502/Check.java": {
      "key": "bbf2ea52485b6a9d5c4542ba3d175b0df024547582d04f717fa346982b6b204b",
      "size": 2196
    },
    "archive/Winter 2022/CS 502/LargeSort.java": {
      "key": "2ab7b7de483c84d3ba9c0f63dfc6f83a73c57f61f6a0b0f76a8590ac5ee74ebd",
      "size": 569
    },
    "archive/Winter 2022/CS 502/Papers/502 research paper 1.pdf": {
      "key": "0e1f28823fd9c412a4ccb72d30e745a8a670d1cccdff6fbfa4f64a544bbe1f1d",
      "size": 405087
    },
    "archive/Winter 2022/CS 502/Papers/502 research paper 2.pdf": {
      "key": "c5817c6c3525e39a2e6800ffe21d5bcd5fb9eba302ea5187687fc6f343d990af",
      "size": 1289018
    },
    "archive/Winter 2022/CS 502/README.md": {
      "key": "8aa037ad1ecc50970cd1d0a264f28d13d5a6cd43a97c2f9f2b6f71c18384d072",
      "size": 2157
    },
    "archive/Winter 2022/CS 502/practice/Practice.java": {
      "key": "e6e29b13e47b24ce7c5b61cdfc4a702451bec70c470fc56ed898116526547967",
      "size": 3512
    },
    "archive/Winter 2022/CS 502/practice/README.md": {
      "key": "e0172f8bacbcb5af9fae5bfcc4455bacd412642cc3392d8d2073d72e29b07ba3",
      "size": 3691
    },
    "archive/Winter 2022/CS 502/student_homework10/Heap.java": {
      "key": "82a4d59ecf8b8ff7c695cbc18e6de7812005fffd190666578493616ea8b2abc5",
      "size": 2913
    },
    "archive/Winter 2022/CS 502/student_homework10/heapSort.java": {
      "key": "5b815580c276387d6dbab1c187e9aa4d1d4d28d7acbb763d85a9fc151d7b41f8",
      "size": 3255
    },
    "archive/Winter 2022/CS 502/student_homework10/results.xlsx": {
      "key": "88ce7d4983faf4513b42b5450b550895311c185d3d59b2a50b1b53b2fb30739f",
      "size": 6204,
      "pdf": true
    },
    "archive/Winter 2022/CS 502/student_homework3/question1.txt": {
      "key": "3a24608e9f7bcdae81ab04b30e040ce59f9dd21652cee929fd7a77218a2a2849",
      "size": 706
    },
    "archive/Winter 2022/CS 502/student_homework3/question2.txt": {
      "key": "185b4855a3179e1bf0623b1ea2e627057893f7e03a974e21b9b3276232d4af2c",
      "size": 694
    },
    "archive/Winter 2022/CS 502/student_homework3/question3.txt": {
      "key": "da6e1a2cd030731ef5646b314f23db2c9d76b0104150d0b0239648ef0cf742f9",
      "size": 593
    },
    "archive/Winter 2022/CS 502/student_homework3/question4.txt": {
      "key": "45eaf86256803e43c159113a85ce930dbd6de0a4cd05514acc9ab2279009b0fe",
      "size": 718
    },
    "archive/Winter 2022/CS 502/student_homework4/question1.txt": {
      "key": "11ac263f8a3fb5271f7d879633bf6cc7f53b6b2189745d4612b1cf33ab0f3c9d",
      "size": 904
    },
    "archive/Winter 2022/CS 502/student_homework4/question2.txt": {
      "key": "48df2c98877d1d3de83951c6afce4bea059a142bb53c9ec0e832b6286521bd91",
      "size": 1015
    },
    "archive/Winter 2022/CS 502/student_homework4/question3.txt": {
      "key": "7374ce296946b9bd7f676f607181a9774f292df7b36ef8410bd59c3aab670790",
      "size": 86
    },
    "archive/Winter 2022/CS 502/student_homework4/question4.txt": {
      "key": "7dffeeea170ea8a8ea29bbf6329da939858276e997ade3ae703a52db8e70b47e",
      "size": 1441
    },
    "archive/Winter 2022/CS 502/student_homework5/exponentTimings.java": {
      "key": "acc60ff710c1ddd12c05b09e7b01e6a81a7e79e1133f5b6da026c8aadd7143bd",
      "size": 3966
    },
    "archive/Winter 2022/CS 502/student_homework5/exponentTimings1.java": {
      "key": "f2823461e9defcf445b4540040bcc2afcf11674c681984ae1842ca82f8d9c754",
      "size": 2361
    },
    "archive/Winter 2022/CS 502/student_homework5/student_analysis.txt": {
      "key": "cc906cdccf64557b0fc18dc11629164449a9c46e79e7fbe96489e6aa3f12b796",
      "size": 3606
    },
    "archive/Winter 2022/CS 502/student_homework6/bsearch.java": {
      "key": "e7966f99a82a16878ce8a9cb72834319221cdac765a181f1aefba7145f9c4510",
      "size": 1549
    },
    "archive/Winter 2022/CS 502/student_homework6/hw6_reflect.txt": {
      "key": "8a61d354816223d31583c90c8ea159a0099a39ca741d3474f853d0965161075e",
      "size": 5380
    },
    "archive/Winter 2022/CS 502/student_homework6/lsearch.java": {
      "key": "4280f07187e844fd92165f0e27aaa13179dde17fbdaffbeddcfa45efa47843a8",
      "size": 1102
    },
    "archive/Winter 2022/CS 502/student_homework7/bubbleSort.java": {
      "key": "f7f20f7d9ebbbe8cba77de999f7b030ad2927e5c0219c4bf07f8e6f27296d6df",
      "size": 3867
    },
    "archive/Winter 2022/CS 502/student_homework7/insertionSort.java": {
      "key": "6753fa1a6f4c41314bc1c928a48c47745844045203b6caa3b2fc786417209f4c",
      "size": 3774
    },
    "archive/Winter 2022/CS 502/student_homework7/mergeSort.java": {
      "key": "bde49e3aa6ca202249dc61f3dfe34259ac2bebb07c2d39b00db98960b47f0f2b",
      "size": 4826
    },
    "archive/Winter 2022/CS 502/student_homework7/quicksort.java": {
      "key": "3eb50c9ad38ee01b1945ebf7b5b2eb2374538d2ab3bf8204d82b6fc23f6b6361",
      "size": 4232
    },
    "archive/Winter 2022/CS 502/student_homework7/results.xlsx": {
      "key": "88ce7d4983faf4513b42b5450b550895311c185d3d59b2a50b1b53b2fb30739f",
      "size": 6204,
      "pdf": true
    },
    "archive/Winter 2022/CS 502/student_homework8/Josephus.java": {
      "key": "9e0c34a615b6f132d60f47f6f1c54e723bdb8dc992d20fee6fc1b00c843029f3",
      "size": 1446
    },
    "archive/Winter 2022/CS 502/student_homework8/Queue.java": {
      "key": "c02f79ed87bfc074c41f9b6a342505cdb7bac2aafa6b7ab7621802a07bac43f0",
      "size": 1534
    },
    "archive/Winter 2022/CS 502/student_homework8/queueTests.java": {
      "key": "05b1d43f7e8aa0f309a2e0753aafb960c4c1b4d8d7542964f930e253c5883f97",
      "size": 927
    },
    "archive/Winter 2022/CS 502/student_homework9/BST.java": {
      "key": "08ec3627f4f89d3c2b41bdf1f69a105e2c884b79c2520cae2312eb54e24b0e43",
      "size": 4529
    },
    "archive/Winter 2022/CS 502/student_homework9/BSTTester.java": {
      "key": "9b6349e3212c96c47272697226040e40102e41e1b4aae59942584aa06194efa5",
      "size": 2960
    },
    "archive/Winter 2022/CS 502/student_homework9/Node.java": {
      "key": "c610ad690e580548f823d3a3c1fbcc07aee1ecf0963211466a06a97c8f1bd9c0",
      "size": 161
    },
    "archive/Winter 2022/CS 502/student_homework9/analysis.docx": {
      "key": "0c06fc2a1d3112bbe374983416804ea2c597009cbf0727d7cdacc4be34f71682",
      "size": 105606,
      "pdf": true
    },
    "archive/Winter 2022/CS 502/verify.py": {
      "key": "d68c26c93254de68bd6d55b73e1ff8a72f946ffc44d149514a3be75170d1b474",
      "size": 8324
    },
    "archive/Winter 2022/CS 504/.originals/20261217-A3-menu/COURSEWORK.md.orig": {
      "key": "dc87e71b798d5fa3e5a39f62201031a26e226f0a7f1ccacddb6af81e71d9bc5d",
      "size": 4423
    },
    "archive/Winter 2022/CS 504/.originals/20261217-A3-menu/MasterControl.java.orig": {
      "key": "af78f1612aff48d3d750572e63748cbbc2d5c55f5657b606acc11425c2002262",
      "size": 1396
    },
    "archive/Winter 2022/CS 504/.originals/20261217-A3-menu/verify.py.orig": {
      "key": "1023412fb4c60201b13e1b1bea3a03132785a774f38e582ab8ebee6582eeaba4",
      "size": 6672
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A1-student-Mangesh-Raut-student-id/CircularShifter.java.orig": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A2-student-Mangesh-Raut-student-id/CircularShifter.java.orig": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A3-student-Mangesh-Raut-student-id/CircularShifter.java.orig": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A4-student-Mangesh-Raut-student-id/CircularShifter.java.orig": {
      "key": "a38d5cf12fc500861ae5acb10ccb3e7b96b769f39ebdebc419848bc14147ec55",
      "size": 751
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A4-student-Mangesh-Raut-student-id/InputFactory.java.orig": {
      "key": "e93a20f6b52f91ed8d017261542d8b0ae608d98e432aa0307affabcdfb0928e8",
      "size": 506
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A4-student-Mangesh-Raut-student-id/OutputFactory.java.orig": {
      "key": "e81e10757832a6b2d31287ac205d865b39c4a2ce756fbf9fe03c04aa5a599c97",
      "size": 307
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A5-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig": {
      "key": "00aa8549de6ef0e7d780d70f69c07e3845c50154b1323e5620feb029f5680bd8",
      "size": 287
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A5-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig": {
      "key": "71835925656ce081f1eb24995ec156edf52d6d76fb779539df131fa872c9345a",
      "size": 283
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A5-student-Mangesh-Raut-student-id/Warrior.java.orig": {
      "key": "dbfe635bc9c7071a17fa3ca79128779711ecb0648b4aca237131b8995eca62fd",
      "size": 1120
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A6-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig": {
      "key": "4af5d1cfb8da062b6eff00018ddf81a01bd9b72ff83da88580177414332298b1",
      "size": 520
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A6-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig": {
      "key": "cb19c56f51bfd422d95c5a2309a0afa75bbe406dabfd628d072d3faf1a4f459f",
      "size": 517
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A6-student-Mangesh-Raut-student-id/Warrior.java.orig": {
      "key": "43d5d51e3f79323591348b847974ee88c092e6d7c905e00858dfafd9e34d2cc8",
      "size": 1365
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A7-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig": {
      "key": "8b18d5da52127fcfe470bcccdb61fbda0dbdd53a6fac4ea93a13bc1337b17fc0",
      "size": 614
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A7-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig": {
      "key": "9aa23c9d87f6179decac8a6f87b620d1f4f1c9ade0dc117af600c4b2bdf825f1",
      "size": 611
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A7-student-Mangesh-Raut-student-id/Warrior.java.orig": {
      "key": "3e84fffa184bd2f5e9d7a756221159ee906a5a7428bb20706bccad6f3f6c84b8",
      "size": 1392
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A8-student-Mangesh-Raut-student-id/AggressiveWarrior.java.orig": {
      "key": "8b18d5da52127fcfe470bcccdb61fbda0dbdd53a6fac4ea93a13bc1337b17fc0",
      "size": 614
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A8-student-Mangesh-Raut-student-id/DefensiveWarrior.java.orig": {
      "key": "9aa23c9d87f6179decac8a6f87b620d1f4f1c9ade0dc117af600c4b2bdf825f1",
      "size": 611
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/A8-student-Mangesh-Raut-student-id/Warrior.java.orig": {
      "key": "3e84fffa184bd2f5e9d7a756221159ee906a5a7428bb20706bccad6f3f6c84b8",
      "size": 1392
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/COURSEWORK.md.orig": {
      "key": "a4ad883f6ea52c136797d27018ca4ae4418d59e512b2d20fdfb4b7e780861fe9",
      "size": 5284
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/README.md.orig": {
      "key": "876acbf2bb15b1f2d6b44613686a5a3724fe1995907b8da43f6395dc9e3ef1bc",
      "size": 4022
    },
    "archive/Winter 2022/CS 504/.originals/20261217-behavior/verify.py.orig": {
      "key": "7b09c36a1efa189889cecbd057efdc2da2ea94623ee8cbe8f2dd40aa91d92882",
      "size": 7627
    },
    "archive/Winter 2022/CS 504/.originals/20261217-diagrams/COURSEWORK.md.orig": {
      "key": "180c9a1287feb915c1aa023692d4a05158144d3e0f933c273091f2d315f54c13",
      "size": 4520
    },
    "archive/Winter 2022/CS 504/A1-student-Mangesh-Raut-student-id/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "archive/Winter 2022/CS 504/A1-student-Mangesh-Raut-student-id/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "archive/Winter 2022/CS 504/A1-student-Mangesh-Raut-student-id/Input.java": {
      "key": "4c554a9864385568c17e22a5737d81b204df792d5a3179b0b8c3485dff23c3d0",
      "size": 434
    },
    "archive/Winter 2022/CS 504/A1-student-Mangesh-Raut-student-id/MasterControl.java": {
      "key": "8f1b7edcf5042609e05768ca40d7b482fc5b56fea9a2c704c7f72b0de7825eb6",
      "size": 628
    },
    "archive/Winter 2022/CS 504/A1-student-Mangesh-Raut-student-id/Output.java": {
      "key": "9a66dbf2a5cfc33058aa302f78f77f3fe30bb0145d5c010d87eea3c0a83d03aa",
      "size": 348
    },
    "archive/Winter 2022/CS 504/A1-student-Mangesh-Raut-student-id/a1.png": {
      "key": "4caf00c8cb5e6a40a7a598c5e1c30a346b027616272eab6f31bab35da86fdba6",
      "size": 114923
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/Input.java": {
      "key": "e6360f8e92103bb70b6500d587dbbf6caa1886bf2313e76ac2cab5ac5c857d92",
      "size": 441
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/MasterControl.java": {
      "key": "d288e9ec93e55db5f0794235747c493fa41b83336f427608ce1b31da2282f971",
      "size": 768
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/Output.java": {
      "key": "99d55e974eb755ba16feb624aff93d818ebfb221a1a1da306a73d6ae159a273a",
      "size": 193
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/ScannerWrapper.java": {
      "key": "66f981c0d66af307b4d79a738f97eed6c596d18cc40dabd4ae6eea3a7b7684ad",
      "size": 295
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "archive/Winter 2022/CS 504/A2-student-Mangesh-Raut-student-id/a2.png": {
      "key": "6178a99dcb7c14ebb045999f40bb96c170c7c4d486f35c820c761708ae7965e0",
      "size": 193507
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/Input.java": {
      "key": "8cbaa6b6234878e66b0e933c05be8d8c5e03d85e187a0922874987ab02824d35",
      "size": 80
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/InputFromConsole.java": {
      "key": "f7a5532980a46e9e8a85fb0eb933dfaf1d44a6e03692766a1ed4a796a4b17501",
      "size": 655
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/InputFromFile.java": {
      "key": "2ae2486b35a17ea287d85f005a588023a0768449b52e20a31f9dad2bc7da9240",
      "size": 602
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/MasterControl.java": {
      "key": "0c678c9e625fe5fb6049e350ddcce6039ed352565bc7a44b6bf319d346892511",
      "size": 1573
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/Output.java": {
      "key": "4f4bb2c1c154d465c05bd951586d007fc9dde937a2a6e04340c8f8b84ea2e267",
      "size": 93
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/OutputToConsole.java": {
      "key": "8648e416f49dde1ff03881574d3abe0b09cf32768905eff16ab0f1e5615b19b7",
      "size": 318
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/OutputToFile.java": {
      "key": "ac16de268cf7d6c1d93458f22a9fb2461dcdf9f8d7ee91f4968e681da52386a3",
      "size": 526
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/ScannerWrapper.java": {
      "key": "66f981c0d66af307b4d79a738f97eed6c596d18cc40dabd4ae6eea3a7b7684ad",
      "size": 295
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "archive/Winter 2022/CS 504/A3-student-Mangesh-Raut-student-id/a3.png": {
      "key": "8f26c873fdce409769cd9cb3ae8ee0da63f9c72d2de09a65f3a6d49627ac3724",
      "size": 295953
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/Alphabetizer.java": {
      "key": "6eeed6c20db5e3d1cb6bfd71f6a43cb2481fe1b3e4e57f76343aba3ad7234db9",
      "size": 960
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/CircularShifter.java": {
      "key": "e0408225a34c7e2b5881ae5ceac23e82c9c99f42971f09e10a2ba83edbe00e1f",
      "size": 813
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/Input.java": {
      "key": "8cbaa6b6234878e66b0e933c05be8d8c5e03d85e187a0922874987ab02824d35",
      "size": 80
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/InputFactory.java": {
      "key": "52e304c14d8b9b76abe009a92fda4520ae101bbef27f03b46d74e9c2c3a2cbdf",
      "size": 542
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/InputFromConsole.java": {
      "key": "f7a5532980a46e9e8a85fb0eb933dfaf1d44a6e03692766a1ed4a796a4b17501",
      "size": 655
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/InputFromFile.java": {
      "key": "2ae2486b35a17ea287d85f005a588023a0768449b52e20a31f9dad2bc7da9240",
      "size": 602
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/MasterControl.java": {
      "key": "bc301d1817997cb06701655c588f2e130a355a7278244c15af2523f53ec966cd",
      "size": 1251
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/Output.java": {
      "key": "4f4bb2c1c154d465c05bd951586d007fc9dde937a2a6e04340c8f8b84ea2e267",
      "size": 93
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/OutputFactory.java": {
      "key": "554e41f076f5d09888a033bde8084bc40bd1a7871d62d2e403a133587a7c473b",
      "size": 458
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/OutputToConsole.java": {
      "key": "7c2149f0a2acb29791b09ee961bd9c03234b052e567ccf75cca32f4556822dae",
      "size": 329
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/OutputToFile.java": {
      "key": "ac16de268cf7d6c1d93458f22a9fb2461dcdf9f8d7ee91f4968e681da52386a3",
      "size": 526
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/OutputType.java": {
      "key": "42de4c87d97d4bdf2f842225fb5619b6704ab425dec8a669d23ee72706f5931d",
      "size": 352
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/ScannerWrapper.java": {
      "key": "66f981c0d66af307b4d79a738f97eed6c596d18cc40dabd4ae6eea3a7b7684ad",
      "size": 295
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "archive/Winter 2022/CS 504/A4-student-Mangesh-Raut-student-id/a4.png": {
      "key": "84d5acb4df3dfbb79921c69917856a2d1677074df6746319c270749b922a56a0",
      "size": 415011
    },
    "archive/Winter 2022/CS 504/A5-student-Mangesh-Raut-student-id/AggressiveWarrior.java": {
      "key": "0c32f7f950cf4e0ef3b0d14b88e854f8654106d2ed84e8d39dc55609ac1fdadd",
      "size": 317
    },
    "archive/Winter 2022/CS 504/A5-student-Mangesh-Raut-student-id/DefensiveWarrior.java": {
      "key": "4d8844cf1002e668b58f5abf69f9eb5939a49a78ee64777df968464532164050",
      "size": 313
    },
    "archive/Winter 2022/CS 504/A5-student-Mangesh-Raut-student-id/Warrior.java": {
      "key": "d42f12e0f96389308b0f171e69f5d4fb822a165b47dcb039b013f29a1326cc4b",
      "size": 1448
    },
    "archive/Winter 2022/CS 504/A5-student-Mangesh-Raut-student-id/a5.png": {
      "key": "d75bb161a7f62fe714d90e9da0d3abd083f2a59f829fb3ffca98ef025ed9abd2",
      "size": 114062
    },
    "archive/Winter 2022/CS 504/A6-student-Mangesh-Raut-student-id/AggressiveWarrior.java": {
      "key": "bdd8f63f06335542aedd4ed7815da509e3cabfa84b50941b29750813a267ff59",
      "size": 550
    },
    "archive/Winter 2022/CS 504/A6-student-Mangesh-Raut-student-id/DefensiveWarrior.java": {
      "key": "50fafafee0b4dbac21f756708bd99e54bc878a663d22b59b83df92a52a9dd42b",
      "size": 547
    },
    "archive/Winter 2022/CS 504/A6-student-Mangesh-Raut-student-id/Warrior.java": {
      "key": "0c6f9aef39af38c7c759c549597299c35364c534e066cf183e5acbbc42a014be",
      "size": 1693
    },
    "archive/Winter 2022/CS 504/A6-student-Mangesh-Raut-student-id/a6.png": {
      "key": "571a84cded9f0ea7d0207a66fe3a71d647157f76dc10e6e5aec4183eb191d5a4",
      "size": 140448
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/AggressiveWarrior.java": {
      "key": "a75e14c3549202b3ac380656b44354b2fe5a6c591361b3d5822b1e8240fef74f",
      "size": 644
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/ArmoredWarriorDecorator.java": {
      "key": "f0ac58156897145ed555cf2e27cca9a628cd48a7e173ec9945510f57476d42eb",
      "size": 163
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/DefensiveWarrior.java": {
      "key": "facd0beb08999917b504fbec92b7ba3980eeb3dd77f0bee3c41124a86c4a340d",
      "size": 641
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/StrongWarriorDecorator.java": {
      "key": "1874e4bcccbaa515377324821477618683bc8d116433b9478ae21929bf0883ea",
      "size": 160
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/Warrior.java": {
      "key": "0ce3c3f1940447aa9c25aa958cd1a4df4433f9af13d75beb3fa11388b8adb06c",
      "size": 1720
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/WarriorDecorator.java": {
      "key": "960258b2433928beee2f939a2bc1cb19b50094663506fbaaa2d8d38a9faf38cb",
      "size": 592
    },
    "archive/Winter 2022/CS 504/A7-student-Mangesh-Raut-student-id/a7.png": {
      "key": "25a2746fe23881af26becacde4b0eff21b7182bbd65bdce13eed15e882e2b700",
      "size": 217958
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/AggressiveWarrior.java": {
      "key": "a75e14c3549202b3ac380656b44354b2fe5a6c591361b3d5822b1e8240fef74f",
      "size": 644
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/ArmoredWarriorDecorator.java": {
      "key": "f0ac58156897145ed555cf2e27cca9a628cd48a7e173ec9945510f57476d42eb",
      "size": 163
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/AttackCombatState.java": {
      "key": "8592a617920e9e5bf494ebbbc9274bc8aed47d01611a01a17d5bbbfe96c8d6d5",
      "size": 267
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/Combat.java": {
      "key": "fc2e8c29e41453733b5bc07c150bf713418dcedd5db6b6dd9cb53d6e9d335df0",
      "size": 530
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/CombatContext.java": {
      "key": "52b61c9fad5a854221654bed2ffa4ead24142c98a9debbcf0ec204d2255b4e08",
      "size": 427
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/CombatState.java": {
      "key": "a8e806ebf8b91e85886b0ee54bae5027349e834aa7d12210bae2ebfaf4bd33ec",
      "size": 99
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/DefenseCombatState.java": {
      "key": "0374397d6f7819bc2ba6bee85e4687bcc4cc2076a69cf0a62019dd6173e41c40",
      "size": 264
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/DefensiveWarrior.java": {
      "key": "facd0beb08999917b504fbec92b7ba3980eeb3dd77f0bee3c41124a86c4a340d",
      "size": 641
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/InverseCombatState.java": {
      "key": "c7458ffebe976766939ba30698e83e06a79769590f2dae32a6b6987b2eeb47ea",
      "size": 264
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/PowerCombatState.java": {
      "key": "d250fcc409511e75ecefd47c50300f32ed610aa104b79c1c7e5854e2e1e5fdcb",
      "size": 258
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/StrongWarriorDecorator.java": {
      "key": "1874e4bcccbaa515377324821477618683bc8d116433b9478ae21929bf0883ea",
      "size": 160
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/TraditionalCombatState.java": {
      "key": "622d18902d97d9590723059f5bf3c6df230eeda893512a4d6dd66abfd50236d9",
      "size": 267
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/Warrior.java": {
      "key": "0ce3c3f1940447aa9c25aa958cd1a4df4433f9af13d75beb3fa11388b8adb06c",
      "size": 1720
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/WarriorDecorator.java": {
      "key": "5b2240329f652987b1c0f05d4724883b47a7f6081676ca4767cb95de00009049",
      "size": 587
    },
    "archive/Winter 2022/CS 504/A8-student-Mangesh-Raut-student-id/a8.png": {
      "key": "adcb52c6c5f7193d8703e85d89210a8085774c2b4225dc40781b93ceb7f36dce",
      "size": 420565
    },
    "archive/Winter 2022/CS 504/COURSEWORK.md": {
      "key": "840067f9bdf270ad109f84fb78448ac293101ed79864ed67a83de2bd312ceb26",
      "size": 5743
    },
    "archive/Winter 2022/CS 504/README.md": {
      "key": "e13b73eeeae65d7a722c4a1d5b0962d567a0a86436945a346613de57a197335a",
      "size": 4039
    },
    "archive/Winter 2022/CS 504/UML/1/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "archive/Winter 2022/CS 504/UML/1/Corporation.java": {
      "key": "6e07b1b749dca349c186cf06902e64f55a48679a89e97790a369d873484d7b26",
      "size": 1928
    },
    "archive/Winter 2022/CS 504/UML/1/Engineers.java": {
      "key": "6ef0794e27a44788d90a0e8c8dcefc7d67ae8afda27f17614ead43fd19931ded",
      "size": 368
    },
    "archive/Winter 2022/CS 504/UML/1/Managers.java": {
      "key": "f3a3d7c3b5bcd741bf7fc9e84e7d0f592dc345f39ae17831c808e0c5a3ed91ee",
      "size": 362
    },
    "archive/Winter 2022/CS 504/UML/1/SampleStaff.java": {
      "key": "743e67087ef86a5a33c5b86378678195980aa90dff1cca08a0ddf3f650f0b2e0",
      "size": 883
    },
    "archive/Winter 2022/CS 504/UML/1/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "archive/Winter 2022/CS 504/UML/1/wrapper.png": {
      "key": "ed7396b32c66e7f2552eb2c4b8da46aa3345c0ddf4d64924bcced06033ee56cd",
      "size": 187530
    },
    "archive/Winter 2022/CS 504/UML/2/2.png": {
      "key": "374f8768d7a7ddd3e09d4021016b1a9c36a2d546eb6da4447e2773bede637011",
      "size": 191263
    },
    "archive/Winter 2022/CS 504/UML/2/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "archive/Winter 2022/CS 504/UML/2/Corporation.java": {
      "key": "172896b43f9d26acbf366ade72a2cb2db7fa3bb110e6ebd764829bebe67e4bf9",
      "size": 1890
    },
    "archive/Winter 2022/CS 504/UML/2/Employees.java": {
      "key": "a89b21a7550b837177d12181fea787a474180a379d1305a53fcec63f38a103a7",
      "size": 97
    },
    "archive/Winter 2022/CS 504/UML/2/Engineers.java": {
      "key": "b042d32c2d02544bb829c051648ddd7a146688665d9f8b35459e053bb863d55a",
      "size": 532
    },
    "archive/Winter 2022/CS 504/UML/2/Managers.java": {
      "key": "251e737cdfce8703b213eec2749a1a1c158583ddeffd2613c6c04fa111526651",
      "size": 527
    },
    "archive/Winter 2022/CS 504/UML/2/SampleStaff.java": {
      "key": "743e67087ef86a5a33c5b86378678195980aa90dff1cca08a0ddf3f650f0b2e0",
      "size": 883
    },
    "archive/Winter 2022/CS 504/UML/2/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "archive/Winter 2022/CS 504/UML/3/3.png": {
      "key": "4767d118fdc384f00eab51f149dbdc5d6ea5e0ae74f8bf78a80a7c6c14fd7289",
      "size": 245011
    },
    "archive/Winter 2022/CS 504/UML/3/ArbitraryStatisticsServiceFactory.java": {
      "key": "0cc9b1b3685af522100ddf1df24989800361b081cfddf647e4a95ac9467ed430",
      "size": 605
    },
    "archive/Winter 2022/CS 504/UML/3/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "archive/Winter 2022/CS 504/UML/3/Corporation.java": {
      "key": "0a44e19ac66905a9dd91c0da4fa7b7a1687fbb49e237bbdb1521ffc65477314c",
      "size": 2083
    },
    "archive/Winter 2022/CS 504/UML/3/Employees.java": {
      "key": "a89b21a7550b837177d12181fea787a474180a379d1305a53fcec63f38a103a7",
      "size": 97
    },
    "archive/Winter 2022/CS 504/UML/3/Engineers.java": {
      "key": "b042d32c2d02544bb829c051648ddd7a146688665d9f8b35459e053bb863d55a",
      "size": 532
    },
    "archive/Winter 2022/CS 504/UML/3/Managers.java": {
      "key": "251e737cdfce8703b213eec2749a1a1c158583ddeffd2613c6c04fa111526651",
      "size": 527
    },
    "archive/Winter 2022/CS 504/UML/3/SampleStaff.java": {
      "key": "743e67087ef86a5a33c5b86378678195980aa90dff1cca08a0ddf3f650f0b2e0",
      "size": 883
    },
    "archive/Winter 2022/CS 504/UML/3/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "archive/Winter 2022/CS 504/UML/Final/Administrator.java": {
      "key": "aad94a1a026fdbd49f08e1e661119caf4c42e09e24f1f655b716c68395040f1a",
      "size": 1089
    },
    "archive/Winter 2022/CS 504/UML/Final/Calculate.java": {
      "key": "787bf6dee17e3491e955899fbebdf31c227224f2acad702da0431c3d7aca9358",
      "size": 294
    },
    "archive/Winter 2022/CS 504/UML/Final/Circle.java": {
      "key": "0e9237082496fffbd786c34e21b248ff594cab50ffb3d94ee11e80ef8c44d274",
      "size": 181
    },
    "archive/Winter 2022/CS 504/UML/Final/Coin.java": {
      "key": "da13cd4604cab1527cec47459f0ef328609dedf18e1e1ff06071e08d0fe6782c",
      "size": 739
    },
    "archive/Winter 2022/CS 504/UML/Final/CoinBundle.java": {
      "key": "91f4206341eaa8e48de810581eb20051557368ccff9e92a601e1244920e8c469",
      "size": 650
    },
    "archive/Winter 2022/CS 504/UML/Final/Cookie.java": {
      "key": "599c3a010389f4ad0c1a9dc8542b53577183a026ebefc3df70346f9c60a03dc3",
      "size": 1463
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieBase.java": {
      "key": "42bad9aa26ab4868c0cee5b5de84fc5b15f496f6b18a2528897fdfca8163861d",
      "size": 1177
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieChecks.java": {
      "key": "bc57a1a8cc1657d76c753418bf0ba3b0371b146aafea71e0baccd07acd7bd11f",
      "size": 2155
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieContents.java": {
      "key": "666da0774636dfeab864390e06f736b96733832c77f275e7ba446b9b2ab7ac9a",
      "size": 1276
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieContext.java": {
      "key": "1bd529e64ce0fb5fd5865cc5416acd269a8a16e6a7f25f22cb0b4a294b915055",
      "size": 540
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieDecorator.java": {
      "key": "b767618acd774f806b3f21399afb0bd17e0472784b71c9d3c23b2e30d3010e37",
      "size": 611
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieDetails.java": {
      "key": "566f534beec0d72a0b0f3c7d2fdb831c9ffd6c5a71f351df4bd4cab72064500e",
      "size": 71
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieDistributed.java": {
      "key": "a9f72480d83216b4047866ce8b5085d058ec8a338f31eb47b9378471502125d0",
      "size": 171
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieShape.java": {
      "key": "25355f618eefc9e90679ea4de37e0fae56bae0a499dd7a0eb2643cdf0873720d",
      "size": 295
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieShapeFactory.java": {
      "key": "b91c229fd185c5ac4b99e1e90c0715af13b47185ebc3f519433dfb6a3ff417cd",
      "size": 305
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieState.java": {
      "key": "0bec24d2c18b68c8f1c81be6b0bc61554fd2defde1c1d2bf64bfcb55b75941e6",
      "size": 98
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieTotal.java": {
      "key": "0ef8f57cb361a28ce60e8531388d77707c065d6b2e59ee516e0abf3b8f151ee0",
      "size": 735
    },
    "archive/Winter 2022/CS 504/UML/Final/CookieVendingMachine.java": {
      "key": "7c7073b574f27039be9fb846d87595535e70b82349e77e0493654595af55e241",
      "size": 2532
    },
    "archive/Winter 2022/CS 504/UML/Final/Currency.java": {
      "key": "a4d4bde342b44cb4cf13b14ac26d6dd9e6ff58cc44c635627a2ed95f412750d2",
      "size": 99
    },
    "archive/Winter 2022/CS 504/UML/Final/CurrencyRefund.java": {
      "key": "e47e1038fb5a44f1e21beb244438e8aeb1aa314cc9923229d5bcd5ab9aa52e74",
      "size": 170
    },
    "archive/Winter 2022/CS 504/UML/Final/Deposit.java": {
      "key": "552c2d766125cd73440a6f04f0cfbbdbff7f62601ffdd4a09a923301f92df1c6",
      "size": 953
    },
    "archive/Winter 2022/CS 504/UML/Final/Heart.java": {
      "key": "3745f7cdf484a78d4bbb23449128b5868eb1b9f52c177f8d671b7ef7f39c8292",
      "size": 178
    },
    "archive/Winter 2022/CS 504/UML/Final/ScannerWrapper.java": {
      "key": "cbde0a6e6bb27ee86cd59dad4faee6fcf911b0e161d69de520a7014cdc1562db",
      "size": 420
    },
    "archive/Winter 2022/CS 504/UML/Final/Star.java": {
      "key": "0ed9b6a547da594351ff55e0db14140226601539b135a24026f7027e2aa32168",
      "size": 175
    },
    "archive/Winter 2022/CS 504/UML/Final/SystemWrapper.java": {
      "key": "c928ae6d02af0d7187a9ab3726422718c2ddcf2689f0669b6a78cd5b6683915a",
      "size": 214
    },
    "archive/Winter 2022/CS 504/UML/Final/WaitingForDeposit.java": {
      "key": "d84b555d6d4a42c6d039e036e000c91d1226a1ad1bd16d67c14af9dc74230b6e",
      "size": 209
    },
    "archive/Winter 2022/CS 504/UML/Final/final.png": {
      "key": "49c043645a5dfccb9e751760989d3f4cca31d6a83740254849fe29ad89e33bca",
      "size": 1007597
    },
    "archive/Winter 2022/CS 504/UML/SortChecks.java": {
      "key": "03b160d93fcd3e06071083a79f53b7675995a30f46428281b95414c1e83eb37d",
      "size": 759
    },
    "archive/Winter 2022/CS 504/UML/midterm/ArbitraryStatisticsServiceWrapper.java": {
      "key": "61c102a5db265fcdd2ed50a42cfa031da2d59eb61cc3b78882beb61471156539",
      "size": 135
    },
    "archive/Winter 2022/CS 504/UML/midterm/Corporation.java": {
      "key": "caa4377a0077789c5cb3ba1a0cdf2e6dce31a290d4e58e782ffc1df6c7e3675e",
      "size": 962
    },
    "archive/Winter 2022/CS 504/UML/midterm/Engineers.java": {
      "key": "3a2b3f30de7030a32cf8031c0052f577ac58688e09af8c1f4281bb2ee163a7ed",
      "size": 245
    },
    "archive/Winter 2022/CS 504/UML/midterm/Managers.java": {
      "key": "763e82b010f94ddceef5ff279c154c3736adb1fa806985096562e4287378608c",
      "size": 240
    },
    "archive/Winter 2022/CS 504/UML/midterm/Midterm-UML-student-Mangesh-Raut-student-id.png": {
      "key": "d4ac2921c2d0541126fa190c11e3837741532b813ab80c8e214e87ffa45b9bf3",
      "size": 96736
    },
    "archive/Winter 2022/CS 504/UML/midterm/PayReport.java": {
      "key": "325a498dfb937bc30a6543a7b590b436947e4befde8142bdd8b2aeac15776ee4",
      "size": 745
    },
    "archive/Winter 2022/CS 504/UML/midterm/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/ArbitraryStatisticsServiceWrapper.java": {
      "key": "b3f57158b238148c6fa3c069a02a0ed6031e564932d847cafd85ac8ec9648138",
      "size": 422
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/BubbleSort.java": {
      "key": "7cafd0e371457be476d4e624acfc707c262366fe32e1187e3427af00d5e76196",
      "size": 192
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/Corporation.java": {
      "key": "a2691c39fc195bcc32ddd0994da3bf140b9dc32a894a9681710a148a845569f2",
      "size": 829
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/Employee.java": {
      "key": "607056ff94bc689349f80c8207e7841321ef9858ab32efef3ac158e2fdc877da",
      "size": 395
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/Engineers.java": {
      "key": "a6748c14acc555df359e3b04162d1312b360b1d8eabd4bedca89c2dc87eea582",
      "size": 261
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/HeapSort.java": {
      "key": "c451b8a428b7e42d95c59977250b661ec0b99ca3bbf5be31d49a5bb1d42fbe12",
      "size": 188
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/Managers.java": {
      "key": "26d0dac7cc646cdbc21cc16ae20bc407f1c0184a46fdb964c46f1c1da00b53cf",
      "size": 258
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/ShellSort.java": {
      "key": "91b0ad10497370e8676742b59262264a32e4b23b7b1aa479650f045830ebb1f9",
      "size": 190
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/Sorting.java": {
      "key": "86dd08fdcc9e390b1229d5802962780450374f0e7fa8d441bb6d7b264a1e6c49",
      "size": 98
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/SortingFactory.java": {
      "key": "746f9a07f7f74ee39ce66f9e9771f2b6d98e22139f65c90ef5e9e4e152e8042b",
      "size": 327
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/Sorts.java": {
      "key": "99388febb7e0e78409cf4b20365ccc2bbc8238829d5cfc617aeae2c9bb792704",
      "size": 1613
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/StrategyChecks.java": {
      "key": "92a31bd0499d7bbe752c6d0cd3ed8cef14bd3c149993b5b5d0250dc486573b1d",
      "size": 815
    },
    "archive/Winter 2022/CS 504/UML/midtermfinal/midterm.png": {
      "key": "943297c980105ee051429abca81df791f4f07f4689a62ad840e0cfdefc93239a",
      "size": 231018
    },
    "archive/Winter 2022/CS 504/verify.py": {
      "key": "da6c3d4caba7ff98860f71565ad5d19141cd3203d69af4992d843015ec693702",
      "size": 8964
    },
    "archive/Winter 2022/DSCI 501/COURSEWORK.md": {
      "key": "6e7823ddce11f6f00db70155ec4405b0883da8e53c05232490735eebf61cdaa7",
      "size": 4740
    },
    "archive/Winter 2022/DSCI 501/DSCI501-900_Shetty.docx": {
      "key": "a7c9a8d369ac8f31e2ddb024a12b3d5b0996ad5044ce585b56b124d2254b368e",
      "size": 27130,
      "pdf": true
    },
    "archive/Winter 2022/DSCI 501/Homework 1/Prog HW1-completed.ipynb": {
      "key": "26ca21a44462ef0548b06fc400af6d43f970fc194dadf1d4cd217c882ebcb27a",
      "size": 8560
    },
    "archive/Winter 2022/DSCI 501/Homework 1/Prog HW1.ipynb": {
      "key": "e01608e6179397a4a680723919be08fd25c70cbd30ea01efe1a124a0de853d40",
      "size": 7441
    },
    "archive/Winter 2022/DSCI 501/Homework 2/Prog HW2-completed.ipynb": {
      "key": "cbba7291735eceff67c752aea623f0fc58fe03f046f63c2d3a83c766aff249f9",
      "size": 24601
    },
    "archive/Winter 2022/DSCI 501/Homework 2/Prog HW2.ipynb": {
      "key": "75c56b7c151aecbcb63beaf3e0f80bc1c477f7cf50f7443d84908fc78300ae86",
      "size": 22665
    },
    "archive/Winter 2022/DSCI 501/Homework 3/Prog HW3-completed.ipynb": {
      "key": "410175282776eaa4df5ffc57bdeae7f387bb9b84efba430ef20bd7629648d839",
      "size": 11566
    },
    "archive/Winter 2022/DSCI 501/Homework 3/Prog HW3.ipynb": {
      "key": "8c7be08bd7fe805f2106505f824cf3b05585e4af1b59f4a0394c0a639b77a29d",
      "size": 11293
    },
    "archive/Winter 2022/DSCI 501/Homework 4/Prog HW4-completed.ipynb": {
      "key": "fb1344b920c3f93d8e6eb95791eee8d68dc39728d417fa72a417e99a6e788356",
      "size": 13617
    },
    "archive/Winter 2022/DSCI 501/Homework 4/Prog HW4.ipynb": {
      "key": "4066bd8af96a74d259092bb3187240a5286e9e2d929e146f12b90a0c1d16b1c2",
      "size": 12915
    },
    "archive/Winter 2022/DSCI 501/Homework 4/spam.csv": {
      "key": "f252443672bb419ac98c2edf6f90898f25d3c907d5ab6c0bffdaf6b841d07cae",
      "size": 478065
    },
    "archive/Winter 2022/DSCI 501/PRACTICE.md": {
      "key": "ce5c572ecf377aaa9a673fd97e49f31d8d3e6f3631f96f796e29d151f8309353",
      "size": 6273
    },
    "archive/Winter 2022/DSCI 501/README.md": {
      "key": "ff94ddb0bc47678af2a5888f4db7bb4fc1f2391abb547b066d35a94c103893dd",
      "size": 4484
    },
    "archive/Winter 2022/DSCI 501/check_hw1_3.py": {
      "key": "e7ee5e50272846065b4ed66f872d585687ce502af00b70800ce03d984024d315",
      "size": 3957
    },
    "archive/Winter 2022/DSCI 501/check_hw4.py": {
      "key": "f18892a2754282395b03aefa2352f0d9a07a7cca9d364c0ac282c22cb36fcff7",
      "size": 3604
    },
    "archive/Winter 2022/DSCI 501/check_practice.py": {
      "key": "748c7b08472fbb46223f3d99eb82349e43603590bd6640c355c9e0cafb1cbdcb",
      "size": 2475
    },
    "archive/Winter 2022/INFO 608/COURSEWORK.md": {
      "key": "0ba204f738f6f064e4c3612575f2516f3bfea7a47fed55dbf44c5ca72c5fe434",
      "size": 10166
    },
    "archive/Winter 2022/INFO 608/Course materials/INFO608_McLaurin.docx": {
      "key": "116d1fd6c8b5a409205c4736cf36fa0c1ac77151dab6ce17426091cf7255d819",
      "size": 42098,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Course materials/week 5-6.pptx": {
      "key": "762b797d02f311c3757c6f0ab35e7ceb5cd75719320e89d228b92ef343e2a937",
      "size": 295981,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Group study/GROUP 5 - GRP-03 - Heuristic Analysis Spreadsheet.xlsx": {
      "key": "31c3817f970a44c6259af4b6c279797c4c06c427a9f8cdb46e36430571a37b8b",
      "size": 296264,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Group study/GRP-02c Suggested User Survey Outline.docx": {
      "key": "8e57d0a3c0fce2d1caa114dcc91a0eaf8dc288941dd9da4a02cd271aa2969c0d",
      "size": 24866,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Group study/GRP-02d Interview Preparation.docx": {
      "key": "befac7aa854e69403079912840d7c6aa96f4666eddcbac14496cea4f7c1df71c",
      "size": 23465,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Group study/Group 5 - Competitive Analysis.xlsx": {
      "key": "c71166cfc6e70b6fd6d649f6c0b1d434fc13d43fdbc2f9c2cb53fbdabc5d8992",
      "size": 169668,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Group study/Group 5 - Newegg Coded Results.xlsx": {
      "key": "86a3b1a5e2fc062e71d158e7d8c694b99742eadb3f77ff144d2f1ac63a3cac9c",
      "size": 290051,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Individual work/DOET-1.docx": {
      "key": "7b5580350127df84b2488292462e4dd300100f3735b8b8675bc61cd737b5dbc7",
      "size": 17952,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Individual work/IND-01 HINTS & Tips for Personas Scenarios Flows.docx": {
      "key": "e09c99be5a76cb103a8a13c45b1c09288ec66030c1b9683afd71d52c68c5f071",
      "size": 18126,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Individual work/Individual-1.docx": {
      "key": "02dcf55940ab24b0ed08edaf57f116cd2820cfa638d6bf07cf31a241cc5d0b2a",
      "size": 1901262,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Individual work/doet-2.docx": {
      "key": "25a06673983e06c4144e4d5a1e6b790f55dac1782950c7b07be06734985b8300",
      "size": 506436,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/Individual work/doet-3.docx": {
      "key": "ee23aaedbe4b90c92d697ea71adf5451be415a870c90cd511a047526c325e39a",
      "size": 336199,
      "pdf": true
    },
    "archive/Winter 2022/INFO 608/README.md": {
      "key": "ae30901906b0c80aecb2c95e3d994af19f2432a91dbd35965489e332fc01f40f",
      "size": 1413
    },
    "archive/Winter 2022/INFO 608/Reconstructed final/REFLECTION.md": {
      "key": "fec76c598d280bfc3ff50b342b2937ca83a9bd08f07c009540e141fa57cb5123",
      "size": 2698
    },
    "archive/Winter 2022/INFO 608/Reconstructed final/TRANSCRIPT.md": {
      "key": "fecf6ce2e1adcb311457c82c0dba115cd57ba0ddd4cc014cd815a5e1b9bf9b5a",
      "size": 1768
    },
    "archive/Winter 2022/INFO 608/check_study.py": {
      "key": "86872517757e87db7011496b95771d23c9ae7dff95a11b4751cfbf2990ee7bd8",
      "size": 6254
    },
    "archive/Winter 2022/README.md": {
      "key": "84b95ad1a918679d29bc0a7b421b85f97b69c5833858607a9b62f5b6459b4610",
      "size": 1072
    },
    "archive/Winter 2023/CS500/Assignments/A1.docx": {
      "key": "271d2cbccf0faf97d23032c117e4969967b643b779cb6fd3b19033e399110e60",
      "size": 34161,
      "pdf": true
    },
    "archive/Winter 2023/CS500/Assignments/A2.docx": {
      "key": "c10c45bc87663c10b393102786345a0aa3888d61ef61925f2e7c1c5ed7f7f26b",
      "size": 32418,
      "pdf": true
    },
    "archive/Winter 2023/CS500/Assignments/A3 New.docx": {
      "key": "4d90c84a7cb92984f3163bf2edeed59689d60c48930f45382867587ecaea2d0b",
      "size": 27109,
      "pdf": true
    },
    "archive/Winter 2023/CS500/Assignments/A3.docx": {
      "key": "64330ecb867cdda89dc0e7a24deb945f5c04a3527d3d1bbaf168ff4313334a89",
      "size": 36695,
      "pdf": true
    },
    "archive/Winter 2023/CS500/Assignments/a1-review.sql": {
      "key": "056e5961fc606f1deed579816e94eca11c282cfc9c12652eaa2ad9cc8f658e95",
      "size": 1521
    },
    "archive/Winter 2023/CS500/Assignments/a1.sql": {
      "key": "321b135b284b9cad71457a5a30743fae8df6bb6892a3ba6e7e950eb4f8aef3a7",
      "size": 1552
    },
    "archive/Winter 2023/CS500/Assignments/a1answers.sql": {
      "key": "807e96f43bebf37362fbac07f96d0f8f624c8a197aedb2bc1611dc477fe4323e",
      "size": 12685
    },
    "archive/Winter 2023/CS500/Assignments/a2-review.sql": {
      "key": "76d9dd38d80af50aca6bc45eb9e32a50387ec1b5633a69951eae25cf85e6f31e",
      "size": 1726
    },
    "archive/Winter 2023/CS500/Assignments/a2.sql": {
      "key": "0b1f04558fd3f3b16c47d3c76bfc144379c311f691a33432fda24510c9ee4796",
      "size": 1653
    },
    "archive/Winter 2023/CS500/Assignments/a2answers.sql": {
      "key": "fc7866cbb2f0b837764314fcad536a84958f14f702ae8bf34b43ed48655f731f",
      "size": 4279
    },
    "archive/Winter 2023/CS500/Assignments/a3.txt": {
      "key": "cad3575849b0a1bc3ecedce1597e45010c210197ec78bad9f50b309694cc70af",
      "size": 1501
    },
    "archive/Winter 2023/CS500/Assignments/a3answers.docx": {
      "key": "1d1bd6bdc72fb1cf8c11c28f8b2c742ff6ceaa992295a87f25e009c89b0dc5c9",
      "size": 19007,
      "pdf": true
    },
    "archive/Winter 2023/CS500/Assignments/check_schedules.py": {
      "key": "c4274f168f0656985583d03230ecef9451e69f804fade9423ca2f74019c910e1",
      "size": 2719
    },
    "archive/Winter 2023/CS500/Assignments/check_sql.py": {
      "key": "aa17619e7db74a6c1320d9621d2dfcae9c70e046df66d9df99b8293d2cd60b35",
      "size": 5194
    },
    "archive/Winter 2023/CS500/Assignments/check_university.py": {
      "key": "1df355b59cffe72255334c9bce21719b48dc0483b9bb72a4b03ef9eb5004bf3d",
      "size": 3848
    },
    "archive/Winter 2023/CS500/Assignments/set_a1.sql": {
      "key": "2f015920dfaacb073594fb17c795cc594ece7ac5719e7d9130e4b33ee94fd7c8",
      "size": 319485
    },
    "archive/Winter 2023/CS500/Assignments/university.html": {
      "key": "4adff4cf5bd7104eec335823ab1ce5693f91c79e220b0babac520aa7e0f91c6d",
      "size": 88526
    },
    "archive/Winter 2023/CS500/Assignments/university.png": {
      "key": "632b24cd1a54cd842d8ba0b77d5fda94557c14621cc2c0e9dd6b1936ec7fca9c",
      "size": 122719
    },
    "archive/Winter 2023/CS500/Assignments/university.sql": {
      "key": "71797de1a58e25fa2cba5cca946c30ea8b05ec096ff729876422b689018c979e",
      "size": 2937
    },
    "archive/Winter 2023/CS500/Assignments/university_example.sql": {
      "key": "a9f6285e7221d89afc97a920bdbbe10aadb0c0e2d99e0f6ba40e6adb889c1235",
      "size": 930
    },
    "archive/Winter 2023/CS500/COURSEWORK.md": {
      "key": "55347f225b2ba23711df53fbbed92cf96181001022c88e216a3fbe8d6164ac7b",
      "size": 10136
    },
    "archive/Winter 2023/CS500/README.md": {
      "key": "2f998a44b11e96e6f5508bd90afde9a782f5cd4b6f1cbfd076ea3415a4cedd61",
      "size": 1809
    },
    "archive/Winter 2023/CS530/COURSEWORK.md": {
      "key": "dd4b7f7a2d158385e927231f5d2defbaa32be3d615a967b0cdb695166d0b034f",
      "size": 5528
    },
    "archive/Winter 2023/CS530/Project/Graphical User Interfaces(EvaluationReport).docx": {
      "key": "90ef0144d4ab48d4a7eb6deb7c2a41007aae44f3c69771a99cbb8c979dc46f37",
      "size": 22476,
      "pdf": true
    },
    "archive/Winter 2023/CS530/Project/REVIEW.md": {
      "key": "72f7ca3dd3f50aa092765f41654a632307c780aa70ac253b45e786b4f9693310",
      "size": 3291
    },
    "archive/Winter 2023/CS530/README.md": {
      "key": "92b18c79d9ff0d1add854926a2dfe1696bc300db67523c3a697814ce4f4fda42",
      "size": 2031
    },
    "archive/Winter 2023/CS530/a0/run.py": {
      "key": "21392f7289f770147b6834458bf49ab34d9435276c1a45705229bebf31d77b8b",
      "size": 262
    },
    "archive/Winter 2023/CS530/a0/static/img/goat1-sm.jpg": {
      "key": "f8e65a01b88d18c5af916b24bb0a03344907037ab52ebea2a1014791b5b78de9",
      "size": 12124
    },
    "archive/Winter 2023/CS530/a0/static/lib/bootstrap/LICENSE.txt": {
      "key": "7bdab4494c73e3d7271a70d395947a9eb2a68f08d98740fc2308843e319298f9",
      "size": 1131
    },
    "archive/Winter 2023/CS530/a0/static/lib/bootstrap/bootstrap.min.css": {
      "key": "7928b5ab63c6e89ee0ee26f5ef201a58c72baf91abb688580a1aa26eb57b3c11",
      "size": 140936
    },
    "archive/Winter 2023/CS530/a0/static/lib/bootstrap/bootstrap.min.css.map": {
      "key": "8babb658756c350028838b148e81e8d99588318f4a5516ac3a8aaacc479e6b97",
      "size": 562427
    },
    "archive/Winter 2023/CS530/a0/static/lib/bootstrap/bootstrap.min.js": {
      "key": "56c12a125b021d21a69e61d7190cefa168d6c28ce715265cea1b3b0112d169c4",
      "size": 51039
    },
    "archive/Winter 2023/CS530/a0/static/lib/bootstrap/bootstrap.min.js.map": {
      "key": "a81b5014e5509a0044044f21bff1e8eee3cfb4d074e8387e827878b29397b46b",
      "size": 176087
    },
    "archive/Winter 2023/CS530/a0/static/lib/jquery/LICENSE.txt": {
      "key": "2b3ed8ba424423a50b023e728530d94bc385cfc7c328ad65a3dfee9c7c0531c5",
      "size": 1605
    },
    "archive/Winter 2023/CS530/a0/static/lib/jquery/jquery.min.js": {
      "key": "160a426ff2894252cd7cebbdd6d6b7da8fcd319c65b70468f10b6690c45d02ef",
      "size": 86927
    },
    "archive/Winter 2023/CS530/a0/static/lib/jquery/jquery.min.map": {
      "key": "d5e886300d32d640f93ff6d79d36a24ca93cbedbd0f080b69d70282351c95f21",
      "size": 132370
    },
    "archive/Winter 2023/CS530/a0/templates/base.html": {
      "key": "9276e52a787ae96a8cfe1f9dcd4135aedb8ee745c679e3f2cd3a802439e347d9",
      "size": 1616
    },
    "archive/Winter 2023/CS530/a0/templates/home.html": {
      "key": "1695409002ad5d75e10ad7d5be3df25cc029383697c5ba140d2e727dfa559558",
      "size": 325
    },
    "archive/Winter 2023/CS530/a1/data/data.txt": {
      "key": "0546a96d96f345be9b025393a763102659e5e5a5bbd6db777595d587d54ad32d",
      "size": 2705
    },
    "archive/Winter 2023/CS530/a1/run.py": {
      "key": "4d88cf82b769c952f1ee47e327c53ca592e24c421f38e5914c24cd7eacc4b063",
      "size": 3197
    },
    "archive/Winter 2023/CS530/a1/static/css/base.css": {
      "key": "e090e5464965f4a91f5dd6e9ac79d21016449f1db1d4eecb3ffc705d0da93d8a",
      "size": 1668
    },
    "archive/Winter 2023/CS530/a1/static/img/bike-icon.svg": {
      "key": "c7823eb194d98f99918d02fb0ecd3c1de094b4a90702d53ddf1ac7d7ed6fbc99",
      "size": 2678
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/euromini.jpg": {
      "key": "9c32b7acf0467684cf55833a8b882fe6527ab58326c8610cfbcc25172e5e50d7",
      "size": 128312
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/huffy.jpg": {
      "key": "e456c4eff54e571f0a8470f39959275bae4b35f374c0d9297a4b9e5a09ab79dd",
      "size": 7884
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/mongoose.jpg": {
      "key": "230ffb4aab1efb31b6f10dac4085a0404b9115edbb002a9ed3b0b602a69fe4c9",
      "size": 10474
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/razor.jpg": {
      "key": "a5212c807d20d3a7b78cf34975ff72584741a6bccfc0f2f0d92a5757621d2b7f",
      "size": 10053
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/roadmaster.jpg": {
      "key": "a5705d01e7fbcf5e2e795a4954c4fa9949e48356e80f9685094f9898951b61cb",
      "size": 11147
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/shaofu.jpg": {
      "key": "0a6dbe816cccc7db2cd8325fde4b16fd63067fb1cca3553a4370a324e67b54df",
      "size": 7720
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/sixthreezero.jpg": {
      "key": "0a8eff32504eba85cae1014ed43a9377b3b40090865b7653a0112acb58e27ba1",
      "size": 10788
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/swagtron.jpg": {
      "key": "e9a1525a997125b5bdd440ec5a0e86d61819ae957b86b9be0ebfdcfd87f4b70f",
      "size": 5549
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/tricycle.jpg": {
      "key": "cde5e9f83f583807a3c095a2ca685bec221c26f4c1a8b7a60467165aa161ebcf",
      "size": 8112
    },
    "archive/Winter 2023/CS530/a1/static/img/bikes/unicycle.jpg": {
      "key": "895f9822c7e9bcc6ca264837b34c1f87b03b2e66532cd2b40e80b51c99e122b1",
      "size": 4997
    },
    "archive/Winter 2023/CS530/a1/static/img/goat0.png": {
      "key": "86d825e0a8a861f1f55b479f8ca7659b3a77e5fb63430fa7df09875bdbea768b",
      "size": 90113
    },
    "archive/Winter 2023/CS530/a1/static/img/goat1.jpg": {
      "key": "13671e16cfcebb50c0f53c6984c318f2920dafa3ade7db580e5efe9c9f2a56ed",
      "size": 33095
    },
    "archive/Winter 2023/CS530/a1/static/img/philly.jpg": {
      "key": "7f640565cc35b8be9eba8998b4484b5226b80322fc0e3b5d86cc5be2fed5c49d",
      "size": 89378
    },
    "archive/Winter 2023/CS530/a1/static/lib/bootstrap/LICENSE.txt": {
      "key": "7bdab4494c73e3d7271a70d395947a9eb2a68f08d98740fc2308843e319298f9",
      "size": 1131
    },
    "archive/Winter 2023/CS530/a1/static/lib/bootstrap/bootstrap.min.css": {
      "key": "7928b5ab63c6e89ee0ee26f5ef201a58c72baf91abb688580a1aa26eb57b3c11",
      "size": 140936
    },
    "archive/Winter 2023/CS530/a1/static/lib/bootstrap/bootstrap.min.css.map": {
      "key": "8babb658756c350028838b148e81e8d99588318f4a5516ac3a8aaacc479e6b97",
      "size": 562427
    },
    "archive/Winter 2023/CS530/a1/static/lib/bootstrap/bootstrap.min.js": {
      "key": "56c12a125b021d21a69e61d7190cefa168d6c28ce715265cea1b3b0112d169c4",
      "size": 51039
    },
    "archive/Winter 2023/CS530/a1/static/lib/bootstrap/bootstrap.min.js.map": {
      "key": "a81b5014e5509a0044044f21bff1e8eee3cfb4d074e8387e827878b29397b46b",
      "size": 176087
    },
    "archive/Winter 2023/CS530/a1/static/lib/jquery/LICENSE.txt": {
      "key": "2b3ed8ba424423a50b023e728530d94bc385cfc7c328ad65a3dfee9c7c0531c5",
      "size": 1605
    },
    "archive/Winter 2023/CS530/a1/static/lib/jquery/jquery.min.js": {
      "key": "160a426ff2894252cd7cebbdd6d6b7da8fcd319c65b70468f10b6690c45d02ef",
      "size": 86927
    },
    "archive/Winter 2023/CS530/a1/static/lib/jquery/jquery.min.map": {
      "key": "d5e886300d32d640f93ff6d79d36a24ca93cbedbd0f080b69d70282351c95f21",
      "size": 132370
    },
    "archive/Winter 2023/CS530/a1/static/lib/popper/LICENSE.txt": {
      "key": "2961310ed05cd9373a08b8191c071425a7fede0ca5d807ca38fa5f5f61c5b834",
      "size": 1128
    },
    "archive/Winter 2023/CS530/a1/static/lib/popper/popper.min.js": {
      "key": "3675f226f985b64eea6ae8544d5496a32d19993aae1ac4a3fa101263ef3206f7",
      "size": 18994
    },
    "archive/Winter 2023/CS530/a1/static/lib/popper/popper.min.js.map": {
      "key": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
      "size": 2
    },
    "archive/Winter 2023/CS530/a1/templates/about.html": {
      "key": "f2c9bece14dc212f35370dab3f63018bb6558b3592a7f16dd1a3db88f59ea51e",
      "size": 513
    },
    "archive/Winter 2023/CS530/a1/templates/base.html": {
      "key": "13aca82acbef1acd990da8602ae8f40153c89211e284d2a7709ebe638cc7ad52",
      "size": 2459
    },
    "archive/Winter 2023/CS530/a1/templates/bikes.html": {
      "key": "075855b6c1077f497cf03efafb14ebb56ccfd414ae3f806623e6a85ecf8a14bb",
      "size": 1181
    },
    "archive/Winter 2023/CS530/a1/templates/home.html": {
      "key": "ea3cc703ab4204a5fbc0e36f9f8d2b74a8fbd75344e1ea4fc35834f6df9a4d0b",
      "size": 671
    },
    "archive/Winter 2023/CS530/a2/bikes.db": {
      "key": "11bcfd7b7fe6976f33ef6b1a71fb26fd694ec62f7405632d61ca7f1a71cd5611",
      "size": 12288,
      "summary": {
        "title": "SQLite table definitions",
        "text": "CREATE TABLE \"bikes\" (\n\t\"id\"\tTEXT,\n\t\"name\"\tTEXT NOT NULL,\n\t\"wheels\"\tINTEGER,\n\t\"size\"\tINTEGER,\n\t\"motor\"\tINTEGER,\n\t\"folding\"\tINTEGER,\n\t\"image\"\tTEXT,\n\t\"available\"\tINTEGER,\n\tPRIMARY KEY(\"id\")\n)"
      }
    },
    "archive/Winter 2023/CS530/a2/db.py": {
      "key": "4c1c48cea3bee63c56c0311f6fe2750e253f9ca3474293720a8621a1bd52a76f",
      "size": 1384
    },
    "archive/Winter 2023/CS530/a2/dev/bikes.csv": {
      "key": "e6e22b9c51f46a3d5746f8d97774344f3e196fb4944239c99ee2b4e861d3197c",
      "size": 999
    },
    "archive/Winter 2023/CS530/a2/dev/create_db.txt": {
      "key": "a56cf85e1038b0cb189d0c10d032ac1eef0fb0e23a455510118349372b22c663",
      "size": 233
    },
    "archive/Winter 2023/CS530/a2/dev/rebuild.sql": {
      "key": "2ef6b3f562865e6789c55f47e1882263b977862679cfea7efff9b6093699ea2d",
      "size": 447
    },
    "archive/Winter 2023/CS530/a2/run.py": {
      "key": "6893f6111d0425e09bb6b6cfcee295064f8334244a0db5f13e2ebe216ab2c0d7",
      "size": 2046
    },
    "archive/Winter 2023/CS530/a2/static/css/base.css": {
      "key": "bf9a5a0bf094af64eb5a3fda5fa24cdbab4ffecbda2a89b68c2f5d0d8506669b",
      "size": 2282
    },
    "archive/Winter 2023/CS530/a2/static/img/bike-icon.svg": {
      "key": "c7823eb194d98f99918d02fb0ecd3c1de094b4a90702d53ddf1ac7d7ed6fbc99",
      "size": 2678
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/euromini.jpg": {
      "key": "9c32b7acf0467684cf55833a8b882fe6527ab58326c8610cfbcc25172e5e50d7",
      "size": 128312
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/huffy.jpg": {
      "key": "e456c4eff54e571f0a8470f39959275bae4b35f374c0d9297a4b9e5a09ab79dd",
      "size": 7884
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/mongoose.jpg": {
      "key": "230ffb4aab1efb31b6f10dac4085a0404b9115edbb002a9ed3b0b602a69fe4c9",
      "size": 10474
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/razor.jpg": {
      "key": "a5212c807d20d3a7b78cf34975ff72584741a6bccfc0f2f0d92a5757621d2b7f",
      "size": 10053
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/roadmaster.jpg": {
      "key": "a5705d01e7fbcf5e2e795a4954c4fa9949e48356e80f9685094f9898951b61cb",
      "size": 11147
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/shaofu.jpg": {
      "key": "0a6dbe816cccc7db2cd8325fde4b16fd63067fb1cca3553a4370a324e67b54df",
      "size": 7720
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/sixthreezero.jpg": {
      "key": "0a8eff32504eba85cae1014ed43a9377b3b40090865b7653a0112acb58e27ba1",
      "size": 10788
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/swagtron.jpg": {
      "key": "e9a1525a997125b5bdd440ec5a0e86d61819ae957b86b9be0ebfdcfd87f4b70f",
      "size": 5549
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/tricycle.jpg": {
      "key": "cde5e9f83f583807a3c095a2ca685bec221c26f4c1a8b7a60467165aa161ebcf",
      "size": 8112
    },
    "archive/Winter 2023/CS530/a2/static/img/bikes/unicycle.jpg": {
      "key": "895f9822c7e9bcc6ca264837b34c1f87b03b2e66532cd2b40e80b51c99e122b1",
      "size": 4997
    },
    "archive/Winter 2023/CS530/a2/static/img/philly.jpg": {
      "key": "7f640565cc35b8be9eba8998b4484b5226b80322fc0e3b5d86cc5be2fed5c49d",
      "size": 89378
    },
    "archive/Winter 2023/CS530/a2/static/js/rentView.js": {
      "key": "b93a046a990e67fedc28de1d2bf0c4571bf7453653bb05412daa00235368e66d",
      "size": 3286
    },
    "archive/Winter 2023/CS530/a2/static/lib/bootstrap/LICENSE.txt": {
      "key": "7bdab4494c73e3d7271a70d395947a9eb2a68f08d98740fc2308843e319298f9",
      "size": 1131
    },
    "archive/Winter 2023/CS530/a2/static/lib/bootstrap/bootstrap.min.css": {
      "key": "7928b5ab63c6e89ee0ee26f5ef201a58c72baf91abb688580a1aa26eb57b3c11",
      "size": 140936
    },
    "archive/Winter 2023/CS530/a2/static/lib/bootstrap/bootstrap.min.css.map": {
      "key": "8babb658756c350028838b148e81e8d99588318f4a5516ac3a8aaacc479e6b97",
      "size": 562427
    },
    "archive/Winter 2023/CS530/a2/static/lib/bootstrap/bootstrap.min.js": {
      "key": "56c12a125b021d21a69e61d7190cefa168d6c28ce715265cea1b3b0112d169c4",
      "size": 51039
    },
    "archive/Winter 2023/CS530/a2/static/lib/bootstrap/bootstrap.min.js.map": {
      "key": "a81b5014e5509a0044044f21bff1e8eee3cfb4d074e8387e827878b29397b46b",
      "size": 176087
    },
    "archive/Winter 2023/CS530/a2/static/lib/jquery/LICENSE.txt": {
      "key": "2b3ed8ba424423a50b023e728530d94bc385cfc7c328ad65a3dfee9c7c0531c5",
      "size": 1605
    },
    "archive/Winter 2023/CS530/a2/static/lib/jquery/jquery.min.js": {
      "key": "160a426ff2894252cd7cebbdd6d6b7da8fcd319c65b70468f10b6690c45d02ef",
      "size": 86927
    },
    "archive/Winter 2023/CS530/a2/static/lib/jquery/jquery.min.map": {
      "key": "d5e886300d32d640f93ff6d79d36a24ca93cbedbd0f080b69d70282351c95f21",
      "size": 132370
    },
    "archive/Winter 2023/CS530/a2/static/lib/popper/LICENSE.txt": {
      "key": "2961310ed05cd9373a08b8191c071425a7fede0ca5d807ca38fa5f5f61c5b834",
      "size": 1128
    },
    "archive/Winter 2023/CS530/a2/static/lib/popper/popper.min.js": {
      "key": "3675f226f985b64eea6ae8544d5496a32d19993aae1ac4a3fa101263ef3206f7",
      "size": 18994
    },
    "archive/Winter 2023/CS530/a2/static/lib/popper/popper.min.js.map": {
      "key": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
      "size": 2
    },
    "archive/Winter 2023/CS530/a2/templates/about.html": {
      "key": "b2a4363d2ba4b685ee238e946afa355d3750b3550d6daa05c86a9a6ad72756ba",
      "size": 513
    },
    "archive/Winter 2023/CS530/a2/templates/base.html": {
      "key": "62cfd5df5e417723a6d4cb56deb0188d7f110dbba6e0ef3e2431baca385abfaf",
      "size": 2467
    },
    "archive/Winter 2023/CS530/a2/templates/home.html": {
      "key": "bbfb51d6f59948eb1827cce570662d2a995c4831fe42eae22327c49c3e78a520",
      "size": 666
    },
    "archive/Winter 2023/CS530/a2/templates/rent.html": {
      "key": "71b488a749bcd4d9f2388d3a40721d531322a3a8e9d898cb08fe38d0634ae8c2",
      "size": 993
    },
    "archive/Winter 2023/CS530/a2/test_rent.py": {
      "key": "dbd53c23066b18bd3fb714fb149092afd672c015c4f2f8adc9bf7d34d260a619",
      "size": 5288
    },
    "archive/Winter 2023/CS530/check_browser.cjs": {
      "key": "c0c4b7cb71c2bb0403034b9909df80bbf2fb4aef4df16c83e5767e0c803d3d59",
      "size": 4937
    },
    "archive/Winter 2023/CS530/check_browser.py": {
      "key": "92fb13c46c9df13930521a90d5133dde954ae916708262b0e64a4a33dda9bc1e",
      "size": 972
    },
    "archive/Winter 2023/CS543/A1/Screenshot 2023-03-30 at 7.22.40 AM.png": {
      "key": "ac49650a5ca26aed5d02ee33f020c295b2b3ee11108eac91fe521e6e341be8d1",
      "size": 135399
    },
    "archive/Winter 2023/CS543/A1/dis.c": {
      "key": "f412dacf868e78f8c292ffc1fbf55d164b676007943d77930376e85a356341ed",
      "size": 18070
    },
    "archive/Winter 2023/CS543/A2/Screenshot 2023-03-30 at 7.23.07 AM.png": {
      "key": "6db0ee1213f2c18d0a9cb6581bd2a1b62b2e4d3f5e64d2c214728e185d275ee8",
      "size": 223018
    },
    "archive/Winter 2023/CS543/A2/devprog.c": {
      "key": "e72cbb9902c2a2071ec182734230489b40f27e9c7318b043ad514ca89fbfb737",
      "size": 26706
    },
    "archive/Winter 2023/CS543/A2/dis.c": {
      "key": "5ce31df95c7cc2ddcdde061e8da8ed33125d7bf48d259a6602abd137bffe401b",
      "size": 18414
    },
    "archive/Winter 2023/CS543/A2/quantum.h": {
      "key": "120fab3aa359ef8065909cec058fcaa05a0d33fd55da688de351b549a88bb239",
      "size": 139
    },
    "archive/Winter 2023/CS543/A2/test1.b": {
      "key": "8d0468ea5f22dd8559ee6d89b1af6a00b60d8f2cf37e56908531572b5e8a8cd5",
      "size": 315
    },
    "archive/Winter 2023/CS543/A3/alloc.c": {
      "key": "0dfd029987d7d181d6709dd8fea47dc028028286dbdda10ca3ff9ce6c56115e7",
      "size": 18553
    },
    "archive/Winter 2023/CS543/A4/kbd.c": {
      "key": "7a8c03464b1a83c83a28e5f3ceaca6d9b005c25a4ed8bf37edbc710b6c249b6f",
      "size": 11100
    },
    "archive/Winter 2023/CS543/A5/devskel.c": {
      "key": "f6a33d6c2055265f781e3f8a7bad508d4f5d9ff00d658dfc1b438651a6b1a794",
      "size": 4231
    },
    "archive/Winter 2023/CS543/COURSEWORK.md": {
      "key": "30c38221197b2bd5b822f36d95179ec56f507ea017d22e98d69ecc238cf0017c",
      "size": 16720
    },
    "archive/Winter 2023/CS543/README.md": {
      "key": "802a758da2014a283558919ccefad101c751ff8e9e226115131743541a4bd409",
      "size": 3172
    },
    "archive/Winter 2023/CS543/Written work/CS543 Final.docx": {
      "key": "6e15a57ba24e7959deae3eebada5c00060b3cf9f5adb5e069cde4032f8447b13",
      "size": 38025,
      "pdf": true
    },
    "archive/Winter 2023/CS543/Written work/Midterm OS.docx": {
      "key": "c58f2b23bd4caca8a44a092847069c978a41ab7fdd7f73d5198163790725f2a0",
      "size": 27819,
      "pdf": true
    },
    "archive/Winter 2023/CS543/Written work/Problem Set 1 CS543.docx": {
      "key": "8f70709729846b421dee81653e88703f1c22ab396914cd3d0f31b68d69d836b8",
      "size": 121383,
      "pdf": true
    },
    "archive/Winter 2023/CS543/Written work/Problem Set 2 CS543.docx": {
      "key": "f951f7d8b1731ff65c570bd5ce9bc5906ed9da0694402d7636dbbd9833e210d6",
      "size": 21531,
      "pdf": true
    },
    "archive/Winter 2023/CS543/Written work/p2.png": {
      "key": "c80d67d8ccd50ddb04631f9103b3950b278823008a142e100948894319a8d7d8",
      "size": 76486
    },
    "archive/Winter 2023/CS543/check_coursework.py": {
      "key": "897987f445d8c8322c05c1d5b30fa1252cbde65511175324676935be13024471",
      "size": 5625
    },
    "archive/Winter 2023/CS543/exam_controller.c": {
      "key": "fc31f94192b6a8be1f1f7606aeb95caf648787ab4ae184cd522b2fdc569223f7",
      "size": 4422
    },
    "archive/Winter 2023/CS543/integration/README.md": {
      "key": "eab2f41bf0cabfc0abc2fab5f7aaf1faace05ed75dfe87bae3d477153451361f",
      "size": 6831
    },
    "archive/Winter 2023/CS543/integration/build.py": {
      "key": "a290e28f9624768b74b84b543bcb295e1e3fc017dcd21dc819dc04f53007adaa",
      "size": 6073
    },
    "archive/Winter 2023/CS543/integration/build.txt": {
      "key": "842951d20f92228969c8ee499a3b0574d31db9fca1b5dcccf7b554e3abf0087f",
      "size": 1824
    },
    "archive/Winter 2023/CS543/integration/check.b": {
      "key": "798eced78c6b63928e8e728fe8295945cdc51efdb197cb9a59c684ced03f142e",
      "size": 1167
    },
    "archive/Winter 2023/CS543/integration/course.sha256": {
      "key": "03d4d37a5a879f6c46fe73f2281ff92b978e19741fabc192643bbbcbe6245c9c",
      "size": 1743
    },
    "archive/Winter 2023/CS543/integration/debian.sha256": {
      "key": "e0cc9f2273c98519473236b817d2ffbfce8d2c7fa00f5aa5bf7085f101aa449b",
      "size": 5283
    },
    "archive/Winter 2023/CS543/integration/extended.txt": {
      "key": "6b074e2b66499e6ae443114084f92c60e236ac3e79c99dd4fadcfff8891b6536",
      "size": 1734
    },
    "archive/Winter 2023/CS543/integration/guest-init": {
      "key": "c5a49d72f23e6534fa1dcd98ee142a3f7477ead005f6119b0110c6227d38d6f2",
      "size": 3146
    },
    "archive/Winter 2023/CS543/integration/host_checks.c": {
      "key": "e8c43693568da304e36e7d07e7e9ed28a04bcc9f22848ff9dafd0cfa4f20b20d",
      "size": 4525
    },
    "archive/Winter 2023/CS543/integration/host_checks.py": {
      "key": "311b72055405e85a95f8f1189cdcdda0ed8b0600d727a4431982b0107ba9e243",
      "size": 1525
    },
    "archive/Winter 2023/CS543/integration/native.sh": {
      "key": "d30bc4750f5079677fbf0673b48142b6b68a1f3644925109ca136f2b5ab99340",
      "size": 1599
    },
    "archive/Winter 2023/CS543/integration/pc.py": {
      "key": "26288c12f7a650dcf2f13243a775872e44c86edaaff80582bfb6c58083e84df7",
      "size": 6359
    },
    "archive/Winter 2023/CS543/integration/pc.txt": {
      "key": "b2cfa654dd123cd7f0d263c1582a20778cba1f59470ba4e55ec7449cb398ce7e",
      "size": 711
    },
    "archive/Winter 2023/CS543/test_written.py": {
      "key": "2f05b955ceed3419a3af3438bb0e8f41e999549488589e55912dc414dbbc8841",
      "size": 2320
    },
    "archive/Winter 2023/README.md": {
      "key": "82b5fa001a9a312a3494d7c31ec18f8a4d8a92e36e696689616f735e3d9dff90",
      "size": 1410
    },
    "archive/run-coursework": {
      "key": "cf67c7e5ab6f9c561165311be9f3ae9487ab51dbc78f589ede47c48699f0186a",
      "size": 432
    }
  }
};
