"""Offline contributor checks. Run at any location inside a complete Git clone."""
import hashlib
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote

from build_portal import ROOT, LABS, render


def git_files():
    raw = subprocess.check_output(['git', 'ls-files', '-z'], cwd=ROOT)
    return {ROOT / name.decode() for name in raw.split(b'\0') if name}


def has_anchor(path, anchor):
    if path.is_dir():
        path = path / 'README.md'
    if not path.is_file():
        return False
    text = path.read_text(encoding='utf-8')
    line = re.fullmatch(r'L(\d+)(?:-L(\d+))?', anchor)
    if line:
        return 1 <= int(line[1]) <= int(line[2] or line[1]) <= len(text.splitlines())
    if f'id="{anchor}"' in text:
        return True
    return any(re.sub(r'[^\w -]', '', title.lower()).replace(' ', '-') == anchor
               for title in re.findall(r'^#+ (.+)$', text, re.M))


def main():
    files = git_files()
    directories = {parent for f in files for parent in f.parents if parent.is_relative_to(ROOT)}
    destinations = files | directories
    errors = []
    count = 0
    for page in sorted(p for p in files if p.suffix == '.md'):
        text = page.read_text(encoding='utf-8')
        for href in re.findall(r'\]\(([^)]+)\)', text):
            if href.startswith(('https://', 'http://', 'mailto:')):
                continue
            count += 1
            path, _, anchor = href.partition('#')
            target = (page.parent / unquote(path.strip('<>'))).resolve() if path else page
            if target not in destinations or not target.exists():
                errors.append(f'{page.relative_to(ROOT)} missing target {href}')
            elif anchor and not has_anchor(target, unquote(anchor)):
                errors.append(f'{page.relative_to(ROOT)} unknown anchor {href}')

    checks = (ROOT / 'resources.sha256').read_text().splitlines()
    for check in checks:
        expected, name = check.split('  ', 1)
        path = ROOT / name
        if path not in files or hashlib.sha256(path.read_bytes()).hexdigest() != expected:
            errors.append(f'Archived copy changed or missing at {name}')

    total = 0
    for name in LABS:
        base = ROOT / name
        inventory = (base / 'FILES.md').read_text()
        indexed = {base / unquote(p) for p in re.findall(r'^\| \[.*?\]\((coursework/[^)]+)\)', inventory, re.M)}
        actual = {p for p in files if p.is_relative_to(base / 'coursework')}
        total += len(actual)
        for mismatch in actual ^ indexed:
            errors.append(f'Check inventory for {mismatch.relative_to(ROOT)}')
    if (ROOT / 'docs/catalog.js').read_text(encoding='utf-8') != render():
        errors.append('Rebuild the catalog with python3 -B build_portal.py')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'Passed {count} local links, {len(checks)} checksums, {total} inventory entries and the portal catalog.')
    subprocess.run([sys.executable, '-B', '-S', ROOT / 'check.py', '--starter'], check=True)


if __name__ == '__main__':
    main()
