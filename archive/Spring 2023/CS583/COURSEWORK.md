# CS 583 · Spring 2023 assignment review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

This folder has five homework sets and a final project. No separate Week 0 task, weekly calendar, midterm or final exam is present. Assignment numbers follow the archived submissions. The [HW2 theory questions](HW2/HW2.tex) explicitly flag the 3 × 3 mean filter and the central gradient magnitude and direction as possible calculator-free exam work. This is evidence of exam preparation only.

| Work | Evidence | Reading copy |
| --- | --- | --- |
| HW1 | [Hue, thresholds and corrected grayscale histogram](Guides/HW1-3.md) | [Report](build/HW1.pdf) |
| HW2 | [Smoothing, gradients and edge thresholds](Guides/HW1-3.md) | [Report](build/HW2.pdf) |
| HW3 | [Line and circle detection](Guides/HW1-3.md) | [Report](build/HW3.pdf) |
| HW4 | [Resampling and seam costs on both inputs](Guides/HW4-5.md) | [Report](build/HW4.pdf) |
| HW5 | [Graph cut and car classification on 1,050 labeled crops](Guides/HW4-5.md) | [Report](build/HW5.pdf) |
| Final | [Both page transformations and pixel checks](Guides/FINAL.md) | [Report](build/finalproject.pdf) |

All six reports compiled and rendered locally. The [builder](build_reports.py) limits the size of the final project figures to fit the text area. Tectonic issued spacing and image profile warnings. The reports retain the original analysis except for the documented HW1 hue correction. See the review notes for subsequent corrections.

[Results and rerun instructions](../README.md) cover all five assignments and both final pages. MATLAB Online passed ten checks. GNU Octave and FFmpeg produced the [local output files](Octave-results/).

[New midterm and final practice with worked answers](Guides/ASSESSMENTS.md) · [Independent checks](check_practice.py)

## Figures from the original work

- **HW1.** Compare the [mapping graph](HW1/mappings.jpg) with the corrected slopes in [HW1–3](Guides/HW1-3.md). The graph stretches shadows below 10 and highlights above 200 while compressing the middle range. The separate gamma outputs show [brightening at 0.2](HW1/gamma_0.2.jpg), [identity at 1](HW1/gamma_1.jpg) and [darkening at 50](HW1/gamma_50.jpg).
- **HW2.** The [circle result](HW2/hysteresis.png) and [photograph result](HW2/Hysterisis%20edge%20image.png) are archived plots. The [current detector](HW2/HW2.m) propagates through chains of weak neighbors. Part 5 describes only immediate neighbors of strong pixels, so the current counts can differ even with identical thresholds.
- **HW3.** The [line plot](HW3/line%20of%20part%203.png) and [synthetic detection](HW3/Dectected%20circle.png) are separate from the report’s example figures. The [original multiple-circle plot](HW3/part6.png) corresponds to the seven circles listed in the [readme](HW3/Readme%20HW3.txt).
- **HW4.** The [energy map](HW4/energy.png) and [seam overlay](HW4/seam.png) show the wooded path in input 2. The worked supplement below covers both photographs.
- **HW5.** The [graph partition](HW5/new%20graph.png), [grayscale panel](HW5/Grayscale%20Histogram.png) and [gradient panel](HW5/Gists.png) survive separately from the prompt-only report. The example panels alone cannot establish validation accuracy.
- **Final project.** The [original prompt](Final%20Project%20CV583/finalproject.latex) asks for corners from line intersections in Part 4. The [intersection check](Guides/FINAL.md#part-4-line-intersections) explains why the scripts use manual points.

The [intersection experiment](Guides/FINAL.md#rectification-from-four-hough-lines) uses four automatically selected Hough lines to rectify [page 1](Hough-results/auto-page1.png) and [page 2](Hough-results/auto-page2.png).

## Desktop MATLAB results

[Native verification](MATLAB-results/verification.txt) covers both final pages and both MP4s. All eight HW5 examples in the [grayscale](MATLAB-results/Grayscale.png) and [gradient](MATLAB-results/Gradient.png) figures matched the corresponding original validation images. MATLAB and Octave used different holdouts.

## Worked supplement for HW4 and HW5

The original HW4 and HW5 reports contain the prompts. The separate [four-page worked supplement](supplements/worked.pdf) includes the theory answers, both original photographs, eight resizes, two energy maps, two seam overlays and eight labeled validation examples. The [two videos](Octave-results/) accompany HW4.

To rebuild offline from CS583, run `~/.local/share/drexel-coursework/bin/python -B supplements/build.py "$(mktemp -d)/worked.pdf"` with the course Octave launcher and cached Tectonic resources. Set `OCTAVE` to an alternative Octave executable if needed. The [builder](supplements/build.py) refuses to overwrite files. It runs [resizeSamples](HW4/resizeSamples.m) in Octave for all eight resizes. A separate SciPy comparison requires exact nearest samples and allows one intensity level for bilinear rounding. Python generates the energy, seam and classification panels using the [independent calculations](HW5/check_inputs.py) documented in [HW4–5](Guides/HW4-5.md).

### Octave classification figures

On the local Octave 10.3 split, the grayscale model found 134 cars, missed 43, produced 97 false positives and correctly rejected 76 non-cars. The gradient model found all 177 cars, produced 26 false positives and correctly rejected 147 non-cars. The [panel test](supplements/testPanels.m) compares seven displayed arrays to the actual PGM files and checks the eighth panel's empty state. The supplement uses Python's independent split, which has a missed car for both models.

From CS583, use a temporary directory so HW5 writes its computed features outside the archived data.

```sh
stage=$(mktemp -d)
mkdir -p "$stage/CarData"
cp HW5/HW5.m supplements/testPanels.m "$stage/"
cp -R HW5/CarData/TrainImages "$stage/CarData/"
(cd "$stage" && "$HOME/.local/share/drexel-coursework/bin/octave-course" testPanels.m)
```
