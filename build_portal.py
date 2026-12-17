"""Rebuild the static course catalog from the repository guides."""
from pathlib import Path
import argparse
import hashlib
import zipfile
from build_previews import OFFICE
from fnmatch import fnmatchcase
import subprocess
import json
import re
from urllib.parse import quote, unquote

from check import LABS
from course_materials import MATERIALS, PACKAGES

ROOT = Path(__file__).resolve().parent
REPO = 'https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics'


def url(path):
    path = path.resolve(strict=True).relative_to(ROOT)
    kind = 'tree' if (ROOT / path).is_dir() else 'blob'
    return f'{REPO}/{kind}/main/{quote(path.as_posix())}'


def paths_under(files, directory):
    prefix = directory.relative_to(ROOT).as_posix() + '/'
    return sorted(p.removeprefix(prefix) for p in files if p.startswith(prefix))


def attach_materials(key, items, originals):
    course_id = key.split('/')[1]
    rules = MATERIALS.get(course_id, MATERIALS.get(course_id.split('-')[0]))
    if not rules or len(items) != len(rules):
        raise ValueError(f'Incomplete material mapping for {key}')
    packages = {name: slots for name, slots in PACKAGES.items()
                if name.startswith(key[:2] + '-' + course_id.split('-')[0] + '-')}
    for i, (item, rule) in enumerate(zip(items, rules)):
        selected = set()
        for pattern in rule.split('|'):
            if pattern.endswith('/'):
                pattern += '*'
            matches = {j for j, name in enumerate(originals) if fnmatchcase(name, pattern)}
            if not matches:
                raise ValueError(f'{key} missing {pattern}')
            selected.update(matches)
        item['related'] = sorted(selected)
        item['packages'] = [name for name, slots in packages.items() if i in slots]
    return list(packages)


def course(key, files):
    folder = ROOT / key
    text = (folder / 'README.md').read_text()
    code, title = re.search(r'^# (.*?) · (.*)$', text, re.M).groups()
    archive = re.search(r'\[Original course folder\]\((.*?)\)', text)[1]
    weeks = []
    for page in sorted((folder / 'weeks').glob('week-*.md')):
        body = page.read_text()
        title_line = re.search(r'^# .*? · Week (\d+) · (.*)$', body, re.M)
        assert int(title_line[1]) == len(weeks)
        question, resource = body.split('## Try it\n\n')[1].split('\n\nUse [', 1)
        target = resource.split('](', 1)[1].split(')', 1)[0]
        answer = body.split('</summary>')[1].split('</details>')[0].strip()
        weeks.append(dict(title=title_line[2], question=question, answer=answer,
                          resource=url(page.parent / unquote(target)), page=url(page)))
    tests = [dict(label=a, title=b, url=url(folder / unquote(c))) for a,b,c in
             re.findall(r'^\| (Midterm|Final|Project.*?) \| \[(.*?)\]\((.*?)\)', text, re.M)]
    assert len(weeks) == 11 and len(tests) >= 3, key
    original_folder = (folder/unquote(archive)).resolve(strict=True)
    originals = paths_under(files, original_folder)
    study = paths_under(files, folder)
    packages = attach_materials(key, weeks + tests, originals)
    return dict(originals=originals, study=study, packages=packages, id=folder.name, term=folder.parent.name[3:].replace('-', ' ').title(),
                code=code, title=title, weeks=weeks, tests=tests, guide=url(folder),
                files=url(folder/'coursework'), archive=url(folder/unquote(archive)))


def publish_files(files, write):
    """Store each file once in the site, without an executable web extension."""
    manifest = {}
    assets = ROOT / 'docs/assets'
    if write:
        assets.mkdir(exist_ok=True)
    for name in files:
        if not re.match(r'^(archive/|0[1-6]-[^/]+/[^/]+/)', name):
            continue
        path = ROOT / name
        data = path.read_bytes()
        digest = hashlib.sha256(data).hexdigest()
        target = assets / (digest + '.bin')
        if write and not target.exists():
            target.write_bytes(data)
        if not target.is_file() or target.read_bytes() != data:
            raise ValueError(f'Missing or changed site file for {name}. Rebuild the portal.')
        entry = dict(key=digest, size=len(data))
        if path.suffix.lower() in OFFICE:
            pdf = ROOT / 'docs/reading' / (digest + '.pdf')
            if not pdf.is_file() or not pdf.read_bytes().startswith(b'%PDF'):
                raise ValueError(f'Run build_previews.py for {name}')
            entry['pdf'] = True
        if path.suffix in {'.p', '.mat', '.db'}:
            entry['summary'] = json.loads((ROOT / 'docs/reading' / (digest + '.json')).read_text())
        if path.suffix == '.jar':
            with zipfile.ZipFile(path) as jar:
                entry['entries'] = jar.namelist()
        manifest[name] = entry
    return manifest


def render(write=False):
    files = subprocess.check_output(['git', 'ls-files', '-z'], cwd=ROOT).decode().split('\0')
    courses = [course(key, files) for key in LABS]
    roots = tuple(unquote(c['archive'].split('/main/')[1]) + '/' for c in courses)
    shared = sorted(p for p in files if p.startswith('archive/') and not p.startswith(roots))
    downloads = [dict(name=n, url=u, count=c, title=t) for n,u,c,t in re.findall(
        r'^\| \[(.*?\.zip)\]\((https://github.com/.*?)\) \| ([\d,]+) \| (.*?) \|',
        (ROOT/'archive/DOWNLOADS.md').read_text(), re.M)]
    assert len(downloads) == 8 and len(set(c['id'] for c in courses)) == len(courses)
    if set(PACKAGES) != {d['name'] for d in downloads} or set(PACKAGES) != {
            name for c in courses for name in c['packages']}:
        raise ValueError('Missing or unassigned download')
    data = dict(repo=REPO, courses=courses, downloads=downloads, shared=shared,
                assets=publish_files(files, write))
    return 'const catalog = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail if the portal needs a rebuild')
    target = ROOT / 'docs/catalog.js'
    check = parser.parse_args().check
    content = render(write=not check)
    if check:
        if not target.is_file() or target.read_text() != content:
            raise SystemExit('Catalog is out of date. Run python3 -B build_portal.py')
        print('Portal catalog matches course guides and downloads.')
    else:
        target.write_text(content, encoding='utf-8')
