# CS 530 · From greeting to bike rental

[Original course folder](../../../archive/Winter%202023/CS530/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

These are runnable adaptations of the archived Winter 2023 exercises. They retain the Flask routes, catalog loop, responsive layout, SQLite methods and rental tests, including later revisions to handle competing requests. The public examples use sample names, plain browser JavaScript and a new temporary database. The original photos, vendor bundles, identifying headers and saved inventory are omitted.

From this directory, install Flask in a virtual environment and start one exercise at a time.

```sh
demo=$(mktemp -d)
python3 -m venv "$demo/env"
source "$demo/env/bin/activate"
python3 -m pip install 'Flask>=3,<4'
python3 -B verify.py
python3 -B a2/run.py
```

Open [the local demo](http://127.0.0.1:8080/) and stop it with Ctrl+C before changing exercises. Use only on loopback.

| Command | Try it |
| --- | --- |
| [a0](a0/run.py) · `python3 -B a0/run.py` | Compare the greeting rendered by Flask with the script status changed by the browser. |
| [a1](a1/run.py) · `python3 -B a1/run.py` | Open Our Bikes. Narrow the window and match each of the ten stock counts to a model. The catalog has independent sample stock levels. |
| [a2](a2/run.py) · `python3 -B a2/run.py` | Open Rent a Bike. Each model starts with three units. Changes survive a reload and are shared by tabs until the server stops. |

[verify.py](verify.py) works from any directory when given its path. It checks all seven pages, the styles and script, then runs [seven tests](a2/test_rent.py) against disposable inventories. Use the [project evaluation practice](evaluation.md) to check interaction and layout in a browser. The Python checks do not execute JavaScript.
