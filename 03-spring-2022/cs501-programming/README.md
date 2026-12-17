[All quarters](../../README.md) · [Spring 2022](../README.md) · Lab 9 of 17

# CS 501 · Introduction to Programming

## How do you keep invalid data out of a calculation?

Represent each ingredient as a Java record. Normalize its category once when it is created. Keep the calculation of a per-serving total separate from any terminal prompts.

**Tools** · JDK 17+

**Start with** [Recipe.java](Recipe.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 03-spring-2022/cs501-programming
```

## Worked example

In the example, beans and tofu contribute 180 and 120 units. Dividing the sum by two gives 150. The grain entry contributes nothing to this filter. An empty match returns zero, while zero servings is invalid.

## Try it yourself

Add a test for a blank category, a nonfinite amount and mixed-case text. Then print a summary for every category without mutating the input list.

## Check your reasoning

What is the difference between a missing category and an invalid number of servings? Which one deserves an exception?

---

Previous · [INFO 608](../../02-winter-2022/info608-human-computer-interaction/) &nbsp; / &nbsp; Next · [CS 503](../../03-spring-2022/cs503-systems-basics/)
