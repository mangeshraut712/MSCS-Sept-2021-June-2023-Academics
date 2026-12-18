# MSCS Learn · Drexel University

**Master of Science in Computer Science** · Philadelphia, PA · September 2021 – June 2023

Choose a course from the catalog, then follow its weekly exercises. Check reuse terms before redistributing course material.

[Course catalog](COURSES.md) · [Reuse terms](REUSE.md) · [Contributing](CONTRIBUTING.md)

## [Open the course portal ↗](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/)

I’m [Mangesh Raut](https://github.com/mangeshraut712). I built this independent study archive to share the code, questions and corrections from my six quarters at Drexel. You can start with a single exercise in your browser. No account or installation is required.

[![Animated tour of the six quarter folders in MSCS Learn](media/folders.gif)](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/)

Hover over a folder to fan out the cards. Click or tap to open it. Move between folders with the arrow keys and press **Space** for Quick Look. Drag a course to **Saved** or select its bookmark.

Press **⌘ K** or **Ctrl K** to search by course number, name or topic. Try **Hough**, open the computer vision course and work through the matching exercise before revealing its answer. Bookmark courses and mark weeks complete to resume later in the same browser. Clearing site data removes that progress. Each course also links to its assignments, midterm, final and project materials where available.

### Find a handout, assignment or project

1. Open a quarter and a course. Select **Assignments**, **Midterm**, **Final**, a project or **Week 0–10**. Inside a week, choose **Archive** for related historical files, **Study edition** for coursework or **Week notes** for the exercise and worked answer. Midterms, finals and projects have their own **Archive** and **Study edition** folders. The study guide and assessment panel open these same folders. Choose **Download ZIP** for the current folder, including its subfolders. Companion packages have separate downloads. Open **Archive** after Week 10 to browse the original directory structure.
2. Inside **Assignments**, open a numbered or named folder. For example, [CS 543](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#course/cs543-operating-systems) groups the archived source and study patch under **Assignment 1**. **Supporting files** holds shared resources and files without a clear assignment match. These groupings follow the available filenames and topics.
3. Use **Find in folder** to search across subfolders. **Back** returns to the parent folder or search results. **Download ZIP** always includes the full current folder, even during a search.
4. Choose **Browse all files** to search by filename or folder. Filter by **Archive** for the historical collection or **Study edition** for the guides, exercises and checks. Select a filename or **Preview** to read it inside the portal. **Download** saves the original file. Folder previews include a ZIP download for the files in that folder.
5. Preview the companion ZIPs to search their inventories and see available data samples or short silent video clips. **Download ZIP** saves the full package from the release without navigating away. [Downloads](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#downloads) also lists shared quarter guides and tools.

The viewer displays Office documents as PDF reading copies. Pagination and formatting can differ. Tables show up to 200 rows. Notebooks show their saved source cells without execution. Specialized binary files show an inventory, data summary or hexadecimal sample. Use the original download for full fidelity.

The weekly folders follow the study guide order. They do not establish original due dates. The Assignments folder combines coursework with the archive files linked from the weeks. A file can appear in several folders. Practice and reconstructed work describe the topic when an original assessment is unavailable. The archive includes earlier revisions and public adaptations.

| Start here | What you’ll find |
| --- | --- |
| [Course directory](COURSES.md) | 17 course folders with 187 weekly exercises, file inventories and runnable examples |
| [Original academic folders](archive/) | Historical handouts, assignments, notebooks, assessments and course projects organized by quarter |
| [Downloads](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#downloads) | Eight ZIPs with datasets, recordings, images and emulator files. Follow the [extraction guide](archive/DOWNLOADS.md) to restore their paths |
| [Archive comparison](archive/COMPARISON.md) | Which files match the working archive, which were edited and which came from ZIPs |

There are 16 distinct courses. CS 521 appears in Fall 2021 and Summer 2022 with different topics. The weekly study sequence includes new exercises and worked answers. The guides identify practice material where original assessments were missing.

### Three places to begin

- [CS 510 · Artificial intelligence](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#course/cs510-artificial-intelligence) — Explore cube search, Othello and sentiment classification.
- [DSCI 521 · Data analysis](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#course/dsci521-data-analysis) — Follow four companion notebooks from text analysis through model evaluation.
- [CS 543 · Operating systems](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#course/cs543-operating-systems) — Study the Inferno assignments, scheduling and mirrored storage.

## Start in five minutes

For browser-only study, use the [portal](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/) or the [plain Markdown directory](COURSES.md). To run examples locally, use Git and Python 3.10 or newer with SQLite support. The starter set needs no package installation.

```sh
git clone --depth 1 https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics.git
cd MSCS-Sept-2021-June-2023-Academics
python3 check.py --starter
```

Expect `7/7 labs passed`. This set covers sentiment classification, interview practice, recurrence relations, usability ratings, healthcare allocations, data leakage and database queries. No external accounts or companion ZIPs are needed.

To repeat just the AI example, run this from the repository root.

```sh
python3 check.py 01-fall-2021/cs510-artificial-intelligence
```

Compare the scores for “warm story” and “not warm”. Both are +1.099. The [sentiment lab](01-fall-2021/cs510-artificial-intelligence/) explains what the classifier missed and how to test a change.

Prefer a browser? Download the repository, open [the rental desk](05-winter-2023/cs530-user-interfaces/index.html) locally and try to rent a fourth bike. Use Tab and Enter to see what happens to focus.

## Study by quarter

[Fall 2021](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#quarter/fall-2021) · [Winter 2022](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#quarter/winter-2022) · [Spring 2022](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#quarter/spring-2022) · [Summer 2022](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#quarter/summer-2022) · [Winter 2023](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#quarter/winter-2023) · [Spring 2023](https://mangeshraut712.github.io/MSCS-Sept-2021-June-2023-Academics/#quarter/spring-2023)

Use the directory name after `--quarter`. Add `--list` to preview the selection or `--coursework` to run its extended checks after [setup](#setup).

```sh
python3 check.py --quarter 01-fall-2021 --list
python3 check.py --quarter 01-fall-2021
python3 check.py --quarter 01-fall-2021 --coursework
```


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

## Preview or update the website

The animated folders draw inspiration from [this folder interaction by @jacobsJ_T](https://x.com/jacobsJ_T/status/1996150623251636607). The artwork and animation were created for this library.

From a full clone, serve the site over HTTP so the browser can load preview files and the PDF renderer.

```sh
python3 -B build_portal.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Visit [localhost on port 8000](http://127.0.0.1:8000/). The generator uses Git’s tracked file list, the course guides, week pages, [file mappings](course_materials.py) and archive download list. Stage new files by name before rebuilding. After editing them, regenerate and commit [docs/catalog.js](docs/catalog.js) alongside the source changes. GitHub Pages serves the `docs` folder on `main`.

## Help improve a course

[Report a broken example or propose an exercise](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/issues/new/choose) · [Contribute a correction](CONTRIBUTING.md) · [Report a sensitive issue privately](SECURITY.md)

An easy first contribution is to try a weekly question with a different input and document where the explanation becomes unclear. Run `python3 -B verify_repo.py` in a full Git checkout to check the local links, inventories, archived copies, generated catalog and starter labs.

## About this collection

This is a personal learning resource. Drexel University does not maintain this repository. The course names are reference points for the topics I studied. Consult the [Drexel University Catalog](https://catalog.drexel.edu/) for university course descriptions.

See the [reuse guide](REUSE.md) for the scope of the MIT license, third-party materials and attribution. If you are taking a related course, follow its collaboration rules and write your own solutions.

My code and notes are free to use, adapt and share under the [MIT License](LICENSE). Contributions are welcome. See [how to contribute](CONTRIBUTING.md).

[Repository guide](REPOSITORY_GUIDE.md) · [Contributing](CONTRIBUTING.md) · [Agent instructions](AGENTS.md)
