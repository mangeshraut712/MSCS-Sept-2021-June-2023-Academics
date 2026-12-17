"""Related archive paths in guide order, independent of original due dates.

Each row covers Weeks 0–10, then midterm, final and course project(s).
Use | for multiple globs. Each pattern must match a Git-tracked file.
"""

AI = "AI Rubix Cube/"
CAREER = "Career materials/"
PRACTICE = "Practice/"
INFO = "Individual work/"
GROUP = "Group study/"
REVIEW = "practice/"
DB = "Assignments/"
EMOTION = "DSCI_521_Group_Project/Final Group Project*/"
VISION = "Final Project CV583/|build/finalproject.pdf|Guides/FINAL.md"


def algorithms(n):
    return f'Handouts/*_{n}_*|build/*_{n}_*'


def vision(n):
    return f'HW{n}/|build/HW{n}.pdf'


MATERIALS = {
    # Fall 2021
    "cs510": [
        "COURSEWORK.md", "Assignment 1/", AI+"Part 1/", AI+"Part 1/", AI+"Part 2/",
        AI, "Othello/", "Othello/", "SentimentAnalysis/", "SentimentAnalysis/",
        "SentimentAnalysis/", "ASSESSMENTS.md", "ASSESSMENTS.md",
        AI+"|Othello/|SentimentAnalysis/",
    ],
    "coop500": ["COOP500*"] * 2 + [CAREER] * 12,
    "cs521-recursion": [
        "COURSEWORK.md", PRACTICE, "*.pptx", "*.pptx", PRACTICE,
        PRACTICE, PRACTICE, PRACTICE, PRACTICE, PRACTICE, PRACTICE,
        PRACTICE, PRACTICE, "Practice/practice_project.py",
    ],
    "se575": [
        "COURSEWORK.md", *[f"A{i}-*" for i in range(1, 9)],
        "final-assignment-*", "Crime Investigation System +*/|swing-check/",
        "practice/MidtermPractice.java", "final-assignment-*",
        "Crime Investigation System*|swing-check/",
    ],
    # Winter 2022
    "cs502": [
        "COURSEWORK.md", REVIEW, REVIEW, *[f"student_homework{i}/" for i in range(3, 11)],
        REVIEW, REVIEW, "LargeSort.java|student_homework7/",
    ],
    "cs504": [
        "COURSEWORK.md", "A1-*|UML/1/", "A2-*|UML/2/", "A3-*|UML/3/", "A4-*",
        "UML/midterm*", "A5-*", "A6-*", "A7-*", "A8-*", "UML/Final/",
        "UML/midterm*", "UML/Final/", "UML/Final/",
    ],
    "dsci501": [
        "DSCI501*", "Homework 1/", "Homework 1/", "Homework 2/", "Homework 2/",
        "Homework 3/", "PRACTICE.md", "Homework 3/", "Homework 4/", "Homework 4/",
        "PRACTICE.md", "PRACTICE.md", "PRACTICE.md", "Homework 4/",
    ],
    "info608": [
        "Course materials/", INFO, INFO, INFO, INFO, "Course materials/",
        GROUP, GROUP, GROUP, GROUP, "Reconstructed final/", INFO,
        "Reconstructed final/", GROUP,
    ],
    # Spring 2022
    "cs501": [
        *[f"Week{i}/" for i in range(10)], "Final/|Proj1Final/|Project2Final/",
        "student_midterm/", "Final/", "Proj1Final/|exponentTimings.java", "Project2Final/",
    ],
    "cs503": [
        "COURSEWORK.md", "practice/early.c", *[f"Week{i}/" for i in range(2, 10)],
        "Final/", "practice/midterm.py", "Final/", "Week6/|Week7/|Week8/|Week9/",
    ],
    "info648": [
        "Course materials/", "Discussions/DISCUSSION*", "Papers/Briefing*",
        "Discussions/DISCUSSION*|Papers/CPT*", "Papers/CPT*", "Discussions/Forum*|Team work/",
        "Course materials/Reflective*", "Data review/", "Discussions/DB4*",
        "Team work/", "Discussions/db-5*|Course materials/Reflective*",
        "Course materials/Reflective*", "Team work/|Course materials/Reflective*", "Team work/",
    ],
    # Summer 2022
    "cs521-algorithms": [
        "COURSEWORK.md", algorithms("hw1"), algorithms("hw1"), algorithms("hw2"),
        algorithms("hw2"), "MIDTERM-PRACTICE.md", algorithms("hw3"), algorithms("hw3"),
        algorithms("hw4"), algorithms("hw4"), algorithms("Final"), "MIDTERM-PRACTICE.md",
        algorithms("Final"), "HeavyHitters.java|practice.py",
    ],
    "dsci521": [
        "assignment-requirements.txt|Guides/", "Assignment 1/module A/", "Assignment 1/module B/",
        "Assignment 1/module C/", "Assignment 2/module-A/|Assignment 2/A2-module-A.ipynb",
        "Assignment 2/module-B/", "Assignment 2/module-C/|Assignment 2/module-D/",
        "Assignment 3/", "Assignment 4/module-A/|Assignment 4/A4-module-A*",
        "Assignment 4/module-B/|Assignment 4/A4-module-B*", EMOTION, "practice_assessments.py",
        "practice_assessments.py", "DSCI_521_Group_Project/|DSCI511 - Term Project/",
    ],
    # Winter 2023
    "cs500": [
        DB+"set_a1.sql", *[DB+"[aA]1*"]*3, *[DB+"[aA]2*"]*3, *[DB+"[aA]3*"]*2,
        DB+"university*", DB+"university*", DB+"[aA]1*|Assignments/[aA]2*",
        DB+"[aA]3*", DB+"university*",
    ],
    "cs530": [
        "COURSEWORK.md", "a0/", "a0/", "a1/", "a1/", "a2/", "a2/", "a2/", "Project/",
        "Project/|a2/", "Project/", "a1/", "a2/", "Project/|a2/",
    ],
    "cs543": [
        "integration/", "A1/", "A2/", "Written work/Problem Set 1*", "A3/",
        "Written work/Midterm*", "Written work/Problem Set 2*|Written work/p2.png",
        "A4/", "A5/", "A5/|integration/", "Written work/CS543 Final*|exam_controller.c",
        "Written work/Midterm*", "Written work/CS543 Final*|exam_controller.c", "A5/|integration/",
    ],
    # Spring 2023
    "cs583": [
        "COURSEWORK.md", vision(1), vision(1), vision(2), vision(2), vision(3),
        vision(4), vision(4), vision(5), vision(5), VISION, "Guides/ASSESSMENTS.md",
        VISION, VISION,
    ],
}

# Links to large resources accompany the matching lessons and assessments.
PACKAGES = {
    "01-cs510-corpus.zip": [8, 9, 10, 13],
    "02-info608-video.zip": [7, 8, 9, 10, 12, 13],
    "04-dsci521-data.zip": [*range(1, 11), 11, 12, 13],
    "04-dsci521-video.zip": [10, 13],
    "05-cs543-inferno.zip": [7, 8, 9, 13],
    "05-cs543-video.zip": [8, 9, 13],
    "06-cs583-images.zip": [8, 9],
    "06-cs583-video.zip": [6, 7],
}
