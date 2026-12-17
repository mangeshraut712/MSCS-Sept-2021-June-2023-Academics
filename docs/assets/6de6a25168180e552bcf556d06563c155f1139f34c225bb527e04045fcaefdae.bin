"""Use the titles in the archived final client as data. Never execute that client."""
from contextlib import contextmanager
import os
from pathlib import Path
import re
from select import select
import socket
from subprocess import check_output, Popen, PIPE, run, SubprocessError, TimeoutExpired
from tempfile import TemporaryDirectory
from time import monotonic

FOLDER = Path(__file__).resolve().parent / "final-assignment-student-mangesh-raut"


def archived_titles():
    listing = check_output(["javap", "-c", FOLDER / "Client.class"], text=True, timeout=30)
    block = re.search(r"String localhost(.*?)ObjectOutputStream\.writeObject", listing, re.S)
    if not block:
        raise ValueError("Could not locate the input block in archived Client.class")
    titles = re.findall(r"// String ([^\r\n]+)", block[1])
    if len(titles) != 4:
        raise ValueError(f"Expected 4 archived titles, found {len(titles)}")
    return titles


def startup_port(stream, timeout=10):
    deadline = monotonic() + timeout
    output = b""
    while True:
        remaining = deadline - monotonic()
        if remaining <= 0 or not select([stream], [], [], remaining)[0]:
            raise TimeoutError(f"Server did not announce a port within {timeout}s. Output {output[-300:]!r}")
        # Read available bytes only. A partial line must not block past the deadline.
        chunk = os.read(stream.fileno(), 4096)
        if not chunk:
            raise RuntimeError(f"Server closed stdout before announcing a port. Output {output[-300:]!r}")
        output = (output + chunk)[-8192:]
        match = re.search(rb"Server is running on port (\d+)\r?\n", output)
        if match:
            port = int(match[1])
            if not 1 <= port <= 65535:
                raise ValueError(f"Server announced invalid port {port}")
            return port


def check_titles(port, titles):
    with socket.create_connection(("127.0.0.1", port), timeout=5) as sock, sock.makefile("r") as response:
        total = 0
        for title in titles:
            words = title.split()
            expected = sorted({" ".join(words[i:] + words[:i]) for i in range(len(words))}, key=str.lower)
            sock.sendall((title + "\n").encode())
            actual = [response.readline().rstrip("\r\n") for _ in expected]
            if actual != expected:
                raise AssertionError(f"For {title!r} expected {expected!r}, received {actual!r}")
            if response.readline() != "\n":
                raise AssertionError(f"Missing blank response terminator for {title!r}")
            total += len(actual)
        return total


@contextmanager
def running_server(tmp):
    with Popen(["java", "-Djava.net.preferIPv4Stack=true", "Server", "0"], cwd=tmp,
               stdout=PIPE) as proc:
        try:
            yield str(startup_port(proc.stdout))
        finally:
            proc.terminate()
            try:
                proc.wait(timeout=3)
            except TimeoutExpired:
                proc.kill()


def main():
    titles = archived_titles()
    with TemporaryDirectory() as tmp:
        run(["javac", "-cp", tmp, "-d", tmp, *sorted((FOLDER / "Server").glob("*.java"))],
            cwd=tmp, check=True, timeout=30)
        with running_server(tmp) as port:
            total = check_titles(int(port), titles)
    print(f"PASS {len(titles)} archived titles, {total} sorted rotations")


if __name__ == "__main__":
    try:
        main()
    except (OSError, SubprocessError, ValueError, RuntimeError, AssertionError) as error:
        raise SystemExit(f"Archived input check failed: {error}") from error
