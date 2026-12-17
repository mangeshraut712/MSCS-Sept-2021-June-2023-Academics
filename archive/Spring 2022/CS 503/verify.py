"""Build and exercise CS 503 C programs in a disposable directory."""
from pathlib import Path
import os
import signal
import socket
import select
import subprocess as sp
import tempfile
from practice import midterm

root = Path(__file__).resolve().parent
if not __debug__:
    raise RuntimeError("Run without -O")

with tempfile.TemporaryDirectory() as tmp:
    os.chdir(tmp)
    for source in root.rglob("*.c"):
        name = source.parent.name if source.name == "shellex.c" else source.stem
        sp.run(["cc", "-std=gnu11", "-pthread", "-I", root, source, "-o", name], check=True)

    def run(name, *args, data=b"", success=True, syntax_errors=0):
        p = sp.run(["./"+name, *args], input=data, capture_output=True, timeout=5)
        assert (p.returncode == 0) == success, (name, p.stderr)
        assert p.stderr.count(b"Expected a command") == syntax_errors, p.stderr
        return p.stdout

    for n in (-1,0,1,5,9,65535):
        expected = max(n,0)*(n+1)//2
        assert int(run("early", data=f"{n}\n".encode())) == expected
    run("early", data=b"65536\n", success=False)
    run("early", data=b"bad input\n", success=False)
    midterm.check(run)
    assert run("hw3").split() == [b"153", b"370", b"371", b"407"]
    assert run("etox", data=b"1 20").strip().endswith(b"2.7182818285")
    run("etox", data=b"1 -1", success=False)
    payload = bytes(range(256))*32
    Path("byte test.txt").write_bytes(payload)
    assert run("file", "byte test.txt", data=b"byte test.txt\n").count(payload) == 2
    run("file", "absent", data=b"byte test.txt\n", success=False)

    for i in ("1","2"):
        os.mkfifo("chatpipe"+i)
    with sp.Popen(["./chat","1"], stdin=sp.PIPE, stdout=sp.PIPE) as first:
        first.stdin.write(b"hello\n>/bin/echo forwarded\n!" + b"/bin/echo local\n" + b"x"*256 + b"\n")
        first.stdin.close()
        assert run("chat","2",data=b"world\n") == b">>> hello\n>>> forwarded\n>>> " + b"x"*256 + b"\n"
        assert sorted(first.stdout.read().splitlines()) == [b">>> world", b"local"]

    for shell in ("Week7","Week8","HW-7-Project-6-Shell-Part-1-Solution"):
        data = b"/bin/echo hello | /usr/bin/tr a-z A-Z > result\n/bin/cat < result\nquit\n"
        assert b"HELLO" in run(shell, data=data)
        assert Path("result").read_bytes() == b"HELLO\n"
        Path("result").unlink()
        if shell.startswith("Week"):
            assert b"done" in run(shell, data=b"/bin/echo\tdone")

            # A foreground wait on the FIFO reader would deadlock the writer.
            # This tests ordering rather than relying on a short sleep.
            for reader in (b"/bin/cat gate", b"/bin/cat gate | /usr/bin/tr a-z A-Z"):
                os.mkfifo("gate")
                Path("payload").write_bytes(b"handshake\n")
                commands = reader + b" &\n/bin/cat payload > gate\nquit\n"
                with sp.Popen(["./"+shell], stdin=sp.PIPE, stdout=sp.PIPE,
                              stderr=sp.PIPE, start_new_session=True) as proc:
                    try:
                        output, errors = proc.communicate(commands, timeout=8)
                    except sp.TimeoutExpired:
                        os.killpg(proc.pid, signal.SIGKILL)
                        proc.communicate()
                        raise
                expected = b"HANDSHAKE" if b"|" in reader else b"handshake"
                assert proc.returncode == 0 and not errors, (shell, errors)
                assert output.count(expected) == 1, (shell, output)
                Path("gate").unlink()
                Path("payload").unlink()

            # Failed exec must keep prompts and diagnostics out of redirected data.
            for command in (b"./missing", b"./missing | /bin/cat", b"/bin/echo hi | ./missing"):
                proc = sp.run(["./"+shell], input=command+b" > empty\nquit\n",
                              capture_output=True, timeout=5, check=True)
                assert proc.stderr.startswith(b"./missing:"), proc.stderr
                assert Path("empty").read_bytes() == b""
                Path("empty").unlink()

            # Reject incomplete commands before forking or creating files.
            malformed = (b"/bin/echo wrong >\n| /bin/cat\n/bin/echo wrong |\n"
                         b"> stray\n/bin/echo wrong > stray > duplicate\n")
            long_name = "x"*150
            run(shell, data=malformed + f"/bin/echo ok > {long_name}\nquit\n".encode(),
                syntax_errors=5)
            assert not Path("stray").exists() and not Path("duplicate").exists()
            assert Path(long_name).read_bytes() == b"ok\n"
            Path(long_name).unlink()

            # Unsupported redirection must not silently move to the opposite stage.
            Path("protected").write_bytes(b"original\n")
            misplaced = (b"/bin/echo wrong > protected | /bin/cat\n"
                         b"/bin/echo wrong | /bin/cat < protected > misplaced\n")
            valid = b"/bin/cat < protected | /usr/bin/tr a-z A-Z > valid\n"
            run(shell, data=misplaced + valid + b"quit\n", syntax_errors=2)
            assert Path("protected").read_bytes() == b"original\n"
            assert not Path("misplaced").exists()
            assert Path("valid").read_bytes() == b"ORIGINAL\n"
            Path("protected").unlink()
            Path("valid").unlink()

            bad = b"/bin/echo unexpected < absent > should_not_exist\n/bin/echo recovered > recovered\nquit\n"
            run(shell, data=bad)
            assert not Path("should_not_exist").exists()
            assert Path("recovered").read_bytes() == b"recovered\n"
            Path("recovered").unlink()
    # Supplemental integration exercise using student shell and threaded counter.
    Path("left").write_bytes(bytes(range(256))*4)
    Path("right").write_bytes(b"CS503")
    for shell in ("Week7", "Week8"):
        run(shell, data=b"./Threads left right | /usr/bin/tr a-z A-Z > counted\nquit\n")
        assert Path("counted").read_bytes() == b"COUNT=1029\n"
        Path("counted").unlink()

    assert run("Threads","byte test.txt","byte test.txt").strip() == b"count=16384"
    run("Threads","byte test.txt","absent",success=False)
    with socket.socket() as sock:
        sock.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)
        sock.bind(("127.0.0.1",2020))
        sock.listen()
        sock.settimeout(5)
        with sp.Popen(["./project9","test","127.0.0.1"],stdin=sp.PIPE,stdout=sp.PIPE) as client:
            conn, _ = sock.accept()
            with conn:
                conn.settimeout(5)
                assert conn.recv(4, socket.MSG_WAITALL) == b"test"
                conn.sendall(b"reply")
                conn.shutdown(socket.SHUT_WR)
                assert select.select([client.stdout], [], [], 5)[0]
                assert client.stdout.readline() == b"test>reply\n"
                client.communicate(b"hello\n",timeout=5)
                assert client.returncode == 0
                assert conn.recv(6, socket.MSG_WAITALL) == b"hello\n"
    for _ in range(10):
        assert float(run("thread0").split()[-1]) == sum(range(1024))
    assert run("signal_review").splitlines() == [b"Blocked burst: 2", b"One at a time: 4"]
    for length, threads in [(100,16),(1025,16),(3,8),(11,1)]:
        sp.run(["cc", "-std=gnu11", "-pthread", f"-DLENGTH={length}", f"-DNTHR={threads}",
                root/"Final/thread0.c", "-o", "variant"], check=True)
        assert float(run("variant").split()[-1]) == sum(range(length))
    print("All C checks passed, including signal delivery and uneven thread slices.")
