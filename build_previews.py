"""Create static PDF reading copies for office files. Source downloads stay intact."""
from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent
OFFICE = {'.docx', '.pptx', '.xlsx', '.rtf'}


def binary_summary(path):
    """Inspect data without executing any serialized code or archived queries."""
    if path.suffix == '.p':
        import pickletools
        from collections import Counter
        ops = Counter(op.name for op, _, _ in pickletools.genops(path.read_bytes()))
        return dict(title='Serialized model · instruction counts',
                    text='\n'.join(f'{name}  {count}' for name,count in ops.items()))
    if path.suffix == '.db':
        import sqlite3
        with sqlite3.connect(path.as_uri() + '?mode=ro&immutable=1', uri=True) as db:
            sql = [row[0] for row in db.execute("SELECT sql FROM sqlite_master WHERE type='table'")]
        return dict(title='SQLite table definitions', text='\n'.join(sql))
    if path.suffix == '.mat':
        from scipy.io import whosmat
        return dict(title='MATLAB variables',text='\n'.join(
            f'{name}   {shape}   {kind}' for name,shape,kind in whosmat(path)))
    return None


def generate():
    destination = ROOT / 'docs' / 'reading'
    destination.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        for name in subprocess.check_output(['git','ls-files','-z','archive'], cwd=ROOT).decode().split('\0'):
            path = ROOT / name
            summary = binary_summary(path)
            if summary:
                key = hashlib.sha256(path.read_bytes()).hexdigest()
                (destination / (key + '.json')).write_text(json.dumps(summary)+'\n')
            if path.suffix.lower() not in OFFICE:
                continue
            key = hashlib.sha256(path.read_bytes()).hexdigest()
            if not (destination / (key + '.pdf')).exists():
                shutil.copyfile(path, work / (key + path.suffix))
        inputs = [str(p) for p in work.iterdir()]
        for i in range(0,len(inputs),15):
            subprocess.run(['soffice', '-env:UserInstallation=' + (work/'profile').as_uri(),
                            '--headless', '--convert-to', 'pdf', '--outdir', str(destination),
                            *inputs[i:i+15]], check=True, timeout=300)
        missing = [p for p in inputs if not (destination / (Path(p).stem + '.pdf')).is_file()]
        if missing:
            raise RuntimeError(f'Conversion failed for {missing}')


if __name__ == '__main__':
    generate()
