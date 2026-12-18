"""Read-only archive checks. Requires Python 3, ffprobe and macOS textutil."""
from pathlib import Path
import re
import subprocess
import tempfile
from xml.etree import ElementTree as ET
from urllib.parse import urlsplit
from zipfile import ZipFile

root = Path(__file__).resolve().parent
decks = {
    'CPT.pptx': (8, 0),
    'Group project info 648.pptx': (16, 15),
    'Rehearsal.pptx': (16, 15),
}
required = set(decks) | {
    'Tips for Working as a Team.docx', 'Rubric for team project.docx',
    'Student paper example Program Evaluation Annotated Bibliography.docx',
    'Datasets Review Rubric template.docx', 'Peer Assessment form INFO 648.doc',
    'Healthcare Data Set Review example #1.docx', 'Healthcare Data Set Review example #2.docx',
    'Annotated Bibliography.docx', 'Artificial Intelligence in Healthcare.docx',
    'Briefing Paper.docx', 'Briefing Paper final.docx', 'CPT.docx', 'Dataset.docx',
    'DB4.docx', 'db-5.docx', 'INFO-648 Team Purple.docx', 'Team Project v3.docx',
    'Reflective_Evaluation_Fall2021.docx', 'Data Sets Review short paper(1).docx',
    'INFO 648 Spring 2022 Syllabus 031822(1).docx',
    'Forum- DB#3 (Week 5) Safety, Quality & Value; EBM & Guidelines .docx',
}
materials = [p for folder in ("Course materials", "Team work", "Discussions", "Papers", "Data review")
             for p in (root / folder).iterdir() if p.is_file()]
missing = required - {p.name for p in materials}
assert not missing, sorted(missing)
for path in sorted(materials):
    if path.suffix not in ('.docx', '.pptx'):
        continue
    with ZipFile(path) as z:
        assert z.testzip() is None, path
        for name in z.namelist():
            if name.endswith(('.xml', '.rels')):
                ET.fromstring(z.read(name))
        if path.suffix == '.docx':
            body = ET.fromstring(z.read('word/document.xml'))
            text = ''.join(t.text or '' for t in body.findall('.//{*}t'))
            assert text.strip(), path
            if 'Syllabus' in path.name:
                weights = [int(w) for w in re.findall(r'\((\d+)%\)', text)]
                assert weights == [15, 15, 15, 25, 25, 5], weights
                guide = (root / 'COURSEWORK.md').read_text()
                assert [int(w) for w in re.findall(r' · (\d+)% \|', guide)] == weights
            if path.name == 'Dataset.docx':
                assert all('Part ' + part in text for part in 'ABCD')
                links = re.findall(r'https://[^\s/]+', text)
                assert any(urlsplit(link).hostname == 'data.cdc.gov' for link in links)
            if path.name.startswith('Reflective'):
                assert 'Spring 2022' in text and text.count('ANS:') == 3
            pages = ET.fromstring(z.read('docProps/app.xml')).findtext('{*}Pages')
            print(path.name, pages, 'cached pages')
        else:
            slides = [n for n in z.namelist() if re.fullmatch(r'ppt/slides/slide\d+.xml', n)]
            clips = [n for n in z.namelist() if n.endswith('.m4a')]
            if path.name in decks:
                assert (len(slides), len(clips)) == decks[path.name], path
            # A playable clip can still be assigned to the wrong slide or cut short.
            if path.name in decks and clips:
                for index in range(1, 17):
                    links = ET.fromstring(z.read(f'ppt/slides/_rels/slide{index}.xml.rels'))
                    media = {link.get('Target') for link in links if link.get('Target').endswith('.m4a')}
                    expected = {f'../media/media{index}.m4a'} if index <= 15 else set()
                    assert media == expected, (path, index, media)
            total = 0
            for name in clips:
                with tempfile.NamedTemporaryFile(suffix='.m4a') as f:
                    f.write(z.read(name))
                    f.flush()
                    seconds = float(subprocess.check_output([
                        'ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                        '-of', 'csv=p=0', f.name]))
                    assert seconds > 0
                    total += seconds
                    if path.name == 'Rehearsal.pptx':
                        index = int(re.fullmatch(r'ppt/media/media(\d+)\.m4a', name)[1])
                        slide = ET.fromstring(z.read(f'ppt/slides/slide{index}.xml'))
                        duration = str(round(seconds * 1000))
                        assert any(n.get('dur') == duration for n in slide.iter()), (path, name)
                        advance = {n.get('advTm') for n in slide.iter() if 'advTm' in n.attrib}
                        assert advance == ({duration} if index >= 10 else set()), (path, name)
            if path.name == 'Rehearsal.pptx':
                assert 300 <= total <= 600, total
            print(path.name, len(slides), 'slides', len(clips), 'audio files', round(total, 2), 'seconds')
peer = subprocess.check_output(['textutil', '-convert', 'txt', '-stdout',
                                root / 'Team work' / 'Peer Assessment form INFO 648.doc'], text=True)
assert 'Team Purple' in peer and 'Contribution Points' in peer
print('Peer form readable')
