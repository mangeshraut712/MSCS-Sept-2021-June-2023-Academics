"""Recheck CS543 arithmetic and archived transcripts without launching Inferno."""
from datetime import datetime, timezone
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
from subprocess import run
import sys
from tempfile import TemporaryDirectory
from struct import pack
import re
from zipfile import ZipFile
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent
documents = ('Problem Set 1 CS543.docx', 'Problem Set 2 CS543.docx',
             'Midterm OS.docx', 'CS543 Final.docx')
for name in documents:
    p = root / "Written work" / name
    with ZipFile(p) as z:
        assert z.testzip() is None
        ET.fromstring(z.read('word/document.xml'))
manifest = (root / 'integration/course.sha256').read_text().splitlines()
required = {
    'A1/dis.c', 'A2/devprog.c', 'A2/dis.c', 'A2/quantum.h', 'A2/test1.b',
    'A3/alloc.c', 'A4/kbd.c', 'A5/devskel.c', 'A5/disk', 'A5/inf-root',
    'integration/build.txt', 'integration/pc.txt', 'integration/extended.txt',
    'integration/check.b', 'integration/guest-init', 'integration/native.sh',
    'integration/build.py', 'integration/pc.py', 'integration/debian.sha256',
    'integration/host_checks.py', 'integration/host_checks.c',
}
assert len(manifest) == len(required)
assert {line.split('  ', 1)[1] for line in manifest} == required
for line in manifest:
    digest, name = line.split('  ', 1)
    h = sha256()
    with (root / name).open('rb') as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b''):
            h.update(chunk)
    assert h.hexdigest() == digest, f'Archived checksum mismatch for {name}'

build = (root / 'integration/build.txt').read_text()
assert 'INFERNO-CHECK PASS' in build and 'A1_OK' in build and 'Host owner: "root"' in build
times = re.findall(r'Kernel built on: (\d+)\s+Build time in hours, minutes and seconds: ([\d:]+)', build)
assert len(times) == 4 and all(datetime.fromtimestamp(int(t), timezone.utc).strftime('%H:%M:%S') == s for t,s in times)
# Check each run independently so duplicated output cannot mask a missing run.
a2, a3 = build.split('Building A2\n')[1].split('Building A3\n')
workers, counter = a3.split('Killed', 1)
assert '\n1\n' in counter.split('Building native')[0]
total = 4 * sum(i % 251 for i in range(3000))  # integration/check.b
for stage in (a2, workers):
    assert 'FAIL' not in stage
    for q in ('1', '100', '8999', '9000', '0', '-1', '9001', '3x', '4294967297'):
        ok = int(q in ('1', '100', '8999', '9000'))
        assert stage.splitlines().count(f'quantum {q} accepted={ok}') == 1
    assert stage.splitlines().count(f'workers total={total}') == 1
for log in ('pc.txt', 'extended.txt'):
    pc = (root / 'integration' / log).read_text()
    keys = 'aoeuAOEU asdfASDF' if log == 'pc.txt' else 'aoeuAOEU fgcrl IDHTN xbm asdfASDF'
    for marker in [f'\n{keys}\n', 'match\nmatch', "cat '#K/skeldata'\nhello\n",
                   "echo bind /tmp/no /tmp/b > '#K/skelctl'\n;\ncat '#K/skeldata'\nmatch\n",
                   'cannot open first mirror\n;\ncat /tmp/b\nmatch\n',
                   'mirror sizes unavailable or unequal', 'match\nshortx', 'PC-CHECK PASS']:
        assert marker in pc, (log, marker)
    if log == 'extended.txt':
        assert 'cannot open second mirror\n;\ncat /tmp/a\nmatch\n' in pc
        assert 'both mirror reads failed' in pc
        for marker in ('bind two disks before reading', 'bind two disks before writing',
                       'cat file1 file2\nmirror\nmirror', 'cat /dev/skeldata\nmirror',
                       'need two distinct mirror paths\n;\ncat \'#K/skeldata\'\nhello',
                       'cat /tmp/a /tmp/b\nrestored\nrestored'):
            assert marker in pc, marker

seg, off = divmod(0x605f, 1 << 13)
assert off < 0x200 and seg * 2**10 + 0x100 + off == 0xd5f
assert (2**32//1024, 2**22*4//1024, 256*2**20//1024) == (2**22, 16384, 2**18)
assert F(100-70, 12000000) == F(1,400000)
assert F(19200,10) * F(200,10**6) == F(384,1000)
assert [seek + F(30000,rpm) for seek in (50,9) for rpm in (3600,10000)] == [F(175,3),53,F(52,3),12]
assert F(10**7,8)*F(10,10**6) == F(25,2)
assert 1024*8*34 == 278528 and (367*8+5)*34+7-1 == 100000
assert F(100,8192) == F(125,10240)
assert 256**3 * 1024 == 16 * 2**30
n = (1024-8)//4
assert (6+n+n*n)*1016 == 65812416
for x in range(65536):
    assert (x+31) & ~31 == ((x+31)//32)*32
    assert (x > 0 and (x & (x-1)) == 0) == (x.bit_count()==1)
assert pack('>B3xIQ',0x31,1024//512,1536//512).hex() == '31000000000000020000000000000003'
print('CS543 archive, arithmetic and transcript checks passed')

run([sys.executable, '-B', root / 'integration/host_checks.py'], check=True, timeout=60)

with TemporaryDirectory() as directory:
    binary = Path(directory) / 'controller'
    run(['cc', '-std=c11', '-Wall', '-Wextra', '-Werror', '-pedantic',
         root / 'exam_controller.c', '-o', binary], check=True)
    run([binary], cwd=directory, check=True, timeout=15)

# Replaying a repeated command must wait for a new prompt. The old command
# can remain on the VGA screen while the current request is still running.
from integration.pc import Console
from unittest.mock import Mock, patch

with TemporaryDirectory() as directory:
    console = Console(None, Path(directory))
    command = "echo bind /tmp/a /tmp/b > '#K/skelctl'"
    stale = f"; {command}\n; echo shortx > /tmp/b\n; {command}\n"
    console.screen = Mock(side_effect=[stale, stale + ";  \n\n"])
    with patch("integration.pc.time.sleep"):
        console.expect(command + "\n;")
    assert console.screen.call_count == 2, "Accepted a stale prompt"
