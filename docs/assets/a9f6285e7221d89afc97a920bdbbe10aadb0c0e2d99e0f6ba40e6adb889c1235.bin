-- Fictional course records for the practice schema.
BEGIN;
SET LOCAL search_path = university;
INSERT INTO faculty VALUES
    ('Lin','Databases','CS'), ('Patel','Probability','MATH'), ('Chen','Systems','CS');
INSERT INTO department VALUES
    ('CS','East Hall','Lin'), ('MATH','West Hall','Patel');
INSERT INTO appointment VALUES
    ('Lin','CS'), ('Lin','MATH'), ('Patel','MATH'), ('Chen','CS');
INSERT INTO course VALUES
    ('CS461','Database Systems','CS','u1'), ('M101','Probability','MATH','g1');
INSERT INTO section VALUES
    ('CS461',1,'E101',30,'Lin'), ('CS461',2,'W211',30,'Patel'),
    ('M101',1,'W211',30,'Patel');
INSERT INTO student VALUES
    ('u1','Alex','alex@example.org','CS','undergraduate','Computing',NULL,NULL,'CS461'),
    ('g1','Sam','sam@example.org','CS','graduate',NULL,'Lin','CS461','M101');
INSERT INTO enrollment VALUES
    ('u1','CS461',1,'A'), ('u1','M101',1,'B'), ('g1','M101',1,NULL);
COMMIT;
