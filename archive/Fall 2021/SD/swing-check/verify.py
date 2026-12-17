"""Run the archived Swing application against a disposable, loopback-only MySQL instance."""
from pathlib import Path
from tempfile import TemporaryDirectory
import argparse
import hashlib
import os
import secrets
import shutil
import socket
import subprocess
import time
from contextlib import contextmanager

HERE = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--legacy", action="store_true", help="apply legacy.patch in a temporary copy of the older UI")
legacy = parser.parse_args().legacy if __name__ == "__main__" else False
base = HERE.parent / "Crime Investigation System" if legacy else HERE.parent
ROOT = base / "Crime Investigation System + Database + Jar Files"
SRC = ROOT / "Crime-Investigation-System/src"
DUMP = ROOT / "Database/crimeinvestigations.sql"
JAR = ROOT / "Jar File/mysql-connector-java-8.0.11.jar"


@contextmanager
def instance(work, port=None):
    sock = work / "local.sock"
    cmd = ["mysqld", "--no-defaults", f"--datadir={work}/data", f"--socket={sock}",
           f"--pid-file={work}/local.pid", "--mysqlx=OFF", "--skip-log-bin"]
    cmd += ["--bind-address=127.0.0.1", f"--port={port}"] if port else ["--skip-networking"]
    with (work / "server.log").open("a") as log:
        proc = subprocess.Popen(cmd, cwd=work, stdout=log, stderr=log)
        try:
            for _ in range(300):
                if proc.poll() is not None:
                    raise RuntimeError("Temporary MySQL could not start")
                if sock.exists():
                    with socket.socket(socket.AF_UNIX) as probe:
                        if probe.connect_ex(str(sock)) == 0:
                            break
                time.sleep(.1)
            else:
                raise TimeoutError("Temporary MySQL did not start")
            yield sock
        finally:
            if proc.poll() is None:
                proc.terminate()
            proc.wait(timeout=60)


def run(work):
    classes = work / "classes"
    classes.mkdir()
    source = work / "src"
    for file in SRC.rglob("*.java"):
        target = source / file.relative_to(SRC)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(file.read_text())  # Normalize CRLF before patching.
    subprocess.run(["patch", "-p1", "-F0", "-i", HERE / "photo.patch"], cwd=source, check=True)
    if legacy:
        subprocess.run(["patch", "-p1", "-F0", "-i", HERE / "legacy.patch"], cwd=source, check=True)
        for asset in (SRC.parent / "bin").iterdir():
            if asset.suffix in (".jpg", ".png"):
                shutil.copy(asset, classes)
        (work / "criminals").mkdir()
    else:
        shutil.copytree(SRC / "assets", classes / "assets")
    subprocess.run(["javac", "-proc:none", *(() if legacy else ("-Xlint:all",)), "-cp", JAR, "-d", classes,
                    *source.rglob("*.java"), HERE / "SwingCheck.java"], cwd=work, check=True)
    subprocess.run(["mysqld", "--no-defaults", "--initialize-insecure",
                    f"--datadir={work}/data", f"--log-error={work}/init.log"], cwd=work, check=True)
    dbpass, station, officer = secrets.token_hex(16), secrets.token_hex(8), secrets.token_hex(8)
    with instance(work) as sock:
        # The fresh server has no TCP listener during import. Set new test passwords
        # on the copies of both demo rows. No archived passwords are needed.
        sql = b"CREATE DATABASE coursework; USE coursework;\n" + DUMP.read_bytes() + f"""
        UPDATE police_station SET password='{station}';
        UPDATE police_officer SET password='{officer}';
        ALTER USER 'root'@'localhost' IDENTIFIED BY '{secrets.token_hex(20)}';
        CREATE USER 'course_test'@'127.0.0.1' IDENTIFIED BY '{dbpass}';
        GRANT SELECT,INSERT,DELETE ON coursework.* TO 'course_test'@'127.0.0.1';
        """.encode()
        subprocess.run(["mysql", "--no-defaults", "--protocol=socket", f"--socket={sock}",
                        "-uroot"], cwd=work, input=sql, check=True)
    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 0))
        port = probe.getsockname()[1]
    with instance(work, port):
        url = (f"jdbc:mysql://127.0.0.1:{port}/coursework?useSSL=false"
               "&serverTimezone=UTC&allowPublicKeyRetrieval=true&connectTimeout=3000")
        env = dict(os.environ, CRIME_DB_URL=url, CRIME_DB_USER="course_test", CRIME_DB_PASS=dbpass,
                   CHECK_STATION=station, CHECK_OFFICER=officer)
        subprocess.run(["java", "-ea", f"-Dlegacy={str(legacy).lower()}", "-Djava.awt.headless=false", "-Dapple.awt.UIElement=true",
                        "-cp", os.pathsep.join(map(str, [classes, JAR])), "SwingCheck"],
                       env=env, cwd=work, check=True, timeout=90)


if __name__ == "__main__":
    if hashlib.sha256(DUMP.read_bytes()).hexdigest() != "d06fdcbfacecf3f3829aa77721649f13a2ad94b580dbd4cbcdb58050d0f9e058":
        raise ValueError("Course SQL dump changed. Review it before running.")
    with TemporaryDirectory(prefix="sd-", dir="/tmp") as directory:
        run(Path(directory))
