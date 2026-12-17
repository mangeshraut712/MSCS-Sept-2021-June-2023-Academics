"""Decode the historical video separately from MATLAB's width-minus-one export."""
from pathlib import Path
import json
import subprocess

from PIL import Image

root = Path(__file__).resolve().parent
for index, size in enumerate(((1600, 900), (926, 617)), 1):
    with Image.open(root / f"input_{index}.png") as image:
        if image.size != size or image.mode != "RGB":
            raise ValueError(f"Unexpected HW4 input {index}: {image.size}, {image.mode}")
        image.load()

probe = subprocess.run(
    ["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_frames",
     "-show_entries", "stream=width,height,nb_read_frames", "-of", "json",
     root / "seam_removal.mp4"],
    text=True, capture_output=True, check=True, timeout=90)
if probe.stderr.strip():
    raise RuntimeError(probe.stderr)
stream, = json.loads(probe.stdout)["streams"]
observed = stream["width"], stream["height"], int(stream["nb_read_frames"])
if observed != (926, 618, 926):
    raise ValueError(f"Unexpected archived dimensions or decoded frame count: {observed}")
print("Both inputs decoded. Archived video: 926 × 618, 926 frames.")
