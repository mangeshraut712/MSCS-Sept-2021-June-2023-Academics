# MSCS Academics · September 2021 – June 2023

**Drexel University · Philadelphia, PA**

Master of Science in Computer Science · [Mangesh Raut](https://github.com/mangeshraut712)

## [Browse the original academic folders](archive/)

[Course-by-course comparison](archive/COMPARISON.md) · [Download datasets, video and emulator images](archive/DOWNLOADS.md)

The archive follows the six local quarters and 17 course folders. It includes historical assignments, handouts, notebooks, exam documents and course projects. Download the companion ZIPs to restore the large inputs. Start with the study guides below for corrected examples and tests.

I put these labs together to share what I learned during my MSCS. Each one starts with a question you can test. Why can four extra calls save 22 rounds of communication? Why can a dashboard show a decline when a region simply missed a report? How can two different reviews give a model exactly the same input?

This independent study collection covers **six quarters, 16 distinct courses and 17 labs**. CS 521 appears twice because I worked on different topics in Fall 2021 and Summer 2022. The examples combine adapted coursework and new teaching examples. Some use smaller, fictional inputs so you can reproduce the idea without university accounts, private records or large downloads.

## [Browse all assignments, weekly exercises and projects](COURSES.md)

The study edition’s coursework folders contain **512 files**, including **350 exact local copies**. Each of the 17 course folders has a **Week 0–10 guide** with worked checks, a **coursework** folder and a file inventory. Start with a saved solution, compare a revision, then run the checks. The 187 weekly exercises are study prompts. Where the archive is incomplete, the guide marks suggested timing, missing assessments and later practice.

- Compare [original and revised SQL](05-winter-2023/cs500-databases/coursework/) against the same shop records.
- Follow [Java from Week 0 to the final](03-spring-2022/cs501-programming/) or inspect the [Inferno assignments](05-winter-2023/cs543-operating-systems/coursework/).
- Explore eight companion notebooks in [Quantitative Foundations](02-winter-2022/dsci501-quantitative-foundations/coursework/) and [Data Analysis](04-summer-2022/dsci521-data-analysis/coursework/).

[Checksums](resources.sha256) identify files that match the local archive byte for byte. Some had already been corrected. Other public files include extracts, anonymized versions and new exercises. Each course links to its archive.

## Start in five minutes

With Python 3.10 or newer, run this from the repository root. No packages are needed for this first lab.

```sh
python3 check.py 01-fall-2021/cs510-artificial-intelligence
```

Compare the scores for “warm story” and “not warm”. Both are +1.099. The [sentiment lab](01-fall-2021/cs510-artificial-intelligence/) explains what the classifier missed and how to test a change.

Prefer a browser? Download the repository, open [the rental desk](05-winter-2023/cs530-user-interfaces/index.html) locally and try to rent a fourth bike. Use Tab and Enter to see what happens to focus.

## Study by quarter

### [Fall 2021](01-fall-2021/)

- [CS 510 · Introduction to Artificial Intelligence](01-fall-2021/cs510-artificial-intelligence/) — Why does “not warm” still sound positive?
- [COOP 500 · Career Management and Professional Development for Master's Degree Students](01-fall-2021/coop500-career-development/) — Can a short introduction show what you can do?
- [CS 521 · Data Structures and Algorithms I](01-fall-2021/cs521-recursion/) — Is the schedule with fewer calls always faster?
- [SE 575 · Software Design](01-fall-2021/se575-software-design/) — When can an observer unsubscribe safely?

### [Winter 2022](02-winter-2022/)

- [CS 502 · Data Structures and Algorithms](02-winter-2022/cs502-data-structures/) — Who survives a circular elimination?
- [CS 504 · Introduction to Software Design](02-winter-2022/cs504-design-patterns/) — Can a power-up change a character without changing the original?
- [DSCI 501 · Quantitative Foundations of Data Science](02-winter-2022/dsci501-quantitative-foundations/) — How close is a derivative to the change you actually observe?
- [INFO 608 · Human-Computer Interaction](02-winter-2022/info608-human-computer-interaction/) — What can a rounded usability score hide?

### [Spring 2022](03-spring-2022/)

- [CS 501 · Introduction to Programming](03-spring-2022/cs501-programming/) — How do you keep invalid data out of a calculation?
- [CS 503 · Systems Basics](03-spring-2022/cs503-systems-basics/) — How do you count bytes in parallel without sharing a counter?
- [INFO 648 · Healthcare Informatics](03-spring-2022/info648-healthcare-informatics/) — Does a weekly drop reflect fewer allocations or a missing report?

### [Summer 2022](04-summer-2022/)

- [CS 521 · Data Structures and Algorithms I](04-summer-2022/cs521-algorithms/) — Can two different values each occur at least half the time?
- [DSCI 521 · Data Analysis and Interpretation](04-summer-2022/dsci521-data-analysis/) — Can different sentences become the same model input?

### [Winter 2023](05-winter-2023/)

- [CS 500 · Fundamentals of Databases](05-winter-2023/cs500-databases/) — Where did the empty category go?
- [CS 530 · Developing User Interfaces](05-winter-2023/cs530-user-interfaces/) — What happens to keyboard focus when the last bike is rented?
- [CS 543 · Operating Systems](05-winter-2023/cs543-operating-systems/) — What happens when a read crosses a sector boundary?

### [Spring 2023](06-spring-2023/)

- [CS 583 · Introduction to Computer Vision](06-spring-2023/cs583-computer-vision/) — Can removing a path of pixels preserve a subject better than scaling?

## Setup

Use the tools for the labs you choose. The runner uses Python 3.10+ and writes compiled files to temporary directories. The full suite needs all of the following.

| Tool | Where it is used |
| --- | --- |
| Python 3.10+ | Test runner, Python examples and built-in SQLite |
| NumPy | DSCI 501 only |
| JDK 17+ | Java examples and assertions |
| C11 compiler with POSIX threads | CS 503 and CS 543 |
| Node.js 18+ | CS 530 inventory tests |
| GNU Octave 10 or MATLAB | CS 583 image lab |

On macOS or Linux, create a Python environment and run the suite. For Windows, use a Linux environment such as WSL for the POSIX examples.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
python3 check.py --list
python3 check.py
```

A complete run ends with `17/17 labs passed`. Missing dependencies cause a visible failure. The runner looks for `octave-cli`, then `octave`, then `matlab`. Set `OCTAVE` to an executable path if it is installed elsewhere. You can also run `testHW4` directly in the [CS 583 directory](06-spring-2023/cs583-computer-vision/) from MATLAB.

## Run the coursework

With the environment above active, install the extended Python dependencies. The first example checks one course. The second runs all 17 coursework suites.

```sh
python3 -m pip install -r requirements-coursework.txt
python3 -B check.py --coursework 02-winter-2022/cs504-design-patterns
python3 -B check.py --coursework
```

For a full run use macOS or Linux with the tools above, GNU Octave with graphics support and PostgreSQL server tools (`initdb`, `pg_ctl`, `psql`) on PATH. Run as a regular user. CS 500 starts an isolated temporary database. Some exercises need local loopback connections. The course guides describe the checks, including where they use generated inputs or saved transcripts. For interactive notebooks, install `jupyterlab` in the same environment and run `jupyter lab`.

To compare the exact copies with the published hashes, run `shasum -a 256 -c resources.sha256` from the repository root.

## Choose a study path

- **First programs** · Start with [records and validation](03-spring-2022/cs501-programming/), then [queues](02-winter-2022/cs502-data-structures/) and [observer events](01-fall-2021/se575-software-design/).
- **Data analysis** · Work through [numerical checks](02-winter-2022/dsci501-quantitative-foundations/), [missing reports](03-spring-2022/info648-healthcare-informatics/) and [feature overlap](04-summer-2022/dsci521-data-analysis/).
- **Systems** · Compare [communication schedules](01-fall-2021/cs521-recursion/), [threaded file reads](03-spring-2022/cs503-systems-basics/) and [device queues](05-winter-2023/cs543-operating-systems/).
- **Human-centered software** · Review [usability ratings](02-winter-2022/info608-human-computer-interaction/), design a [database query](05-winter-2023/cs500-databases/) and try [keyboard interaction](05-winter-2023/cs530-user-interfaces/).

## About this collection

This is a personal learning resource. Drexel University does not maintain this repository. The course names are reference points for the topics I studied. Consult the [Drexel University Catalog](https://catalog.drexel.edu/) for university course descriptions.

The archive includes materials from other contributors. Retain their notices and respect their terms. If you are taking a related course, follow its collaboration rules and write your own solutions.

My code and notes are free to use, adapt and share under the [MIT License](LICENSE). Contributions are welcome. See [how to contribute](CONTRIBUTING.md).
