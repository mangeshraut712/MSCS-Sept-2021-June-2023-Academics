# Spring 2023

[All quarters](../README.md)

From Academics, run `./run-coursework --quarter "Spring 2023"` to check this quarter.

## Assignment reviews

[CS583](CS583/COURSEWORK.md)

## Course guides

| Course | Where to start |
| --- | --- |
| [CS583](CS583/README.md) | Trace the five MATLAB exercises from image thresholds through classification, then examine the final project. |

## Verification with course data

- Independent calculations matched the color histograms, both HW2 hysteresis maps and all 16,830,000 rectified output pixels for the two final pages.
- Both HW4 inputs reached a single remaining column. The Octave and FFmpeg export yielded 1,599 frames at 1600 × 900 and 925 frames at 926 × 618. MATLAB Online wrote and decoded the same frame counts using Motion JPEG AVI.
- For HW5, all 1,050 current feature rows and 700 predictions matched independent calculations. On the Octave split, grayscale classified 210 of 350 correctly and gradient features classified 324 of 350 correctly. Historical histograms in 515 rows treated saturated pixels differently. The archived feature files were preserved.

## CS583 results · 17 December 2026

**Desktop MATLAB R2026b Update 3 passed all ten checks on Apple silicon.** The [native results](CS583/MATLAB-results/verification.txt) include checksums and independently decoded H.264 frame counts. After normalizing coordinates, both pages matched the independent pixel reference exactly. See [page 1](CS583/MATLAB-results/page1.png), [page 2](CS583/MATLAB-results/page2.png), [video 1](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/06-cs583-video.zip) and [video 2](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/06-cs583-video.zip).

MATLAB Online R2026b Update 2 passed ten checks on the earlier version. The Drive archive predates the local page normalization change. The first HW1 test accidentally invoked MATLAB’s built-in `gray` colormap. Declaring the script variable explicitly fixed the check. The full rerun verified the same grayscale values, binary mask and histogram as the assignment. The [shared test](CS583/verifyCourse.m) runs on temporary copies with figures hidden.

| Runtime | HW5 grayscale | HW5 gradient | HW4 video frames |
| --- | ---: | ---: | --- |
| MATLAB desktop | 65.43% | 92.86% | 1,599 and 925 in MP4 |
| MATLAB Online | 65.43% | 92.86% | 1,599 and 925 in AVI |
| GNU Octave 10.3 | 60.00% | 92.57% | 1,599 and 925 in MP4 |

Each runtime verified predictions against the labels for its own 350-image holdout. The random permutations can differ. Both [final project outputs](CS583/Octave-results/) matched an independent source mapping at all 16,830,000 pixels. MISS_HIT passed all 19 MATLAB and Octave files, including the new Octave panel test. See the [worked HW4–5 supplement](CS583/supplements/worked.pdf) and the [automatic page comparison](CS583/Guides/FINAL.md).

### Repeat in MATLAB Online

In [MATLAB Online](https://matlab.mathworks.com), use the corrected folder in MATLAB Drive. For a fresh extraction use `CS583_Review/CS583_Verified.zip` (1,076 files, including 1,050 car images). The original upload ZIP predates the HW1 test fix. The successful run is recorded in `online-retest.txt` and the initial diagnostic run in `online-results.txt`.

```matlab
cd('/MATLAB Drive/CS583_Review')
verifyCourse('online')
```

### Repeat locally

From CS583, run [`./run-octave`](CS583/run-octave). It uses the installed launcher at `~/.local/share/drexel-coursework/bin/octave-course`, FFmpeg and ffprobe. Each run creates a fresh directory for two PNGs and two MP4s. To verify every pixel, substitute the new directory name for `Octave-results` below.

```sh
~/.local/share/drexel-coursework/bin/python -B "Final Project CV583/check_geometry.py" --output Octave-results
```

### Repeat on this Mac

In desktop MATLAB, set the current folder to CS583 and run [`verifyNative`](CS583/verifyNative.m). To retain the exported files, pass the absolute path of a fresh folder. From Terminal in CS583, run

```sh
out=$(mktemp -d)
/Applications/MATLAB_R2026b.app/bin/matlab -batch "verifyNative('$out')"
~/.local/share/drexel-coursework/bin/python -B "Final Project CV583/check_geometry.py" --output "$out"
```

| Check | Expected evidence |
| --- | --- |
| HW1–HW3 | Verify the 50° hue shift and channel histograms, both edge maps against their thresholds, and the known synthetic line and circle alongside the real-image detections, including the eight-circle regression. |
| HW4 | Run the seam tests and export each full-size input using MATLAB VideoWriter. Read every frame with MATLAB VideoReader. Require 1,599 and 925 frames respectively, with the dimensions listed above and one image column remaining after each run. |
| HW5 | Compare histograms against the normalized CarData reference, check the gradient counts and recompute both validation accuracies from file labels. Verify the clustering eigenvector equation separately. |
| Final project | Check both 2550 × 3300 page dimensions and map the four source corners onto the destination corners. |
