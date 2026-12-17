"""Run the local subset of coursework checks in chronological order."""
from pathlib import Path
import argparse
import os
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
COURSE_FILES = {
    "Winter 2022": ["CS 502/verify.py", "CS 504/verify.py", "DSCI 501/check_hw1_3.py",
                    "DSCI 501/check_hw4.py", "DSCI 501/check_practice.py", "INFO 608/check_study.py"],
    "Spring 2022": ["CS 501/Week0/practice.py", "CS 501/check_course.py", "CS 501/check_archived_powers.py",
                    "CS 501/Project2Final/check_flows.py", "CS 503/verify.py",
                    "INFO 648/verify.py", "INFO 648/Data review/check_allocations.py"],
    "Summer 2022": ["CS521/verify.py", "CS521/practice.py", "DSCI521/check_answers.py",
                    "DSCI521/practice_assessments.py", "DSCI521/check_reference.py"],
    "Winter 2023": ["CS500/Assignments/check_sql.py", "CS500/Assignments/check_schedules.py",
                    "CS530/a2/test_rent.py", "CS543/check_coursework.py",
                    "CS543/test_written.py"],
    "Spring 2023": ["CS583/check_practice.py", "CS583/HW3/check_circles.py", "CS583/HW4/check_archive.py",
                    "CS583/HW5/check_inputs.py", "CS583/HW5/evaluate_scenes.py",
                    "CS583/Final Project CV583/check_geometry.py", "CS583/Final Project CV583/automatic_borders.py"],
}

def course_checks(extended=False):
    # Fall shares one unittest module. The SD suite already includes JavaAssignments.
    groups = {"Fall 2021": {
        "AI": [("verify.py", "PythonAssignments")],
        "CO-OP": [("verify.py", "CourseDocuments.test_coop_syllabus")],
        "DS": [("verify.py", "CourseDocuments.test_cs521_recitation"), ("DS/Practice/test_practice.py",)],
        "SD": [("SD/check_coursework.py",)],
    }}
    for quarter, paths in COURSE_FILES.items():
        groups[quarter] = {}
        for name in paths:
            args = ("--check",) if name.endswith("Week0/practice.py") else ()
            groups[quarter].setdefault(Path(name).parts[0], []).append((name, *args))
    if extended:
        tools = Path.home() / ".local/share/drexel-coursework/tools"
        groups["Fall 2021"]["AI"].extend([
            ("AI/Othello/Othello_Code/check_tk.py",),
            ("AI/SentimentAnalysis/check_corpus.py",),
            ("AI/SentimentAnalysis/check_holdout.py",),
        ])
        groups["Fall 2021"]["SD"].extend([
            ("SD/swing-check/verify.py",), ("SD/swing-check/verify.py", "--legacy"),
        ])
        groups["Winter 2022"]["DSCI 501"].append(
            ("../Tools/check_notebooks.py", "--module", "HW1", "--module", "HW2",
             "--module", "HW3", "--module", "HW4"))
        groups["Spring 2022"]["CS 503"].append(
            ("CS 503/Week2/check_mips.py", os.environ.get("MARS_JAR", str(tools / "Mars.jar"))))
        groups["Summer 2022"]["CS521"].append(("CS521/check_listings.py",))
        groups["Summer 2022"]["DSCI521"].extend([
            ("DSCI521/Assignment 2/module-A/check_counts.py",),
            ("DSCI521/DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/check_emotion.py",),
        ])
        groups["Winter 2023"]["CS530"].append(("CS530/check_browser.py",))
        groups["Winter 2023"]["CS543"].append(
            ("CS543/integration/pc.py", os.environ.get("CS543_KERNEL", str(tools / "cs543/ipcdisk.gz"))))
        groups["Spring 2023"]["CS583"].append(
            ("CS583/Final Project CV583/check_geometry.py", "--output", "../Octave-results"))
    return groups


def quantity(n, noun):
    return f"{n} {noun}" + ("" if n == 1 else "s")


def execute(quarter, course, checks, env):
    failed = []
    for name, *args in checks:
        file = ROOT / quarter / name
        command = [file.name, *args]
        if file.name == "test_rent.py":
            command = ["-m", "unittest", "-v", file.name]
        label = " ".join([name, *args])
        print(f"Running {quarter} / {course} — {label}", flush=True)
        try:
            subprocess.run([sys.executable, "-B", *command], cwd=file.parent,
                           env=env, check=True, timeout=360)
        except (OSError, subprocess.SubprocessError) as error:
            print(error, file=sys.stderr)
            failed.append(label)
    print(f"{'FAIL' if failed else 'PASS'} {quarter} / {course} ({quantity(len(checks), 'check')})", flush=True)
    return failed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--quarter", choices=list(course_checks()))
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--course", help="Folder name such as CS 502 or AI")
    selection.add_argument("--exclude-course", action="append", default=[], metavar="NAME",
                           help="Skip this course folder. Repeat to omit additional courses.")
    parser.add_argument("--list", action="store_true", help="Show matching courses without running anything")
    parser.add_argument("--extended", action="store_true",
                        help="Include real-data, GUI, database, kernel and saved output checks")
    args = parser.parse_args()
    groups = course_checks(args.extended)
    excluded = {name.casefold() for name in args.exclude_course}
    available = {course.casefold() for quarter, courses in groups.items()
                 if not args.quarter or quarter == args.quarter for course in courses}
    if excluded - available:
        parser.error("Unknown course in selection: " + ", ".join(sorted(excluded - available)))
    env = dict(os.environ, MPLBACKEND="Agg", OPENBLAS_NUM_THREADS="2", OMP_NUM_THREADS="2")
    env.pop("PYTHONOPTIMIZE", None)
    env["PATH"] = str(Path(sys.executable).parent) + os.pathsep + env["PATH"]
    browser_modules = Path.home() / ".local/share/drexel-coursework/tools/browser/node_modules"
    if args.extended and browser_modules.is_dir():
        env.setdefault("NODE_PATH", str(browser_modules))
    matched = 0
    total = 0
    for quarter, courses in groups.items():
        if args.quarter and quarter != args.quarter:
            continue
        failed = []
        count = 0
        for course, checks in courses.items():
            if course.casefold() in excluded:
                continue
            if args.course and args.course.casefold() != course.casefold():
                continue
            matched += 1
            count += len(checks)
            if args.list:
                print(f"{quarter} / {course} ({quantity(len(checks), 'check')})")
            else:
                failed.extend(execute(quarter, course, checks, env))
        if failed:
            raise SystemExit(f"{quarter} failed: {failed}")
        if count and not args.list:
            print(f"PASS {quarter} ({quantity(count, 'check')})", flush=True)
        total += count
    if not matched:
        parser.error("No matching course. Use --list to see available folder names.")
    print(f"{'Selected' if args.list else 'Passed'} {quantity(matched, 'course')}, {quantity(total, 'check')}")


if __name__ == "__main__":
    main()
