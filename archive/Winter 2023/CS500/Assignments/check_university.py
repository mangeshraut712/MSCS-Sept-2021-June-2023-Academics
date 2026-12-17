"""Tests invoked by check_sql.py against its temporary PostgreSQL cluster."""
import subprocess as sp
from pathlib import Path


def check(psql):
    root = Path(__file__).resolve().parent
    for file in ("university.sql", "university_example.sql"):
        sp.run([*psql, "-f", root / file], check=True)

    def execute(sql):
        return sp.run([*psql, "-At", "-c", "SET search_path=university; " + sql],
                      text=True, capture_output=True)

    def expect(sql, expected):
        result = execute(sql)
        assert result.returncode == 0, result.stderr
        assert result.stdout.strip() == expected, result.stdout

    expect("SELECT * FROM section_assistant ORDER BY section_number", "g1|CS461|1\ng1|CS461|2")
    expect("SELECT count(*) FROM appointment WHERE faculty_name='Lin'", "2")
    expect("SELECT count(DISTINCT instructor) FROM section WHERE course_number='CS461'", "2")
    expect("SELECT count(*) FROM undergraduate", "1")
    expect("SELECT count(*) FROM graduate", "1")
    # Run the two published practice answers verbatim to catch documentation drift.
    practice = (root.parent / "COURSEWORK.md").read_text().split("## New midterm practice", 1)[1]
    first, second = practice.split("```sql", 1)[1].split("```", 1)[0].strip().split("\n\n")
    expect(first, "Chen")
    expect(second, "g1|M101\nu1|M101")
    invalid = [
        ("UPDATE student SET ta_course='CS461' WHERE uid='u1'", "student_subtype"),
        ("UPDATE student SET advisor='Lin' WHERE uid='u1'", "student_subtype"),
        ("UPDATE student SET major=' ' WHERE uid='u1'", "student_subtype"),
        ("UPDATE student SET major='CS' WHERE uid='g1'", "student_subtype"),
        ("UPDATE student SET student_type='other' WHERE uid='g1'", "student_subtype"),
        ("UPDATE student SET advisor='Absent' WHERE uid='g1'", "student_advisor_fkey"),
        ("UPDATE department SET head='Chen' WHERE name='MATH'", "head_has_appointment"),
        ("DELETE FROM appointment WHERE faculty_name='Chen'", "faculty_has_appointment"),
        ("INSERT INTO enrollment VALUES ('u1','CS461',2,NULL)", "enrollment_pkey"),
        ("UPDATE enrollment SET section_number=2 WHERE course_number='M101'", "enrollment_section"),
        ("UPDATE section SET instructor=NULL", "instructor"),
        ("UPDATE section SET class_size=-1", "section_class_size_check"),
        ("UPDATE student SET ta_course='Missing' WHERE uid='g1'", "student_ta_course_fkey"),
        ("INSERT INTO course VALUES ('EMPTY','Unused','CS','u1')", "course_has_enrollment"),
        ("UPDATE student SET enrolled_course='M101' WHERE uid='u1'; "
         "DELETE FROM enrollment WHERE course_number='CS461'", "course_has_enrollment"),
        ("INSERT INTO student VALUES ('g2','Bea','b@example.org','CS','graduate',NULL,NULL,NULL,'M101')",
         "student_has_enrollment"),
    ]
    for sql, diagnostic in invalid:
        result = execute(f"BEGIN; {sql}; COMMIT;")
        assert result.returncode and diagnostic in result.stderr, (sql, result.stderr)
    # Change the referenced enrollment and delete the old one atomically.
    expect("""BEGIN;
        DELETE FROM enrollment WHERE course_number='CS461';
        INSERT INTO enrollment VALUES ('g1','CS461',2,NULL);
        UPDATE course SET enrolled_uid='g1' WHERE number='CS461';
        UPDATE student SET enrolled_course='M101' WHERE uid='u1';
        UPDATE student SET ta_course=NULL WHERE uid='g1';
        COMMIT;
        SELECT c.enrolled_uid, e.section_number, s.enrolled_course,
               (SELECT count(*) FROM section_assistant)
        FROM course c JOIN enrollment e ON (c.number,c.enrolled_uid)=(e.course_number,e.uid)
        CROSS JOIN student s WHERE c.number='CS461' AND s.uid='u1'""", "g1|2|M101|0")
    print(f"University checks passed, 8 positive cases and {len(invalid)} expected failures")
