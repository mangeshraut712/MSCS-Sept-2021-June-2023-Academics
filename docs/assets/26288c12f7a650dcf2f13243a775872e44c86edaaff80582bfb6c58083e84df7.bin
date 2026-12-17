"""Boot a rebuilt CS543 kernel and exercise its PS/2 keyboard and two-file mirror."""

import argparse
from pathlib import Path
import shutil
import subprocess as sp
import tempfile
import time


DISKS = Path(__file__).resolve().parents[1] / "A5"
KEYS = {" ": "spc", "\n": "ret", "/": "slash", "'": "apostrophe", "#": "shift-3",
        ">": "shift-dot", "-": "minus", "{": "shift-bracket_left", "}": "shift-bracket_right"}


class Console:
    def __init__(self, vm, folder):
        self.vm = vm
        self.vga = folder / "vga"

    def command(self, command):
        self.vm.stdin.write((command + "\n").encode())
        self.vm.stdin.flush()

    def type(self, text):
        for char in text:
            key = KEYS.get(char, "shift-" + char.lower() if char.isupper() else char)
            self.command("sendkey " + key + " 15")
            time.sleep(0.045)

    def screen(self):
        # Read the simulated VGA text buffer only. Each character occupies
        # one byte followed by its color attribute in 80-column text mode.
        self.vga.unlink(missing_ok=True)
        self.command("pmemsave 0xb8000 4000 vga")
        for _ in range(100):
            if self.vga.exists() and self.vga.stat().st_size == 4000:
                text = self.vga.read_bytes()[::2].decode("cp437")
                return "\n".join(text[i:i+80].rstrip() for i in range(0, 2000, 80))
            time.sleep(.02)
        raise RuntimeError("QEMU did not provide the text buffer")

    def expect(self, expected, timeout=12):
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            screen = self.screen()
            # A repeated bind/read can still be visible higher up on the VGA
            # screen. Wait for the latest prompt before typing the next key.
            if screen.rstrip().endswith(expected):
                print(expected, flush=True)
                return
            time.sleep(.2)
        raise AssertionError(f"Expected {expected!r} on the guest screen:\n{screen}")

    def run(self, command, response=""):
        self.type(command + "\n")
        self.expect(command + "\n" + (response + "\n" if response else "") + ";")


def exercise(console):
    console.expect("init: starting shell\n;", timeout=50)
    console.run("ls '#K'", "#K/skelctl\n#K/skeldata")
    console.type("echo ")
    console.command("sendkey ctrl-alt-backslash 60")
    time.sleep(.25)
    console.type("asdfASDF yuiop GHJKL bnm")
    console.command("sendkey ctrl-alt-backslash 60")
    time.sleep(.25)
    console.type(" asdfASDF\n")
    console.expect("echo aoeuAOEU fgcrl IDHTN xbm asdfASDF\naoeuAOEU fgcrl IDHTN xbm asdfASDF\n;")
    console.run("bind -a '#S' /dev")
    console.type("mount -c {disk/kfs -n main -PW /dev/sdC0/data} /n/kfs\n")
    console.expect("kfs: initializing minimal user table\n;", timeout=40)
    console.run("bind -bc /n/kfs/tmp /tmp")
    console.run("cat '#K/skeldata'", "cat: error reading #K/skeldata: bind two disks before reading")
    console.run("echo test > '#K/skeldata'", "echo: write error: bind two disks before writing")
    # Follow the recorded A5 session using a writable directory on the KFS copy.
    console.run("bind -a '#K' /dev")
    console.run("cd /tmp")
    console.run("echo hello > file1")
    console.run("echo world > file2")
    console.run("echo file1 file2 > /dev/skelctl",
                'echo: write error: unknown control message "file1 file2"')
    console.run("echo bind file1 file2 > /dev/skelctl")
    console.run("echo mirror > /dev/skeldata")
    console.run("cat file1 file2", "mirror\nmirror")
    console.run("cat /dev/skeldata", "mirror")
    console.run("echo hello > /tmp/a")
    console.run("echo world > /tmp/b")
    bind = "echo bind /tmp/a /tmp/b > '#K/skelctl'"
    console.run(bind)
    console.run("cat '#K/skeldata'", "hello")
    # A failed bind must leave the prior pair available for both reads and writes.
    console.run("echo bind /tmp/b /tmp/b > '#K/skelctl'",
                "echo: write error: need two distinct mirror paths")
    console.run("cat '#K/skeldata'", "hello")
    console.run("echo match > '#K/skeldata'")
    console.run("cat /tmp/a /tmp/b", "match\nmatch")
    console.run("echo bind /tmp/no /tmp/b > '#K/skelctl'")
    console.run("cat '#K/skeldata'", "match")
    console.run("echo error > '#K/skeldata'", "echo: write error: cannot open first mirror")
    console.run("cat /tmp/b", "match")
    console.run("echo bind /tmp/a /tmp/missing > '#K/skelctl'")
    console.run("echo error > '#K/skeldata'", "echo: write error: cannot open second mirror")
    console.run("cat /tmp/a", "match")
    console.run("echo bind /tmp/no /tmp/missing > '#K/skelctl'")
    console.run("cat '#K/skeldata'", "cat: error reading #K/skeldata: both mirror reads failed")
    console.run("echo shortx > /tmp/b")
    console.run(bind)
    console.run("echo fail > '#K/skeldata'", "echo: write error: mirror sizes unavailable or unequal")
    console.run("cat /tmp/a /tmp/b", "match\nshortx")
    console.run("echo world > /tmp/b")
    console.run("echo bind /tmp/b /tmp/a > '#K/skelctl'")
    console.run("cat '#K/skeldata'", "world")
    console.run("echo restored > '#K/skeldata'")
    console.run("cat /tmp/a /tmp/b", "restored\nrestored")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kernel", type=Path, help="ipcdisk.gz from build.py --native")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        for name in ("disk", "inf-root"):
            shutil.copyfile(DISKS / name, folder / name)
        sp.run(["mcopy", "-o", "-i", "disk", args.kernel.resolve(), "::ipc.gz"], cwd=tmp, check=True)
        args = ["qemu-system-i386", "-accel", "tcg", "-cpu", "pentium3", "-m", "128",
                "-boot", "a", "-nic", "none", "-monitor", "stdio", "-display", "none",
                "-no-reboot", "-drive", "file=disk,if=floppy,format=raw,snapshot=on",
                "-drive", "file=inf-root,format=raw,if=ide,index=0,snapshot=on", "-serial", "none"]
        with sp.Popen(args, cwd=tmp, stdin=sp.PIPE, stdout=sp.DEVNULL) as vm:
            try:
                exercise(Console(vm, folder))
            finally:
                vm.terminate()
    print("PC-CHECK PASS")


if __name__ == "__main__":
    main()
