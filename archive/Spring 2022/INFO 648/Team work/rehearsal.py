"""Build a separate local rehearsal deck from the original, preserving the slide content."""
from pathlib import Path
import re
import subprocess as sp
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED
from xml.etree import ElementTree as ET

root = Path(__file__).resolve().parent
original = root / 'Group project info 648.pptx'
target = root / 'Rehearsal.pptx'
speed = 1.32
def seconds(path):
    return float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration',
                                  '-of','csv=p=0',path]))
with TemporaryDirectory() as temp, ZipFile(original) as source:
    folder = Path(temp)
    changes = {}
    total = 0
    for i in range(1,16):
        slide = f'ppt/slides/slide{i}.xml'
        media = f'ppt/media/media{i}.m4a'
        assert f'media{i}.m4a' in source.read(f'ppt/slides/_rels/slide{i}.xml.rels').decode()
        old, new = folder/'old.m4a', folder/'new.m4a'
        old.write_bytes(source.read(media))
        sp.run(['ffmpeg','-nostdin','-y','-v','error','-i',old,'-af',f'atempo={speed}',
                '-c:a','aac','-b:a','96k',new],check=True)
        sp.run(['ffmpeg','-nostdin','-xerror','-v','error','-i',new,'-f','null','-'],check=True)
        duration = seconds(new)
        assert abs(duration - seconds(old)/speed) < .25
        total += duration
        changes[media] = new.read_bytes()
        xml = source.read(slide).decode()
        # Keep short visual transitions intact. The long timing belongs to narration.
        durations = re.findall(r'\bdur="(\d{5,})"', xml)
        assert len(durations) == 1
        revised = re.sub(r'\b(dur|advTm)="'+durations[0]+'"',
                         lambda m: f'{m[1]}="{round(duration*1000)}"',xml)
        ET.fromstring(revised)
        changes[slide] = revised.encode()
    assert 480 <= total < 570
    with ZipFile(folder/'deck.pptx','w',ZIP_DEFLATED) as out:
        for name in source.namelist():
            out.writestr(name,changes[name] if name in changes else source.read(name))
    with ZipFile(folder/'deck.pptx') as result:
        assert result.testzip() is None and result.namelist()==source.namelist()
        for name in source.namelist():
            if name not in changes:
                assert source.read(name)==result.read(name)
    with target.open('xb') as output:
        output.write((folder/'deck.pptx').read_bytes())
    print(f'{total:.2f} seconds of narrated audio')
