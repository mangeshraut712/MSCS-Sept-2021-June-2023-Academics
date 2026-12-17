[All quarters](../../README.md) · [Winter 2023](../README.md) · Lab 15 of 17

# CS 530 · Developing User Interfaces

## What happens to keyboard focus when the last bike is rented?

Open the local HTML file in a browser. Use Tab and Enter to rent all three bikes and return them. The [state transitions](station.js) are separate from the rendered labels. The [Node checks](test.js) exercise the capacity limits.

**Tools** · HTML + JavaScript

**Start with** [index.html](index.html)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 05-winter-2023/cs530-user-interfaces
```

## Worked example

The control stays in the focus order at zero bikes. The aria-disabled attribute communicates its state, and the click handler enforces it. A live output reports the new inventory. Reloading starts a fresh session.

## Try it yourself

Use a narrow window and a keyboard. Try the fourth rental, return one bike and rent it again. Record the spoken status with a screen reader if available.

## Check your reasoning

Why is aria-disabled alone insufficient? What extra check would a shared server need when two people rent the last bike?

---

Previous · [CS 500](../../05-winter-2023/cs500-databases/) &nbsp; / &nbsp; Next · [CS 543](../../05-winter-2023/cs543-operating-systems/)
