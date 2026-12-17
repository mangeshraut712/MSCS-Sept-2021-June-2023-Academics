# CS 583 final project · Page rectification

Run the commands below from the [course folder](../).

[Page 1](../Final%20Project%20CV583/finalprojectimage1.m) and [page 2](../Final%20Project%20CV583/finalprojectimage2.m) load separate PNGs. [rectifyPage](../Final%20Project%20CV583/rectifyPage.m) smooths grayscale values, thresholds Sobel magnitudes, votes for Hough lines and groups the strongest peaks. Those lines are visual candidates. Four hand-selected points in each script determine the actual transformation, ordered clockwise from the upper left.

The target is a US Letter grid at 300 samples per inch. In one-based coordinates the corners are (1, 1), (2550, 1), (2550, 3300) and (1, 3300). Sampling each output position through the inverse homography avoids holes from pushing source pixels forward. Enlarging the grid cannot recover lost text detail.

## Independent check on both source images

Run `python3 -B "Final Project CV583/check_geometry.py"` here with NumPy and Pillow. The [checker](../Final%20Project%20CV583/check_geometry.py) reads the corners from the scripts, verifies convex clockwise order in image coordinates and reconstructs the forward transform by singular value decomposition. Independently it constructs a map from a unit square to the source quadrilateral by solving for two projective scale factors. It compares both maps at all 8,415,000 output positions per page, then samples RGB values from the actual images with nearest-neighbor rounding.

| Image | Input pixels | Largest forward corner error (px) | Largest inverse coordinate difference (px) | Different RGB samples |
| --- | ---: | ---: | ---: | ---: |
| [Page 1](../Final%20Project%20CV583/input1.png) | 459 × 605 | 6.47 × 10⁻⁸ | 9.04 × 10⁻⁹ | 0 |
| [Page 2](../Final%20Project%20CV583/input2.png) | 768 × 1024 | 5.37 × 10⁻⁹ | 1.19 × 10⁻⁹ | 0 |

Both checks passed. All mapped pixel indices were in bounds. These results compare two Python calculations of the intended geometry. They do not measure automatic border accuracy or establish native MATLAB output.

## MATLAB verification

A desktop run exposed one incorrect sample at row 525, column 2506 on page 1. The expected source x coordinate is approximately 403.4999999633. The unnormalized calculation rounded up to 404. Centering and scaling each corner set to a mean radius of √2 before the singular value decomposition keeps the result on the correct side of the boundary. The transform is then converted back to pixel coordinates. The test checks this sample explicitly. Both desktop MATLAB and Octave matched the reference across all 16,830,000 pixels after the fix. [Desktop verification log](../MATLAB-results/verification.txt)

MATLAB Online and Octave passed both page checks. The saved Octave PNGs also matched each independently calculated pixel. The existing [verifyNative.m](../verifyNative.m) includes both project scripts in its course-wide batch run. From this folder, `matlab -batch "verifyNative"` runs on temporary copies and checks the 3300 × 2550 × 3 arrays and corner projections. It also runs all homework checks, including the video exports.

For a project-only visual run, enter the project directory in MATLAB and run `finalprojectimage1`, then `finalprojectimage2`. Inspect each result before the second script replaces the workspace variables. The current scripts display figures and return arrays. Saving a new PNG requires an explicit `imwrite` call. The existing presentation PNGs are historical illustrations.

## Automatic border experiment

Run `python3 -B "Final Project CV583/automatic_borders.py"` from the course folder with NumPy, SciPy and Pillow. The [new Python implementation](../Final%20Project%20CV583/automatic_borders.py) first repeats the smoothing, Sobel magnitude threshold of 290, signed Hough voting and six-peak search. It checks that each edge pixel casts one vote per angle. Grayscale conversion and rounding can differ from MATLAB.

For each manually annotated side, measure both endpoints’ perpendicular distances to each candidate line. Take the larger distance for each line, then the smallest of those values across candidates. This tests whether a single line follows the full side.

| Source | Edge pixels | Top (px) | Right (px) | Bottom (px) | Left (px) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Page 1 | 3,602 | 92.00 | 3.56 | 5.81 | 3.12 |
| Page 2 | 13,544 | 4.11 | 3.10 | 3.23 | 4.66 |

Page 1’s top border is missing from the candidate set. Two peaks, (0°, 459) and (180°, −459), represent the same right-hand image boundary. Another describes the top image boundary at y = 1. Clustering those peaks cannot recover the missing page edge.

### Part 4 line intersections

The archived overlays show [automatic lines on page 1](../Final%20Project%20CV583/Automatic%20borders%20for%20Image%201.png) and [page 2](../Final%20Project%20CV583/Automatic%20borders%20for%20Image%202.png). Compare the [manual page 1](../Final%20Project%20CV583/Manual%20borders%20for%20Image%201.png) and [manual page 2](../Final%20Project%20CV583/Manual%20borders%20for%20Image%202.png) overlays. The MATLAB code plots individual peaks even after clustering. It takes the corners directly from the scripts.

For an independent reconstruction, use the bright-region corners from the next section as a guide. For each side, select the peak minimizing the larger absolute endpoint residual |x cos θ + y sin θ − ρ|. Intersect adjacent lines by solving the two equations with rows (cos θ, sin θ) and right-hand sides ρ. This handles vertical lines without slope division. The table uses degrees and one-based pixel coordinates.

| Page | Selected (θ, ρ) in top, right, bottom, left order | Intersections clockwise from top left |
| --- | --- | --- |
| 1 | (90, 1), (1, 408), (99, 408), (20, 160) | (169.90, 1), (408.04, 1), (399.75, 476.40), (18.83, 416.07) |
| 2 | (82, 230), (167, −519), (78, 994), (172, 3) | (29.04, 228.18), (567.85, 152.45), (731.37, 860.75), (135.73, 987.36) |

On page 1 the top intersections lie on row 1, while the annotated top corners lie on rows 81 and 93. Using those intersections would include background above the sheet. Neither the saved manual rectifications nor the bright-region exports use these reconstructed intersections.

### Automatic alternative for these photographs

The photographs show nearly upright white sheets on darker surfaces. The new detector selects the largest connected region brighter than 180 on an eight-bit grayscale image. It finds the diagonal extremes of that region and rejects implausible areas and nonconvex corner orders. It reads the manual annotations only after detection.

| Source | Detected corners, clockwise from top left | Mean / maximum distance to manual corner |
| --- | --- | --- |
| Page 1 | (139,84), (408,94), (399,476), (21,415) | 3.39 / 5.00 px |
| Page 2 | (31,229), (571,151), (729,860), (133,986) | 3.04 / 3.61 px |

[Automatic page 1](../Automatic-results/auto-page1.png) and [automatic page 2](../Automatic-results/auto-page2.png) use the detected corners above. The [first](../Automatic-results/corners1.csv) and [second](../Automatic-results/corners2.csv) coordinate lists use one-based pixel indices. The PNGs store 300 dpi metadata. To save another run, use a new directory name from the CS583 folder.

```sh
python3 -B "Final Project CV583/automatic_borders.py" --output new-pages
```

The exporter reads both PNGs back and compares their RGB arrays with the computed pages. All 16,830,000 sample positions stayed inside their inputs and the four output corners on each page matched the detected source pixels. Thresholds 165, 180, 195 and 210 kept all corners within six pixels of the manual references. Uniform dark and white images were rejected. The manual geometry suite also passed again.

These two images served both development and evaluation. A rotated page, dark paper, bright background or glare connected to the sheet could defeat the method. The figures measure agreement with supplied annotations. Neither the originals nor the MATLAB workflow was changed.

### Rectification from four Hough lines

The [Python detector](../Final%20Project%20CV583/automatic_borders.py) now tests another way to complete Parts 3 and 4. It keeps the full vote table before suppressing peaks. For each side it considers lines within eight pixels of **both** bright-region endpoints, chooses the one with the most votes and intersects adjacent lines. It uses the resulting fractional coordinates for rectification. Only then does the comparison with manual points matter.

Page 1’s top edge at (91°, 82) received 112 votes. The original cutoff was 194.5 votes, which explains why the global search missed this edge. The other three lines and all four on page 2 agree with the selections in the earlier table.

| Output | Clockwise intersections from top left | Mean / maximum distance to manual corner |
| --- | --- | --- |
| [Page 1](../Hough-results/auto-page1.png) · [CSV](../Hough-results/corners1.csv) | (139.53, 84.45), (406.51, 89.11), (399.75, 476.40), (18.83, 416.07) | 4.84 / 7.24 px |
| [Page 2](../Hough-results/auto-page2.png) · [CSV](../Hough-results/corners2.csv) | (29.04, 228.18), (567.85, 152.45), (731.37, 860.75), (135.73, 987.36) | 4.17 / 5.28 px |

The bright-region estimates were closer to the manual points on both pages, so the default export still uses them. Both methods depend on a bright sheet against a darker background. To reproduce the intersection experiment in a new directory, run this command from CS583.

```sh
python3 -B "Final Project CV583/automatic_borders.py" --intersections --output new-intersections
```
