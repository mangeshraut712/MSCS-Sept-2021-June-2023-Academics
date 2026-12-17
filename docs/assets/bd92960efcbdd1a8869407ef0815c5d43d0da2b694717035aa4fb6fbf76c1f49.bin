"""Build and exercise CS 503 C programs in a disposable directory."""
from pathlib import Path
import os
import sys
sys.dont_write_bytecode = True
import socket
import select
import subprocess as sp
import tempfile
import runpy

root = Path(__file__).resolve().parent
if not __debug__:
    raise RuntimeError("Run without -O")

# Interpret only the instructions used by this exercise, without delayed branches.
def check_mips():
    code, labels, registers, output = [], {}, {"$0": 0}, []
    for line in (root / "Week2/a.asm").read_text().splitlines():
        line = line.partition("#")[0].strip()
        if line.endswith(":"):
            labels[line[:-1]] = len(code)
        elif line and not line.startswith("."):
            code.append(line.replace(",", " ").split())
    pc = 0
    for _ in range(200):
        op, *args = code[pc]
        pc += 1
        if op in ("add", "addi"):
            dest, a, b = args
            registers[dest] = registers[a] + (int(b) if op == "addi" else registers[b])
        elif op == "beq":
            a, b, label = args
            if registers[a] == registers[b]:
                pc = labels[label]
        elif op == "j":
            pc = labels[args[0]]
        elif op in ("li", "move"):
            dest, value = args
            registers[dest] = int(value) if op == "li" else registers[value]
        elif op == "syscall":
            if registers["$v0"] == 10:
                assert output == [sum(range(10))]
                print("MIPS loop passed")
                return
            assert registers["$v0"] == 1
            output.append(registers["$a0"])
        else:
            raise ValueError(op)
    raise AssertionError("MIPS program did not exit")


check_mips()
with tempfile.TemporaryDirectory() as tmp:
    os.chdir(tmp)
    for source in root.rglob("*.c"):
        if source.stem == "project9":
            continue
        name = source.stem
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
    runpy.run_path(str(root / "practice/midterm.py"))["check"](run)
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

    assert run("collect", syntax_errors=1).endswith(b"Exited child status [7]\n")
    Path("left").write_bytes(bytes(range(256))*4)
    Path("right").write_bytes(b"CS503")
    assert run("Threads","left","right").upper() == b"COUNT=1029\n"
    assert run("Threads","byte test.txt","byte test.txt").strip() == b"count=16384"
    run("Threads","byte test.txt","absent",success=False)
    with socket.socket() as sock:
        sock.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)
        sock.bind(("127.0.0.1",0))
        port = sock.getsockname()[1]
        sp.run(["cc", "-std=gnu11", "-pthread", f"-DCHAT_PORT={port}",
                root/"Week9/project9.c", "-o", "project9"], check=True)
        sock.listen()
        sock.settimeout(5)
        with sp.Popen(["./project9","test"],stdin=sp.PIPE,stdout=sp.PIPE) as client:
            conn, _ = sock.accept()
            with conn:
                conn.settimeout(5)
                assert conn.recv(4, socket.MSG_WAITALL) == b"test"
                conn.sendall(b"R")
                conn.shutdown(socket.SHUT_WR)
                assert select.select([client.stdout], [], [], 5)[0]
                assert client.stdout.readline() == b"test>R\n"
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
