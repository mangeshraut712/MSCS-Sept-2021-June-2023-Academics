"""Read-only checks. Never print participant details."""
from collections import Counter
import json
import subprocess
from datetime import datetime
from pathlib import Path
from statistics import mean
from zipfile import ZipFile
from xml.etree import ElementTree
from openpyxl import load_workbook

root = Path(__file__).resolve().parent
required = (
    'Individual work/DOET-1.docx',
    'Group study/GROUP 5 - GRP-03 - Heuristic Analysis Spreadsheet.xlsx',
    'Group study/GRP-02c Suggested User Survey Outline.docx',
    'Group study/GRP-02d Interview Preparation.docx',
    'Group study/Group 5 - Competitive Analysis.xlsx',
    'Group study/Group 5 - Newegg Coded Results.xlsx',
    'Individual work/IND-01 HINTS & Tips for Personas Scenarios Flows.docx',
    'Course materials/INFO608_McLaurin.docx',
    'Individual work/Individual-1.docx',
    'Reconstructed final/Study-summary.mp4',
    'Reconstructed final/TRANSCRIPT.md',
    'Reconstructed final/REFLECTION.md',
    'Individual work/doet-2.docx',
    'Individual work/doet-3.docx',
    'Group study/participant b.mp4',
    'Course materials/week 5-6.pptx',
)
missing = [name for name in required if not (root / name).is_file() or not (root / name).stat().st_size]
if missing:
    raise FileNotFoundError(f"Missing study files: {missing}")

for name in required:
    path = root / name
    if path.suffix == ".mp4":
        probe = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "stream=codec_type:format=duration",
             "-of", "json", str(path)], capture_output=True, check=True, timeout=30, text=True)
        media = json.loads(probe.stdout)
        types = {stream["codec_type"] for stream in media["streams"]}
        if not {"audio", "video"} <= types or not float(media["format"]["duration"]) > 0:
            raise ValueError(f"Missing audio, video or duration in {name}")
    if path.suffix in ('.docx', '.pptx', '.xlsx'):
        with ZipFile(path) as package:
            assert package.testzip() is None
            for part in package.namelist():
                if part.endswith(('.xml', '.rels')):
                    doc = ElementTree.fromstring(package.read(part))
                    if part == 'word/document.xml':
                        body = ' '.join(t.text or '' for t in doc.findall('.//{*}t')).lower()
                        markers = {
                            'DOET-1.docx': ('doet-01', 'discoverability', 'paradox'),
                            'doet-3.docx': ('doet-02', 'knowledge in the head', 'sound'),
                            'doet-2.docx': ('doet-03', 'slips', 'diamond'),
                            'Individual-1.docx': ('scenario', 'persona', 'flow', 'i7', 'hard drive'),
                        }
                        if any(term not in body for term in markers.get(path.name, ())):
                            raise ValueError(f"Assignment content mismatch in {path.name}")
print("Verified required study files and both recordings' stream metadata")
for path in (root / name for name in required if name.endswith(".xlsx")):
    book = load_workbook(path, data_only=True)
    for sheet in book:
        assert not any(cell.data_type == 'e' for row in sheet for cell in row)
    if 'Competitive' in path.name:
        sites = ['NewEgg', 'B&H Photo', 'Micro Center', 'TigerDirect', 'Best Buy']
        for sheet in book:
            if [sheet.cell(i, 1).value for i in range(4, 9)] != sites:
                raise ValueError('Site order differs across comparison sheets')
        for title, count, totals in (
            ('Usability Scores', 8, [9.46875, 9, 9.125, 9.625, 9.375]),
            ('Utility Scores', 10, [9.175, 7.25, 6.75, 8.8, 9.1]),
        ):
            for index, expected in enumerate(totals, 4):
                row = [cell.value for cell in book[title][index]]
                scores = [x for x in row[5:-1] if x is not None]
                if len(scores) != count or not all(0 <= x <= 10 for x in scores) or mean(scores) != row[-1] or row[-1] != expected:
                    raise ValueError(f'Comparison mismatch in {title} row {index}')
        print('Verified all ten competitive averages across five sites')
    if 'Coded' in path.name:
        responses = [r for r in book['Raw Survey Responses'].values if isinstance(r[0], datetime)]
        assert len(responses) == len(set(r[1] for r in responses)) == 35
        raw = book['Raw Survey Responses']
        if raw['W1'].value != 'Q10_4' or 'filters' not in raw['W2'].value:
            raise ValueError('Search item changed')
        if Counter(r[22] for r in responses) != {
            'Strongly agree': 12, 'Somewhat agree': 7, 'Neither agree nor disagree': 10,
            'Somewhat disagree': 1, 'Strongly disagree': 5,
        }:
            raise ValueError('Search response distribution changed')
        print('35 dated responses with distinct identifiers and verified search ratings')
    if 'Heuristic' in path.name:
        rows = list(book.worksheets[0].values)[4:39]
        assert len(rows) == 35 and all(row[1] for row in rows)
        master = [r for r in list(book.worksheets[2].values)[4:] if r[1]]
        def observations(records):
            return Counter((r[1], r[5:11]) for r in records)
        if observations(master) != observations(rows) or len({r[1] for r in rows}) != 34:
            raise ValueError('Sorted findings disagree with the unsorted master or duplicate count')
        incomplete = []
        for i, row in enumerate(rows, 5):
            scores = [x for x in row[5:10] if isinstance(x, (float, int))]
            if len(scores) != 5:
                incomplete.append(i)
            assert mean(scores) == row[10], i
        assert incomplete == [25] and rows[20][6] == '0-'
        assert rows[20][10] == 1.75
        assert book.worksheets[0]["K25"].number_format == "0"
        for sheet, index, cached in ((book.worksheets[1], 20, 2), (book.worksheets[2], 11, 1.75)):
            copy = list(sheet.values)[index - 1]
            assert copy[1] == rows[20][1] and copy[5:10] == rows[20][5:10]
            assert copy[10] == cached
        assert sum(row[10] == 3 for row in rows) == 5
        print('35 means reproduced. Row 25 has only four numeric ratings.')
    book.close()
