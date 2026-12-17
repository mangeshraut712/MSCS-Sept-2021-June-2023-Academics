"""Rebuild the corrected exercises in isolation using the quarter's tests."""
from pathlib import Path
import socket
import subprocess
import sys
import tempfile
import unittest

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import verify


class ExtendedChecks(unittest.TestCase):
    def test_indexers(self):
        lines = ["  red  blue  ", "red\tblue", "", "   ", "a b a b"]
        lines.extend(f"word{i}  is\there" for i in range(250))
        rotations = set()
        for line in lines:
            words = line.split()
            for i in range(len(words)):
                rotations.add(" ".join(words[i:] + words[:i]))
        expected = sorted(rotations)
        checks = {2: "ObserverCheck", 3: "MidtermPractice", 6: "PipeCheck"}
        for n in range(1, 7):
            with self.subTest(assignment=n), tempfile.TemporaryDirectory() as tmp:
                work = Path(tmp)
                files = list(next(HERE.glob(f"A{n}-*")).glob("*.java"))
                if n in checks:
                    files.append(HERE / "practice" / (checks[n] + ".java"))
                verify.run(work, ["javac", "--release", "11", "-d", work, *files])
                (work / "kwic.txt").write_text("\n".join(lines))
                if n in (2, 3):
                    verify.run(work, ["java", "-ea", checks[n]])
                runs = [["PipeCheck", str(m)] for m in range(8)] if n == 6 else [["MasterControl"]]
                for command in runs:
                    output = work / "kwic_output.txt"
                    if output.exists():
                        output.unlink()
                    verify.run(work, ["java", "-ea", *command])
                    self.assertEqual(output.read_text().splitlines(), expected)

    def test_trees(self):
        for n in (7, 8):
            with self.subTest(assignment=n), tempfile.TemporaryDirectory() as tmp:
                source = next(HERE.glob(f"A{n}-*"))
                verify.run(tmp, ["javac", "-d", tmp, *source.glob("*.java"),
                                 HERE / "practice/TreeCheck.java"])
                verify.run(tmp, ["java", "-ea", "TreeCheck", str(n)])

    def test_truncated_response(self):
        # A closed socket cannot substitute for the blank response terminator.
        with tempfile.TemporaryDirectory() as tmp, socket.socket() as listener:
            source = next(HERE.glob("final-*")) / "Client" / "Client.java"
            verify.run(tmp, ["javac", "--release", "11", "-d", tmp, source])
            listener.bind(("127.0.0.1", 0))
            listener.listen()
            listener.settimeout(5)
            command = ["java", "-Djava.net.preferIPv4Stack=true", "Client",
                       str(listener.getsockname()[1])]
            with subprocess.Popen(command, cwd=tmp, text=True, stdin=subprocess.PIPE,
                                  stdout=subprocess.PIPE, stderr=subprocess.PIPE) as client:
                try:
                    with listener.accept()[0] as peer:
                        peer.settimeout(5)
                        client.stdin.write("red blue\n")
                        client.stdin.flush()
                        with peer.makefile("rb") as request:
                            self.assertEqual(request.readline().rstrip(), b"red blue")
                        peer.sendall(b"blue red\n")
                        peer.shutdown(socket.SHUT_WR)
                        _, errors = client.communicate(timeout=5)
                finally:
                    if client.poll() is None:
                        client.kill()
                self.assertNotEqual(client.returncode, 0)
                self.assertIn("EOFException", errors)

    def test_occupied_port(self):
        with tempfile.TemporaryDirectory() as tmp, socket.socket() as listener:
            source = next(HERE.glob("final-*")) / "Server"
            verify.run(tmp, ["javac", "-d", tmp, *source.glob("*.java")])
            listener.bind(("127.0.0.1", 0))
            listener.listen()
            result = subprocess.run(
                ["java", "-Djava.net.preferIPv4Stack=true", "Server", str(listener.getsockname()[1])],
                cwd=tmp, text=True, capture_output=True, timeout=10)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("BindException", result.stderr)

    def test_interleaved_sessions(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = next(HERE.glob("final-*"))
            verify.run(tmp, ["javac", "-d", tmp, *source.glob("*/*.java"),
                             HERE / "practice/SessionCheck.java"])
            with verify.running_server(tmp) as port:
                verify.run(tmp, ["java", "-ea", "SessionCheck", port])

    def test_blocked_output(self):
        for number in range(1, 7):
            source = next((verify.ROOT / "SD").glob(f"A{number}-*"))
            with self.subTest(assignment=number), tempfile.TemporaryDirectory() as tmp:
                work = Path(tmp)
                verify.run(work, ["javac", "-d", work, *source.glob("*.java")])
                (work / "kwic.txt").write_text("red blue\n")
                (work / "kwic_output.txt").mkdir()
                result = subprocess.run(["java", "MasterControl"], cwd=work, text=True,
                                        capture_output=True, timeout=10)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("FileNotFoundException", result.stderr)
                self.assertNotIn("NullPointerException", result.stderr)


if __name__ == "__main__":
    tests = unittest.TestSuite(unittest.defaultTestLoader.loadTestsFromTestCase(case)
                               for case in (verify.JavaAssignments, ExtendedChecks))
    sys.exit(not unittest.TextTestRunner(verbosity=2).run(tests).wasSuccessful())
