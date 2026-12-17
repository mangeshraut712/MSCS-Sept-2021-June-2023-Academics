# CS 583 · Computer vision coursework

[Original course folder](../../../archive/Spring%202023/CS583/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Course overview](../README.md) · [Six worked practice problems](Guides/ASSESSMENTS.md) · [Public test runner](verify.py)

The assignment folders preserve the MATLAB source from the working archive, including later corrections. The Python checks and follow-up experiments are separate from the original submissions. The public runner generates every image locally.

## Run the examples

Use Python 3 with NumPy, SciPy and Pillow 9.1 or later, plus GNU Octave with a graphics toolkit and fonts. Figures are hidden. Set `OCTAVE_COURSE` to an absolute executable path if none of `octave-course`, `octave-cli` or `octave` is on PATH. From this folder run

```sh
python3 verify.py
```

You can also pass the absolute script path from any directory. The runner stages the sources and generated inputs in a temporary directory and deletes the results on exit. It uses [verifySynthetic.m](verifySynthetic.m) for Octave, then compares every output pixel on both rectified pages with an independent Python inverse map.

To inspect the examples, choose an unused folder outside the checkout. The following commands prepare a working copy, then export the two pages and their corner coordinates.

```sh
python3 verify.py --prepare "$HOME/cs583-examples"
cd "$HOME/cs583-examples"
python3 "Final Project CV583/automatic_borders.py" --intersections --output pages
```

Run individual MATLAB entry points from the corresponding **generated** subfolder. HW1 writes JPEGs and HW5 writes a feature file in the current directory.

| Work | Source and experiment | What the public check measures |
| --- | --- | --- |
| HW1 | [Color and intensity](HW1/hw1.m) | Compare a 50° hue rotation with HSV conversion. Count channels and threshold a color ramp. |
| HW2 | [Edges](HW2/HW2.m) | Verify strong seeds and low-threshold membership on a disk and a ramp. |
| HW3 | [Hough voting](HW3/HW3.m) and [independent ring convolution](HW3/check_circles.py) | Recover the built-in line and circle, then find the generated disk at (65, 65) with radius 36. |
| HW4 | [Seam carving](HW4/HW4.m), [resampling](HW4/resizeSamples.m), [tests](HW4/testHW4.m) and [video](HW4/seamCarvingVideo.m) | Compare dynamic programming against exhaustive paths, check interpolation and remove seams down to one column. |
| HW5 | [Classification](HW5/HW5.m), [clustering](HW5/theory.m), [numerical checks](HW5/check_inputs.py) and [scene detector](HW5/evaluate_scenes.py) | Classify repeated horizontal and vertical stripe patterns, test a single detection window and check the graph spectrum. The easy patterns only test the code path. |
| Final | [Page 1](Final%20Project%20CV583/finalprojectimage1.m), [page 2](Final%20Project%20CV583/finalprojectimage2.m), [manual rectification](Final%20Project%20CV583/rectifyPage.m), [geometry check](Final%20Project%20CV583/check_geometry.py) and [automatic borders](Final%20Project%20CV583/automatic_borders.py) | Synthetic polygons use the scripts’ one-based corner coordinates. Compare bright-region extrema and intersections of guided Hough lines. Each output is 2550 × 3300 pixels. |

## Archive-only checks

Original photos, dataset crops, annotation and feature files, Java evaluators, instructor materials, reports, screenshots and media stay outside this release. The synthetic run cannot establish accuracy on real scenes. Video export is optional and requires FFmpeg with libx264 and ffprobe in Octave or VideoWriter in MATLAB.

The unmodified [course runner](verifyCourse.m), [native wrapper](verifyNative.m), [practice regression](check_practice.py), [multiple-circle regression](HW3/testMajorCircles.m), [video inspection](HW4/check_archive.py) and [figure tests](supplements/testPanels.m) depend on archive files or their exact results. The standalone commands in HW3 and HW5 Python files likewise expect archive data. The public runner calls their reusable functions with generated inputs where applicable.
