# Drexel MSCS coursework

[Download companion files](DOWNLOADS.md) · [Folder comparison](COMPARISON.md) · [Study edition](../COURSES.md)

[Verification and missing materials](LOCAL-CHECKS.md) · [Repeat the checks](#repeating-the-quarter-checks) · [Fall 2021 original sources](Fall%202021/ORIGINALS.md)

## Academic timeline

Choose a quarter for its overview or a course for the assignment review. Each course guide links to its materials and gives the command to run its checks. Course projects stay with their classes. The separate Projects directory is outside this index.

| Quarter | Course folders |
| --- | --- |
| [Fall 2021](Fall%202021/README.md) | [AI](Fall%202021/AI/COURSEWORK.md) · [CO-OP](Fall%202021/CO-OP/COURSEWORK.md) · [DS](Fall%202021/DS/COURSEWORK.md) · [SD](Fall%202021/SD/COURSEWORK.md) |
| [Winter 2022](Winter%202022/README.md) | [CS 502](Winter%202022/CS%20502/COURSEWORK.md) · [CS 504](Winter%202022/CS%20504/COURSEWORK.md) · [DSCI 501](Winter%202022/DSCI%20501/COURSEWORK.md) · [INFO 608](Winter%202022/INFO%20608/COURSEWORK.md) |
| [Spring 2022](Spring%202022/README.md) | [CS 501](Spring%202022/CS%20501/COURSEWORK.md) · [CS 503](Spring%202022/CS%20503/COURSEWORK.md) · [INFO 648](Spring%202022/INFO%20648/COURSEWORK.md) |
| [Summer 2022](Summer%202022/README.md) | [CS521](Summer%202022/CS521/COURSEWORK.md) · [DSCI521](Summer%202022/DSCI521/COURSEWORK.md) |
| [Winter 2023](Winter%202023/README.md) | [CS500](Winter%202023/CS500/COURSEWORK.md) · [CS530](Winter%202023/CS530/COURSEWORK.md) · [CS543](Winter%202023/CS543/COURSEWORK.md) |
| [Spring 2023](Spring%202023/README.md) | [CS583](Spring%202023/CS583/COURSEWORK.md) |

## Repeating the quarter checks

Shared scripts and Python dependencies are listed in [Tools](Tools/). Use [run-coursework](run-coursework) from this directory. It uses a separate Python environment so system Python upgrades leave the course dependencies intact. The [runner](Tools/check_quarters.py) runs 35 checks across 17 courses, completes the selected quarter and stops before the next if a check fails. A check can contain several tests.

```sh
./run-coursework --list
./run-coursework --course "CS 502"
./run-coursework --quarter "Winter 2022"
./run-coursework
./run-coursework --extended
./run-coursework --extended --exclude-course CS543
```

The `--extended` option runs 48 checks, including the standard 35. It can be combined with `--course`, `--quarter` and `--list`. The extra checks include full sentiment training, a Tk game, two disposable MySQL and Swing runs, four Jupyter homework notebooks, MARS, Java listings from the algorithms handouts, NYT counts, the emotion notebook, local Chrome sessions, a QEMU replay and a pixel comparison of the saved Octave pages.

The extended checks use a graphical session, MySQL server and client tools, Chrome, Node.js, QEMU and mtools. The default tools directory is `~/.local/share/drexel-coursework/tools`. Set `MARS_JAR` or `CS543_KERNEL` to an absolute path to override `Mars.jar` or `cs543/ipcdisk.gz` there. The local browser dependency is installed in `tools/browser/node_modules`. To recreate it, run `npm install --prefix "$HOME/.local/share/drexel-coursework/tools/browser" --ignore-scripts playwright-core@1.64.1`. The [complete Summer notebook replay](Tools/check_notebooks.py), [Inferno rebuild](Winter%202023/CS543/integration/README.md) and [MATLAB and Octave exports](Spring%202023/README.md) run separately.

The last example runs 45 checks across the 16 courses other than CS543. Repeat `--exclude-course` to skip additional folders. Course filters match the folder labels shown by `--list`, ignoring case. For a different interpreter set `COURSEWORK_PYTHON` to its absolute path. On a new machine with uv, prepare the base environment once using the [Python requirements](Tools/requirements-coursework.txt).

```sh
uv venv --python 3.12 "$HOME/.local/share/drexel-coursework"
uv pip install --python "$HOME/.local/share/drexel-coursework/bin/python" -r Tools/requirements-coursework.txt
```

For a full notebook run, [Tools/check_notebooks.py](Tools/check_notebooks.py) executes the four Winter homework copies and eleven Summer modules in fresh kernels. It copies the inputs to temporary directories and leaves saved notebook outputs unchanged. On this Mac, the Summer assignment and emotion packages, English model 3.8.0 and MNIST data are available locally. For another machine, see [Summer setup](Summer%202022/DSCI521/README.md) for extra dependencies. Module 4A needs a populated OpenML cache.

```sh
"$HOME/.local/share/drexel-coursework/bin/python" -B Tools/check_notebooks.py --module HW4 --module 2A
"$HOME/.local/share/drexel-coursework/bin/python" -B Tools/check_notebooks.py
```

The tested environment used macOS, Python 3.12 with NumPy, SciPy, pandas, scikit-learn, Pillow, Flask and openpyxl, JDK 21, a C compiler, PostgreSQL command-line tools, ffprobe and textutil. The CS 503 chat check needs local port 2020. PostgreSQL checks initialize temporary local clusters. Run under a normal user account.

The runner covers selected regressions. The heavier and graphical checks have separate guides for [MySQL and Swing](Fall%202021/SD/swing-check/README.md), [MIPS](Spring%202022/CS%20503/COURSEWORK.md), [emotion classification](Summer%202022/DSCI521/Guides/PROJECT-REVIEW.md), [browser sessions](Winter%202023/CS530/COURSEWORK.md), [Inferno](Winter%202023/CS543/integration/README.md) and [native MATLAB](Spring%202023/README.md). New exercises are practice material wherever the original prompt could not be recovered. No grades or submission history are inferred.

## Coursework verification · December 17, 2026

The initial readability scan covered 145,453 regular files across six quarters, including source, course materials, compiled artifacts and datasets. This count excludes Git internals, Finder metadata, symlinks and the separate Projects folder. The Fall AI corpus alone accounts for 141,064 review texts. The archive checks covered readability and selected format checks. The table summarizes assignment-level testing across the review passes.

| Quarter | What ran | Remaining limits |
| --- | --- | --- |
| Fall 2021 | Cube search and replay, Othello console games and hidden Tk restart, full sentiment evaluation, Java indexers, calculators and local client/server exchanges | Short cube scrambles and easiest GUI level. The SQL dump passed all five table checks in isolated MySQL. The [Swing checks](Fall%202021/SD/swing-check/README.md) used two seed rows and fictional reports. Temporary fixes removed matching JPEGs on deletion in both versions. The archived checkouts are unchanged. |
| Winter 2022 | Java sort, queue, indexing and vending checks, plus all four data science homework workflows | The reconstructed SMS file reproduced all 1,000 saved token counts. Its original byte identity is unknown. New fictional records exercise the early UML designs. |
| Spring 2022 | Java labs, hotel persistence, meal charges, carwash and rewards, four MIPS programs and ten C programs | The incomplete hotel and carwash copy was reconstructed and passed the same workflow checks. Socket tests used local peers. |
| Summer 2022 | Five TeX builds, all eleven data science assignment modules and the revised emotion analysis | 2A ran with 7,475 days of recovered word counts. The notebook and an independent check matched all ten reference changes. Prior teams’ examples and answer keys were preserved. |
| Winter 2023 | SQL queries with temporary PostgreSQL, rental checks with SQLite and Chrome, [Inferno A1–A3 in Linux/386 and A4–A5 in a rebuilt QEMU kernel](Winter%202023/CS543/README.md) | Interpreter mode passed. The optional JIT failed at startup. Keyboard and disk checks used virtual hardware. |
| Spring 2023 | [MATLAB Online and Octave](Spring%202023/README.md) ran HW1–5 and both final pages. Python checks, Java evaluations and six report builds also passed. | MATLAB Online used Motion JPEG AVI. Octave used FFmpeg for MP4. Desktop MATLAB also passed all ten checks, including native MPEG-4. Figures were tested in batch mode. |

For the revised notebooks, open the [Winter data science guide](Winter%202022/DSCI%20501/README.md) and [Summer module guide](Summer%202022/DSCI521/README.md). Both guides link the restored files and document provenance and repeatable checks. Neither working notebook silently substitutes sample data. Course guides also identify reconstructed code and assumptions. A successful test establishes the behavior exercised by that test. It does not certify every archived answer or document.

## Archive information

Maintained by [Mangesh Raut](https://github.com/mangeshraut712) · [Repository](https://github.com/mangeshraut712/Drexel-University-MSCS-Academics-Quarter-System)

There is no root license for general redistribution. Keep personal work, datasets and third-party course materials private.
