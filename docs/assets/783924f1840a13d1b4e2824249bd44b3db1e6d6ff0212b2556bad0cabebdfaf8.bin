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

Each student belongs to exactly one subtype. Course numbers are assumed unique. Enrollment references a section by course and section number. Its key allows one section per student per course across departments. Each offered course requires at least one enrollment across its sections and at least one instructor through those sections. Faculty may hold multiple appointments. A graduate assistant serves at most one course and covers all its sections.
