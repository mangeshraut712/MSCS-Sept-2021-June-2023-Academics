"""Build each assignment in its own temporary directory."""
from contextlib import contextmanager
from pathlib import Path
import socket
import subprocess
import tempfile
import time
import unittest

HERE = Path(__file__).resolve().parent


def run(work, command, data=None):
    result = subprocess.run(command, cwd=work, text=True, capture_output=True,
                            timeout=20, input=data)
    if result.returncode:
        raise AssertionError(f"{command} failed\n{result.stdout}{result.stderr}")
    return result.stdout


@contextmanager
def running_server(work):
    log = Path(work) / "server.log"
    with log.open("w") as stream, subprocess.Popen(
        ["java", "Server", "0"], cwd=work, stdout=stream, stderr=subprocess.STDOUT
    ) as server:
        try:
            deadline = time.monotonic() + 10
            while time.monotonic() < deadline and server.poll() is None:
                for line in log.read_text().split("\n")[:-1]:
                    if line.startswith("Server is running on port ") and line.split()[-1].isdigit():
                        yield line.split()[-1]
                        return
                time.sleep(0.05)
            raise AssertionError(log.read_text())
        finally:
            server.kill()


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
                files = list((HERE / f"A{n}").glob("*.java"))
                if n in checks:
                    files.append(HERE / "practice" / (checks[n] + ".java"))
                run(work, ["javac", "--release", "11", "-d", work, *files])
                (work / "kwic.txt").write_text("\n".join(lines))
                if n in (2, 3):
                    run(work, ["java", "-ea", checks[n]])
                runs = [["PipeCheck", str(m)] for m in range(8)] if n == 6 else [["MasterControl"]]
                for command in runs:
                    output = work / "kwic_output.txt"
                    if output.exists():
                        output.unlink()
                    run(work, ["java", "-ea", *command])
                    self.assertEqual(output.read_text().splitlines(), expected)
                for data, index in [("", []), ("Zoo apple\nZoo apple\n", ["apple Zoo", "Zoo apple"])]:
                    (work / "kwic.txt").write_text(data)
                    run(work, ["java", "MasterControl"])
                    self.assertEqual(output.read_text().splitlines(), index)
                (work / "kwic.txt").unlink()
                missing = subprocess.run(["java", "MasterControl"], cwd=work, text=True,
                                         capture_output=True, timeout=10)
                self.assertNotEqual(missing.returncode, 0)
                self.assertIn("FileNotFoundException", missing.stderr)

    def test_trees(self):
        for n in (7, 8):
            with self.subTest(assignment=n), tempfile.TemporaryDirectory() as tmp:
                source = (HERE / f"A{n}")
                run(tmp, ["javac", "--release", "11", "-d", tmp, *source.glob("*.java"),
                                 HERE / "practice/TreeCheck.java"])
                run(tmp, ["java", "-ea", "TreeCheck", str(n)])

    def test_truncated_response(self):
        # A closed socket cannot substitute for the blank response terminator.
        with tempfile.TemporaryDirectory() as tmp, socket.socket() as listener:
            source = (HERE / "final") / "Client" / "Client.java"
            run(tmp, ["javac", "--release", "11", "-d", tmp, source])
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
            source = (HERE / "final") / "Server"
            run(tmp, ["javac", "--release", "11", "-d", tmp, *source.glob("*.java")])
            listener.bind(("127.0.0.1", 0))
            listener.listen()
            result = subprocess.run(
                ["java", "-Djava.net.preferIPv4Stack=true", "Server", str(listener.getsockname()[1])],
                cwd=tmp, text=True, capture_output=True, timeout=10)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("BindException", result.stderr)

    def test_interleaved_sessions(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = (HERE / "final")
            run(tmp, ["javac", "--release", "11", "-d", tmp, *source.glob("*/*.java"),
                             HERE / "practice/SessionCheck.java"])
            with running_server(tmp) as port:
                run(tmp, ["java", "-ea", "SessionCheck", port])
                for ending in ("", "exit\n"):
                    out = run(tmp, ["java", "Client", port], "red blue\n" + ending)
                    self.assertIn("blue red\nred blue\n", out)
                    self.assertEqual("Exiting..." in out, bool(ending))

    def test_blocked_output(self):
        for number in range(1, 7):
            source = HERE / f"A{number}"
            with self.subTest(assignment=number), tempfile.TemporaryDirectory() as tmp:
                work = Path(tmp)
                run(work, ["javac", "--release", "11", "-d", work, *source.glob("*.java")])
                (work / "kwic.txt").write_text("red blue\n")
                (work / "kwic_output.txt").mkdir()
                result = subprocess.run(["java", "MasterControl"], cwd=work, text=True,
                                        capture_output=True, timeout=10)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("FileNotFoundException", result.stderr)
                self.assertNotIn("NullPointerException", result.stderr)


    def test_photo_lifecycle(self):
        with tempfile.TemporaryDirectory() as tmp:
            run(tmp, ["javac", "--release", "11", "-d", tmp, HERE / "project/PhotoCheck.java"])
            run(tmp, ["java", "-ea", "-Djava.awt.headless=true", "PhotoCheck"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
