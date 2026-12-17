"""Exercise selected assignment C routines with small host stand-ins for Inferno types."""
from pathlib import Path
import subprocess
import tempfile
import argparse

ROOT = Path(__file__).resolve().parents[1]


def section(file, start, end):
    text = (ROOT / file).read_text()
    begin = text.index(start)
    return text[begin:text.index(end, begin)]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--sanitize', action='store_true')
    args = parser.parse_args()
    parts = [
        (ROOT / 'A2/quantum.h').read_text(),
        section('A2/dis.c', 'if(r == isched.runhd){\n\t\t\t\tif(r->flags & Ptimesliceflag)', '\n\t\t\tup->env = &up->defenv;'),
        section('A3/alloc.c', 'int\nslabsize(ulong asize)', '\nvoid *\npoolalloc'),
        section('A3/alloc.c', 'void\npooldel(', '\nstatic void*\ndopoolalloc'),
        section('A5/devskel.c', 'typedef struct Mirror Mirror;', '\nstatic Chan*\nskelattach'),
    ]
    with tempfile.TemporaryDirectory() as work:
        for i, text in enumerate(parts):
            Path(work, f'part{i}.h').write_text(text + '\n')
        flags = ['-fsanitize=address,undefined'] if args.sanitize else []
        subprocess.run(['cc', '-std=c11', '-pthread', '-Wall', '-Wextra', '-Werror',
                        *flags, '-I', work, ROOT / 'integration/host_checks.c', '-o', 'checks'],
                       cwd=work, check=True)
        subprocess.run([Path(work) / 'checks'], cwd=work, check=True, timeout=45)


if __name__ == '__main__':
    main()
