"""Compile additions directly, optionally including the upstream free tree."""
from pathlib import Path
from subprocess import run, check_output
from tempfile import TemporaryDirectory
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
PIN = "36616fe590c21a8d04981dcce15db66639f7bbd7"


def additions(name):
    return '\n'.join(line[1:] for line in (ROOT / name).read_text().splitlines()
                     if line.startswith('+') and not line.startswith('+++'))


def between(text, start, stop):
    pos = text.index(start)
    return text[pos:text.index(stop, pos)]


def patched_tree(repo, work):
    for patch in sorted(ROOT.glob('A*/*.patch')):
        name = patch.read_text().splitlines()[0].split(' a/')[1]
        target = work / patch.parent.name / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(check_output(['git', '-C', repo, 'show', PIN + ':' + name]))
        run(['git', 'apply', '--unidiff-zero', '--whitespace=nowarn', patch],
            cwd=work / patch.parent.name, check=True)
    alloc = (work / 'A3/emu/port/alloc.c').read_text()
    return between(alloc, 'void\npooldel(', '\nstatic void*\ndopoolalloc')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', type=Path)
    parser.add_argument('--sanitize', action='store_true')
    args = parser.parse_args()
    dis = additions('A2/dis.c.patch')
    alloc = additions('A3/alloc.c.patch')
    tables = additions('A4/kbd.c.patch')
    with TemporaryDirectory() as directory:
        work = Path(directory)
        flags = ['-fsanitize=address,undefined'] if args.sanitize else []
        if args.source:
            tree = patched_tree(args.source, work)
            flags.append('-DFULL_TREE')
        else:
            tree = ('static void discard(Pool *p, Bhdr *t){\n'
                    + between(alloc, 'int slot;', 'size = slabsize(q->size);')
                    + '}\nstatic void remember(Pool *p, Bhdr *q){ int size;\n'
                    + between(alloc, 'size = slabsize(q->size);', 'slabadd(') + '}')
        parts = [
            (ROOT / 'A2/quantum.h').read_text(),
            between(dis, 'if(r == isched.runhd){', 'if(vflag)') + '}',
            between(alloc, 'int\nslabsize(ulong asize)', 'void *'),
            tree,
            (ROOT / 'A5/mirror.inc').read_text().split('static long')[0],
            re.sub(r'(?m)^(\[0x[0-9a-fA-F]+\])\s+', r'\1 = ',
                   between(tables, 'Rune kbtabdvorak[]', 'static Rune *kbtabptr')),
            additions('A1/dis.c.patch').split('if(vflag){')[1].rsplit('}', 1)[0]
                .replace('lud', 'lu'),
            between(additions('A2/devprog.c.patch'), 'new_quanta =', 'break;'),
        ]
        for i, text in enumerate(parts):
            (work / f'part{i}.h').write_text(text + '\n')
        run(['cc', '-std=c11', '-pthread', '-Wall', '-Wextra', '-Werror',
             *flags, '-I', work, ROOT / 'integration/host_checks.c', '-o', 'checks'],
            cwd=work, check=True)
        run([work / 'checks'], cwd=work, check=True, timeout=45)


if __name__ == '__main__':
    main()
