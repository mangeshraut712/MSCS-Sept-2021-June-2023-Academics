# CS 500 · Winter 2023 coursework review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The archive contains three numbered assignments and two distinct versions of Assignment 3. No week 0 exercise, weekly mapping, midterm, final or separate course project was found. The Papers directory contains no coursework.

## SQL assignments

Run `python3 Assignments/check_sql.py` from here with PostgreSQL tools on PATH. The [test](Assignments/check_sql.py) starts a temporary socket-only cluster and loads the [course data](Assignments/set_a1.sql) there. On 17 December 2026, PostgreSQL 14.25 matched every row and duplicate in all 20 archived result sets after trimming padding. Archived comparisons ignore ordering. The revised A1 checks also verify the requested sort keys, and revised A2 checks city ranking.

| Assignment | Results |
| --- | --- |
| [A1](Assignments/a1.sql) | Q1–10 returned 8, 3, 47, 2, 9, 11, 5, 8, 13 and 6 rows. Q6 follows the [archived key](Assignments/a1answers.sql) and uses plural “bottles”. Using `LIKE '%bottle%'` would also include Chartreuse verte (“750 cc per bottle”). |
| [Revised A1](Assignments/a1-review.sql) | Q1 lists even unused categories. Q6 accepts singular and plural bottles, yielding 12 products. Q9 converts freight to decimal before applying tax. For order 10691, 810.05 × 1.10 = 891.055, which rounds to 891.06. The archived floating-point calculation returned 891.05. All other supplied rows agree. |
| [A2](Assignments/a2.sql) | Q1–10 returned 8, 8, 1, 1, 8, 1, 1, 10, 1 and 6 rows. Order 10332 totaled 1,786.88 before freight. London had six companies. |
| [Revised A2](Assignments/a2-review.sql) | All ten results still match the [key](Assignments/a2answers.sql). Q1 and Q2 retain categories with zero products via a left join and a count of non-null product IDs. Q5 counts orders by customer ID so two accounts with the same name and five orders each cannot qualify together. Q8 excludes unknown cities. Q9 rounds discounted lines to cents before adding them, matching the archived method. Two half-price lines at 1.01 each total 1.02 under this convention. Tests add an empty category and two companies without a city. Q7 uses NOT EXISTS so an order with a null customer ID leaves the count at 24. Q10 returns all leaders, verified with six additional companies in a second city. |

## A3 transaction schedules

[Original prompt](Assignments/A3.docx) · [Archived response](Assignments/a3answers.docx) · [Corrected text answers](Assignments/a3.txt) · [Recompute the table](Assignments/check_schedules.py)

Run `python3 Assignments/check_schedules.py`. The check compares every computed pair and serial order with the table below and checks the text answers including the read–write–read triples. Each pair gives the item and chronological operation positions across transactions. RW means a read followed by a write. The worksheet reserves “unrepeatable read” for the full read–write–read pattern, which occurs in Q5 at 1,2,3 on A, Q6 at 0,1,3 on A and Q8 at 1,2,6 and 1,3,6 on B. The archived response labels some read–write pairs as write–read. Its eight serializability conclusions agree with the recomputation. A cycle rules out a conflict-equivalent serial schedule.

| Q | RW | WR | WW | Serial order |
|---|---|---|---|---|
| 1 | — | B(0,2) A(3,4) A(5,6) | B(0,1) A(3,5) | Cycle |
| 2 | A(1,2) A(1,5) | — | B(0,3) B(0,4) A(2,6) A(5,6) | Cycle |
| 3 | A(1,5) | A(0,6) | A(0,5) | T1 → T2 |
| 4 | A(1,4) A(1,6) A(2,4) A(2,6) A(3,4) A(3,6) | — | — | T1 → T2 |
| 5 | A(1,2) | A(2,3) | — | Cycle |
| 6 | A(0,1) | A(1,3) A(2,6) | A(1,2) B(4,5) | Cycle |
| 7 | — | A(0,4) A(2,4) | A(0,3) A(0,5) A(2,3) A(2,5) | T1 → T2 |
| 8 | B(1,2) B(1,3) | B(2,6) B(3,6) | A(4,5) A(5,7) | Cycle |

## A3 university design

Mangesh Raut · Revised conceptual model for the [alternate assignment](Assignments/A3%20New.docx). The original narrative understates how many students and courses a department can have and excludes faculty cross-listing.

```mermaid
erDiagram
    DEPARTMENT ||--o{ STUDENT : admits
    DEPARTMENT ||--o{ COURSE : offers
    FACULTY ||--o{ DEPARTMENT : heads
    FACULTY }|--|{ DEPARTMENT : joins
    FACULTY ||--o{ SECTION : teaches
    COURSE ||--|{ SECTION : contains
    STUDENT ||--o| UNDERGRADUATE : subtype
    STUDENT ||--o| GRADUATE : subtype
    FACULTY o|--o{ GRADUATE : advises
    COURSE o|--o{ GRADUATE : assisted_by
    STUDENT ||--|{ ENROLLMENT : earns
    SECTION ||--o{ ENROLLMENT : receives
    STUDENT {
        string uid PK
        string name
        string email
    }
    UNDERGRADUATE {
        string uid PK
        string major
    }
    GRADUATE {
        string uid PK
    }
    FACULTY {
        string name PK
        string research_focus
    }
    DEPARTMENT {
        string name PK
        string address
    }
    COURSE {
        string number PK
        string name
    }
    SECTION {
        string course_number PK
        int section_number PK
        string room
        int class_size
    }
    ENROLLMENT {
        string uid PK
        string course_number PK
        int section_number
        string grade
    }
```

Each student belongs to exactly one subtype. Course numbers are assumed unique. Enrollment references a section by course and section number. Its key allows one section per student per course across departments. Each offered course requires at least one enrollment across its sections and at least one instructor through those sections. Faculty may hold multiple appointments. A graduate assistant serves at most one course and covers all its sections. A new PostgreSQL implementation is tested locally below.

[Open the offline university diagram](Assignments/university.html). [View the named A3 screenshot](Assignments/university.png). The diagram describes the conceptual entities. The implementation adds columns for required relationships.

## University database implementation

This new project extends the alternate A3 prompt, which asked for a diagram. It is a practice implementation, with fictional records. The original project and exam files remain unavailable.

Run `python3 -B Assignments/check_sql.py` to create an isolated PostgreSQL cluster, check the earlier query results, load the [schema](Assignments/university.sql) and [sample records](Assignments/university_example.sql), and execute the [university tests](Assignments/check_university.py). The runner disables TCP, uses a private socket directory and removes its cluster on exit. No existing database is needed.

- A student has exactly one type. Views expose graduates and undergraduates. Only graduates may hold an assistantship or have an advisor. One course field assigns the assistant across all its sections.
- Each course names one enrolled student, and each student names one enrolled course. Both references point to a real enrollment. These columns provide evidence of participation, with no limit on additional enrollments. A section must reference a faculty member, so a valid enrollment also establishes an instructor.
- Faculty must designate one existing appointment. Additional appointments are allowed. The design assumes a department head holds an appointment there. References to required appointments and enrollments are checked at commit. If the designated record changes, update its reference in the same transaction.
- The model describes one term. A pending grade may be null. Class size is stored as nonnegative metadata. The prompt does not specify a capacity policy.

PostgreSQL 14.25 passed eight positive cases and rejected sixteen invalid transactions. Checks covered cross-department study and staffing, a nonteaching faculty member, repeated section numbers across courses, assistant coverage, subtype rules, invalid assistant courses, negative class sizes, missing enrollment, duplicate sections for one student and atomic reassignment.

## New midterm practice · 10 points

1. **Six points.** Find faculty with no section to teach. Predict the output for the initial sample. Award two points each for the join, null test and result.
2. **Four points.** List students taking a course outside their department and the course number. Award two points for the relationship path and two for the exact rows.

Use the university schema before the test suite's final reassignment. These two queries are exercised by the positive checks.

```sql
SELECT f.name
FROM university.faculty f
LEFT JOIN university.section s ON s.instructor = f.name
WHERE s.instructor IS NULL;

SELECT s.uid, e.course_number
FROM university.enrollment e
JOIN university.student s USING (uid)
JOIN university.course c ON c.number = e.course_number
WHERE c.department_name <> s.department_name
ORDER BY s.uid;
```

The outer join retains Chen with a null instructor match. Both students belong to CS and take the mathematics course. The ordered rows are (g1, M101) and (u1, M101).

## New final practice · 10 points

1. **Four points.** Why use (uid, course_number) as the enrollment key and (course_number, section_number) as the section reference? Award two points per constraint.
2. **Three points.** The only CS461 enrollment is deleted, then g1 enrolls there. What other updates allow commit? Award one point per changed reference and one for timing.
3. **Three points.** For T1 reading A, T2 writing A and T1 reading A again, identify each dependency and decide conflict serializability. Award one point per direction and one for the conclusion.

**Worked answers.** The enrollment key prevents one student from enrolling in two sections of the same course. The composite section reference distinguishes CS461 section 1 from M101 section 1 and rejects nonexistent course–section combinations. During replacement, point CS461's enrolled student to g1 and u1's designated course to the existing M101 enrollment before commit. The last positive test demonstrates this. The first read precedes the write, creating T1 → T2. The write precedes the second read, creating T2 → T1. This cycle rules out conflict serializability.
