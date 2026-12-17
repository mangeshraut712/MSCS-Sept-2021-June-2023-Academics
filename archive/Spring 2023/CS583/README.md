# CS 583 · Computer vision

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Guides](Guides/)

From Academics, run `./run-coursework --course "CS583"`.

Use a working copy, especially for HW1, which writes JPEGs with the archived filenames. Set MATLAB’s current folder to the assignment directory and run its entry point. The numerical exercises also run in GNU Octave 10.3. The archived reports and figures reflect the original submissions, so corrected results can differ.

| Folder | Entry point | What to look for |
| --- | --- | --- |
| [HW1](HW1/) | `hw1` | Compare fixed 8-bit thresholds, gamma corrections, a 50° hue rotation and separate RGB histograms. |
| [HW2](HW2/) | `r = HW2` | Compare four Gaussian kernels and trace both images through the detector. The high threshold is 30% of the suppressed peak and the low threshold is half that. |
| [HW3](HW3/) | `[lineFit,circle,dominant,major] = HW3` | Check the synthetic circle against [100, 200, 50] in x, y, radius order. The slope should be 1 and the intercept near −100 after binning. |
| [HW4](HW4/) | `HW4` | Display the energy map and minimum-cost vertical seam. See the [archived video](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/06-cs583-video.zip). |
| [HW5](HW5/) | `[accuracy,predictions,files] = HW5` | Compare five-neighbor classifiers on a shared split of 700 training and 350 validation images. Each prediction row corresponds to the same row in files. Run `theory` separately for the clustering exercise. |

Pass `false` to HW2, HW3 or HW5 to skip plots. HW5 writes `computed_features.mat` in the current directory. The original feature files remain separate. Seeded permutations can differ between MATLAB and Octave.

## Resizing and seam carving

Run `python3 -B HW4/check_archive.py` from CS583 to decode the original video and both inputs using ffprobe and Pillow. The archive has 926 frames. The current second-input export expects 925.

Run the MATLAB commands below inside HW4. The test compares a small example against exhaustive search and checks both real images, including repeated removals on thumbnails.

```matlab
testHW4
img = imread('input_1.png');
nearest = resizeSamples(img, 550, 350, 'nearest');
bilinear = resizeSamples(img, 350, 300, 'bilinear');
[path, cost, preview] = HW4(img);
narrower = removeSeam(img, path);
```

For MPEG-4 export use MATLAB with VideoWriter. Run `seamCarvingVideo(img, 'input_1_carved.mp4')` with an unused filename. The function marks the current path before each removal and pads frames to even dimensions. Repeat with the second input and a different output name. Full-width runs recompute the energy and seam for every column.

## Final project

In [Final Project CV583](Final%20Project%20CV583/), run `finalprojectimage1` and `finalprojectimage2`. Both call [rectifyPage](Final%20Project%20CV583/rectifyPage.m). Compare the automatic line candidates with the four manually supplied corners used to rectify each page to 2550 × 3300 pixels.

## Reports

From this directory run `python3 build_reports.py --offline --output "$(mktemp -d)"` to rebuild in a fresh directory using the local Tectonic cache. Without arguments the script uses the default path below. The [builder](build_reports.py) uses temporary copies of the five homework reports and the final project and writes PDFs under `build/`. The HW1 reading copy corrects a pixel hue from 193° to 91.58°. The original TeX files stay unchanged. See the [assignment review](COURSEWORK.md) for all six PDFs.

## Verification scope

GNU Octave 10.3 ran all five homework entry points, `theory` and both final-project scripts on copies with hidden figures. Checks included the 50° hue shift against an independent HSV conversion, nonempty edges on both HW2 inputs, the known HW3 synthetic geometry, `testHW4`, the HW5 feature counts and the four corner mappings on both pages. The bundled Java evaluators compiled with JDK 21 and accepted their own reference files as perfect detections. That checks the evaluator interface only.

See the [quarter guide](../README.md) for MATLAB Online, [local Octave](run-octave) and optional [desktop MATLAB](verifyNative.m) instructions. Inspect the [two MP4s and rectified pages](Octave-results/) without rerunning the exports.
