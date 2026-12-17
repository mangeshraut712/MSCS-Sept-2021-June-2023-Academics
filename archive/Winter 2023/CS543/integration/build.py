"""Build CS543 inside a networkless x86 guest. No root, host installs or mounts."""
import argparse
import base64
import concurrent.futures
import hashlib
import os
from pathlib import Path
import shutil
import subprocess as sp
import tempfile

HERE = Path(__file__).resolve().parent
REVISION = "36616fe590c21a8d04981dcce15db66639f7bbd7"
UPSTREAM = "https://github.com/inferno-os/inferno-os.git"


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def fetch(entry, *, offline=False):
    expected, name, relative = entry.split()
    file = Path(name)
    if not file.exists():
        if offline:
            raise FileNotFoundError(f"Missing offline dependency: {name}")
        sp.run(["curl", "--retry", "2", "-fsSL", "https://deb.debian.org/debian/" + relative,
                "-o", file], check=True)
    if sha(file) != expected:
        raise ValueError(f"{name} differs from the tested release. Supply the pinned version via --cache.")
    return file


def prepare(root, source, cache, *, offline=False):
    entries = (HERE / "debian.sha256").read_text().splitlines()
    if cache:
        for entry in entries:
            name = entry.split()[1]
            if (cache / name).is_file():
                shutil.copyfile(cache / name, name)
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        archives = list(pool.map(lambda entry: fetch(entry, offline=offline), entries))
    for package in archives:
        if package.name == "linux":
            continue
        members = sp.check_output(["ar", "t", package], text=True).splitlines()
        data = next(member for member in members if member.startswith("data.tar"))
        sp.run(["tar", "-xf", "-", "-C", root],
               input=sp.check_output(["ar", "p", package, data]), check=True)
    for name in ("proc", "sys", "dev", "run", "etc", "home", "tmp", "usr/inferno", "work"):
        (root / name).mkdir(exist_ok=True, parents=True)
    for name in ("cc", "gcc", "ld", "as", "ar", "nm", "strip", "ranlib", "objcopy"):
        target = "gcc-12" if name in ("cc", "gcc") else "i686-linux-gnu-" + name
        (root / "usr/bin" / name).symlink_to(target)
    if not source:
        if offline:
            raise ValueError("A local source checkout is required for an offline build")
        source = Path("source")
        sp.run(["git", "init", "-q", source], check=True)
        sp.run(["git", "-C", source, "fetch", "--depth=1", UPSTREAM, REVISION], check=True)
    with open("source.tar", "wb") as out:
        sp.run(["git", "-C", source, "archive", REVISION], stdout=out, check=True)
    sp.run(["tar", "-xf", "source.tar", "-C", root / "usr/inferno"], check=True)
    for directory in ("A1", "A2", "A3", "A4", "A5", "integration"):
        dest = root / "work" / directory
        dest.mkdir()
        for path in (HERE.parent / directory).iterdir():
            if path.suffix in (".c", ".h", ".b", ".sh"):
                shutil.copy2(path, dest)
    shutil.copyfile(HERE / "guest-init", root / "init")
    (root / "init").chmod(0o755)
    with open("initrd", "wb") as out:
        names = sp.check_output(["find", ".", "-print"], cwd=root)
        sp.run(["cpio", "-o", "-H", "newc"], cwd=root, input=names, stdout=out, check=True)


def build(output, native):
    guest = ["qemu-system-x86_64", "-machine", "pc,accel=tcg", "-cpu", "max",
             "-smp", "3", "-m", "1792", "-nic", "none", "-monitor", "none",
             "-display", "none", "-no-reboot", "-kernel", "linux", "-initrd", "initrd",
             "-append", "console=ttyS0 quiet panic=1" + (" native=1" if native else ""),
             "-serial", "stdio"]
    with open("serial", "wb") as out:
        sp.run(guest, stdin=sp.DEVNULL, stdout=out, timeout=2400, check=True)
    log = Path("serial").read_text(errors="replace")
    text, _, payload = log.partition("BEGIN-KERNEL\n")
    print(text)
    if "INFERNO-CHECK PASS" not in log:
        raise RuntimeError("Guest did not report a successful run")
    if native:
        kernel, _, trailer = payload.partition("END-KERNEL\n")
        raw = base64.b64decode("".join(kernel.split()), validate=True)
        digest = hashlib.sha256(raw).hexdigest()
        if digest not in trailer:
            raise ValueError("Kernel transfer checksum mismatch")
        (output / "ipcdisk.gz").write_bytes(raw)
        print(trailer)
        text += trailer
    (output / "build.log").write_text(text)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New directory for the log and optional PC kernel")
    parser.add_argument("--native", action="store_true", help="Also build the A4/A5 PC kernel")
    parser.add_argument("--source", type=Path, help="Local Inferno git checkout with the pinned commit")
    parser.add_argument("--cache", type=Path, help="Directory of pinned .deb files and linux")
    parser.add_argument("--offline", action="store_true", help="Require a complete local source and package cache")
    args = parser.parse_args()
    if args.offline:
        if not args.source or not args.cache:
            parser.error("--offline requires both --source and --cache")
        for entry in (HERE / "debian.sha256").read_text().splitlines():
            name = entry.split()[1]
            if not (args.cache / name).is_file():
                parser.error(f"Missing offline dependency: {name}")
        os.environ["GIT_NO_LAZY_FETCH"] = "1"
    output = args.output.resolve()
    output.mkdir()
    source = args.source.resolve() if args.source else None
    cache = args.cache.resolve() if args.cache else None
    with tempfile.TemporaryDirectory() as tmp:
        before = Path.cwd()
        try:
            os.chdir(tmp)
            root = Path("root")
            root.mkdir()
            prepare(root, source, cache, offline=args.offline)
            print("Building in QEMU. This can take several minutes.", flush=True)
            build(output, args.native)
        finally:
            os.chdir(before)


if __name__ == "__main__":
    main()
