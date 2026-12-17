"""Rebuild the static course catalog from the repository guides."""
from pathlib import Path
import argparse
import json
import re
from urllib.parse import quote, unquote

from check import LABS

ROOT = Path(__file__).resolve().parent
REPO = 'https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics'


def url(path):
    path = path.resolve(strict=True).relative_to(ROOT)
    kind = 'tree' if (ROOT / path).is_dir() else 'blob'
    return f'{REPO}/{kind}/main/{quote(path.as_posix())}'


def course(key):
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
    return dict(id=folder.name, term=folder.parent.name[3:].replace('-', ' ').title(),
                code=code, title=title, weeks=weeks, tests=tests, guide=url(folder),
                files=url(folder/'coursework'), archive=url(folder/unquote(archive)))


def render():
    courses = [course(key) for key in LABS]
    downloads = [dict(name=n, url=u, count=c, title=t) for n,u,c,t in re.findall(
        r'^\| \[(.*?\.zip)\]\((https://github.com/.*?)\) \| ([\d,]+) \| (.*?) \|',
        (ROOT/'archive/DOWNLOADS.md').read_text(), re.M)]
    assert len(downloads) == 8 and len(set(c['id'] for c in courses)) == len(courses)
    data = dict(repo=REPO, courses=courses, downloads=downloads)
    return 'const catalog = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail if the portal needs a rebuild')
    target = ROOT / 'docs/catalog.js'
    content = render()
    if parser.parse_args().check:
        if not target.is_file() or target.read_text() != content:
            raise SystemExit('Catalog is out of date. Run python3 -B build_portal.py')
        print('Portal catalog matches course guides and downloads.')
    else:
        target.write_text(content, encoding='utf-8')
