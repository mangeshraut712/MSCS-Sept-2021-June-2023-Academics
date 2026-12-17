[All quarters](../../README.md) · [Spring 2023](../README.md) · Lab 17 of 17

# CS 583 · Introduction to Computer Vision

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
