"""Build searchable inventories and samples from checksum-verified release ZIPs."""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent
DEST = ROOT / 'docs/packages'


def generate(source):
    DEST.mkdir(exist_ok=True)
    for row in (ROOT/'archive/SHA256SUMS').read_text().splitlines():
        checksum, name = row.split('  ')
        package = source / name
        if hashlib.sha256(package.read_bytes()).hexdigest() != checksum:
            raise ValueError(f'Checksum mismatch for {name}')
        with zipfile.ZipFile(package) as z:
            members = [m for m in z.infolist() if not m.is_dir()]
            info = {'files': [[m.filename, m.file_size] for m in members],
                    'size':package.stat().st_size, 'checksum': checksum, 'samples':[]}
            for i,m in enumerate(members):
                ext = Path(m.filename).suffix.lower()
                if ext in ['.mp4', '.mov']:
                    video = f'{name}-{i}.mp4'
                    with tempfile.TemporaryDirectory() as tmp:
                        input_file = Path(tmp)/('video'+ext)
                        input_file.write_bytes(z.read(m))
                        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(input_file),
                                        '-t','18','-vf','scale=720:-2,fps=12','-c:v','libx264',
                                        '-crf','25','-pix_fmt','yuv420p','-an','-movflags','+faststart',
                                        str(DEST/video)],check=True)
                    info['samples'].append(dict(index=i,video=video))
                elif ext=='.pgm' and i < 4:
                    image=f'{name}-{i}.png'
                    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','pipe:0',
                                    '-frames:v','1',str(DEST/image)],input=z.read(m),check=True)
                    info['samples'].append(dict(index=i,image=image))
                elif (ext=='.txt' and i<3) or ext in ('.csv','.json'):
                    with z.open(m) as f:
                        info['samples'].append(dict(index=i,text=f.read(1400).decode(errors='replace')))
            payload=json.dumps(info,ensure_ascii=False).encode()
            (DEST/(name+'.gz')).write_bytes(gzip.compress(payload,mtime=0))
            print(name,len(members),flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder',type=Path)
    generate(parser.parse_args().folder)
