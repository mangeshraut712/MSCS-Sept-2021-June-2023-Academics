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
