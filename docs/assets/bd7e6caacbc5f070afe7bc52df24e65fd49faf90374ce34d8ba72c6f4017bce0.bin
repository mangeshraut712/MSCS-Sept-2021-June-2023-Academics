[All quarters](../../README.md) · [Spring 2023](../README.md) · Lab 17 of 17

# CS 583 · Introduction to Computer Vision

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Spring%202023/CS583/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Study sequence for five homework sets and the page rectification project. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Image conventions](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · HW1 intensity](weeks/week-01.md) | [HW1](coursework/HW1) |
| [2 · HW1 color](weeks/week-02.md) | [HW1](coursework/HW1) |
| [3 · HW2 smoothing](weeks/week-03.md) | [HW2](coursework/HW2) |
| [4 · HW2 edges](weeks/week-04.md) | [HW2](coursework/HW2) |
| [5 · HW3 Hough voting](weeks/week-05.md) | [HW3](coursework/HW3) |
| [6 · HW4 dynamic programming](weeks/week-06.md) | [HW4](coursework/HW4) |
| [7 · HW4 video](weeks/week-07.md) | [HW4](coursework/HW4) |
| [8 · HW5 classification](weeks/week-08.md) | [HW5](coursework/HW5) |
| [9 · HW5 clustering](weeks/week-09.md) | [HW5](coursework/HW5) |
| [10 · Final project](weeks/week-10.md) | [Final Project CV583](coursework/Final%20Project%20CV583) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Detection practice](coursework/Guides/ASSESSMENTS.md) |
| Final | [Final project. No separate written exam located](coursework/Final%20Project%20CV583) |
| Project | [Two-page rectification and border-selection experiments](coursework/Final%20Project%20CV583) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 06-spring-2023/cs583-computer-vision
```

## Introductory lab

## Can removing a path of pixels preserve a subject better than scaling?

Generate two small RGB inputs with [sampleImage.m](sampleImage.m). [HW4.m](HW4.m) smooths the image and uses Sobel gradients to estimate energy. A vertical seam chooses one pixel per row and moves at most one column between rows.

**Tools** · GNU Octave or MATLAB

**Start with** [optimalSeam.m](optimalSeam.m)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 06-spring-2023/cs583-computer-vision
```

## Worked example

A greedy step can miss a cheap path further down the image. The dynamic program adds the cheapest reachable predecessor at each pixel. [The test](testHW4.m) compares a tiny case against exhaustive search and repeatedly removes seams until a single column remains.

## Try it yourself

From this folder run `HW4(sampleImage(1))` in a graphical session. Move the circle, change its contrast and inspect the red seam. Compare that image with bilinear resizing.

## Check your reasoning

What should happen when two paths tie? Explain why a single removal is linear in the number of image pixels.

---

Previous · [CS 543](../../05-winter-2023/cs543-operating-systems/) &nbsp; / &nbsp; Next · [All labs](../../README.md)
