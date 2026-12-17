-- New practice implementation of the alternate A3 diagram.
-- Load all related records in one transaction. Required participation
-- uses deferred references to an existing member of each relationship.
CREATE SCHEMA university;
SET search_path = university;

CREATE TABLE faculty (
    name text PRIMARY KEY,
    research_focus text NOT NULL,
    primary_department text NOT NULL
);

CREATE TABLE department (
    name text PRIMARY KEY,
    address text NOT NULL,
    head text NOT NULL
);

CREATE TABLE appointment (
    faculty_name text REFERENCES faculty,
    department_name text REFERENCES department,
    PRIMARY KEY (faculty_name, department_name)
);

ALTER TABLE faculty ADD CONSTRAINT faculty_has_appointment
    FOREIGN KEY (name, primary_department) REFERENCES appointment
    DEFERRABLE INITIALLY DEFERRED;
ALTER TABLE department ADD CONSTRAINT head_has_appointment
    FOREIGN KEY (head, name) REFERENCES appointment
    DEFERRABLE INITIALLY DEFERRED;

CREATE TABLE course (
    number text PRIMARY KEY,
    name text NOT NULL,
    department_name text NOT NULL REFERENCES department,
    enrolled_uid text NOT NULL
);

CREATE TABLE section (
    course_number text REFERENCES course,
    section_number integer,
    room text NOT NULL,
    class_size integer NOT NULL CHECK (class_size >= 0),
    instructor text NOT NULL REFERENCES faculty,
    PRIMARY KEY (course_number, section_number)
);

CREATE TABLE student (
    uid text PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL,
    department_name text NOT NULL REFERENCES department,
    student_type text NOT NULL,
    major text,
    advisor text REFERENCES faculty,
    ta_course text REFERENCES course,
    enrolled_course text NOT NULL,
    CONSTRAINT student_subtype CHECK (
        (student_type = 'undergraduate' AND major IS NOT NULL AND btrim(major) <> ''
         AND advisor IS NULL AND ta_course IS NULL)
        OR (student_type = 'graduate' AND major IS NULL)
    )
);

CREATE TABLE enrollment (
    uid text REFERENCES student,
    course_number text,
    section_number integer NOT NULL,
    grade text,
    PRIMARY KEY (uid, course_number),
    CONSTRAINT enrollment_section FOREIGN KEY (course_number, section_number) REFERENCES section
);

ALTER TABLE student ADD CONSTRAINT student_has_enrollment
    FOREIGN KEY (uid, enrolled_course) REFERENCES enrollment
    DEFERRABLE INITIALLY DEFERRED;
ALTER TABLE course ADD CONSTRAINT course_has_enrollment
    FOREIGN KEY (enrolled_uid, number) REFERENCES enrollment
    DEFERRABLE INITIALLY DEFERRED;

CREATE VIEW undergraduate AS
    SELECT uid, major FROM student WHERE student_type = 'undergraduate';
CREATE VIEW graduate AS
    SELECT uid, advisor, ta_course FROM student WHERE student_type = 'graduate';
CREATE VIEW section_assistant AS
    SELECT graduate.uid, section.course_number, section.section_number
    FROM graduate JOIN section ON graduate.ta_course = section.course_number;
