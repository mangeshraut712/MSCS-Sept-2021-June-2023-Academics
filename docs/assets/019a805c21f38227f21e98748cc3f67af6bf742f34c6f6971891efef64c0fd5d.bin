"""Run each exercise in its own interpreter to isolate same-named modules."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
CHECK = """
import sys
from run import app

client = app.test_client()
for path in sys.argv[1:]:
    response = client.get(path)
    if response.status_code != 200 or not response.data:
        raise RuntimeError(path)
    if path == '/bikes' and response.data.count(b'<tr>') != 11:
        raise RuntimeError('Expected a header and ten bike rows')
    print('OK', path)
"""


def main():
    for folder, paths in [
        ('a0', ['/']),
        ('a1', ['/', '/about', '/bikes', '/static/css/base.css']),
        ('a2', ['/', '/about', '/rent', '/static/css/base.css', '/static/js/rentView.js']),
    ]:
        subprocess.run([sys.executable, '-B', '-c', CHECK, *paths], cwd=ROOT / folder, check=True)
    subprocess.run([sys.executable, '-B', '-m', 'unittest', 'test_rent'], cwd=ROOT / 'a2', check=True)


if __name__ == '__main__':
    main()
