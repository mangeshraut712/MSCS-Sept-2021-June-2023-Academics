"""Exercise disposable copies of the three local Flask applications in Chrome."""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SERVER = """
import run
from werkzeug.serving import make_server
server = make_server('127.0.0.1', 0, run.app, threaded=True)
print(server.server_port, flush=True)
server.serve_forever()
"""
for folder in ('a0', 'a1', 'a2'):
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copytree(ROOT / folder, Path(tmp) / folder)
        with subprocess.Popen([sys.executable, '-B', '-c', SERVER], cwd=Path(tmp) / folder,
                              stdout=subprocess.PIPE, text=True) as server:
            try:
                port = int(server.stdout.readline())
                subprocess.run(['node', ROOT/'check_browser.cjs', folder, str(port)],
                               check=True, timeout=45)
            finally:
                server.terminate()
