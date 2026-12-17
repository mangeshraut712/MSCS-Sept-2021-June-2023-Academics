"""Rebuild the Fall 2021 exercises in temporary directories with Python 3 and JDK 11+."""

from pathlib import Path
import hashlib
import zipfile
import xml.etree.ElementTree as ET
import subprocess
import sys
import tempfile
import unittest

from SD.check_archived_inputs import running_server


ROOT = Path(__file__).resolve().parent
PYTHON = [sys.executable, "-B"]


def run(directory, args, **kwargs):
    return subprocess.run(args, cwd=directory, timeout=30, check=True, text=True,
                          stdout=subprocess.PIPE, **kwargs).stdout


class JavaAssignments(unittest.TestCase):
    def test_assignments(self):
        for number in range(1, 9):
            folder = next((ROOT / "SD").glob(f"A{number}-*"))
            with self.subTest(assignment=number), tempfile.TemporaryDirectory() as tmp:
                work = Path(tmp)
                run(work, ["javac", "-d", work, *folder.glob("*.java")])
                if number <= 6:
                    for text, expected in [
                        ("red blue\nred blue\nAda\n", "Ada\nblue red\nred blue\n"),
                        ("echo echo\n", "echo echo\n"), ("", "")
                    ]:
                        (work / "kwic.txt").write_text(text)
                        run(work, ["java", "MasterControl"])
                        self.assertEqual((work / "kwic_output.txt").read_text(), expected)
                    (work / "kwic.txt").unlink()
                    result = subprocess.run(["java", "MasterControl"], cwd=work,
                                            capture_output=True, timeout=5)
                    self.assertNotEqual(result.returncode, 0)
                    self.assertIn(b"FileNotFoundException", result.stderr)
                else:
                    check = ('assert tree.getType().equals("subtraction"); '
                             'assert tree.getLeft().getType().equals("addition"); '
                             'assert ((Number) tree.getRight()).getValue() == 2;'
                             if number == 7 else
                             "assert tree.accept(new CalculatorVisitor()) == 8;")
                    (work / "Check.java").write_text(
                        "class Check { public static void main(String[] args) {"
                        "Subtraction tree = new Subtraction(new Addition(new Number(6),"
                        "new Number(4)), new Number(2));" + check + "}}")
                    run(work, ["javac", "Check.java"])
                    run(work, ["java", "-ea", "Check"])

    def test_archived_final_inputs(self):
        output = run(ROOT / "SD", [*PYTHON, "check_archived_inputs.py"])
        self.assertIn("PASS 4 archived titles, 22 sorted rotations", output)

    def test_final(self):
        folder = next((ROOT / "SD").glob("final-*"))
        with tempfile.TemporaryDirectory() as tmp:
            run(tmp, ["javac", "-d", tmp, *folder.glob("*/*.java")])
            with running_server(tmp) as port:
                out = run(tmp, ["java", "Client", port],
                          input="red blue\n   \nAda\nexit\n")
                self.assertIn("blue red\nred blue\n", out)
                self.assertIn("Ada\n", out)
                self.assertIn("Exiting...", out)
                self.assertIn("echo echo\n", run(tmp, ["java", "Client", port],
                                                 input="echo echo\n"))


class CourseDocuments(unittest.TestCase):
    def check_archive(self, path, digest):
        with zipfile.ZipFile(path) as archive:
            self.assertIsNone(archive.testzip())
            for name in archive.namelist():
                if name.endswith((".xml", ".rels")):
                    ET.fromstring(archive.read(name))
        self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), digest)

    def test_coop_syllabus(self):
        self.check_archive(ROOT / "CO-OP/COOP500 syllabus 202115.docx",
                           "8af8c47f3bc141d0354b0b85d7889251b2311cf7de456122248e6ac54f95883d")

        import html
        import re
        import shutil

        folder = ROOT / "CO-OP/Career materials"
        answers = (folder / "ASSIGNMENTS.md").read_text(encoding="utf-8")
        pitch = answers.split("## Assignment 2 · Week 7")[1].split("## Assignment 3")[0]
        # Allow a natural speaking pace of 110–150 words per minute.
        self.assertIn(len(pitch.split()), range(55, 76))
        self.assertIn("## Assignment 3 · Offline profile draft",
                      (folder.parent / "COURSEWORK.md").read_text(encoding="utf-8"))
        source = (folder / "resume.html").read_text(encoding="utf-8")
        self.assertTrue((folder / "resume.pdf").read_bytes().startswith(b"%PDF-"))
        if shutil.which("pdftotext"):
            printed = run(folder, ["pdftotext", "resume.pdf", "-"])
            self.assertEqual(printed.count("\f"), 1)
            visible = html.unescape(re.sub(r"<[^>]+>", " ", source.split("</style>")[1]))
            self.assertEqual(visible.casefold().split(), printed.casefold().split())

    def test_cs521_recitation(self):
        self.check_archive(ROOT / "DS/Induction and Recurrence Equations(1).pptx",
                           "405f0a90ba5431f2a608c5d526f0ecb0f7083882da306b423bfbc977d89b18f7")
        run(ROOT / "DS/Practice", [*PYTHON, "check_recitation.py"])


class PythonAssignments(unittest.TestCase):
    def test_othello(self):
        folder = ROOT / "AI/Othello/Othello_Code"
        run(folder, [*PYTHON, "test_othello.py"])
        for players in [("random", "extra"), ("minimax", "alphabeta")]:
            self.assertIn("Final winner", run(folder, ["sh", "run.sh", *players, "2"]))

    def test_models(self):
        run(ROOT / "AI/SentimentAnalysis", [*PYTHON, "test_models.py"])

    def test_cube(self):
        run(ROOT / "AI/AI Rubix Cube", [*PYTHON, "test_cube.py"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
