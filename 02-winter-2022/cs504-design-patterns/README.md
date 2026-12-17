[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 6 of 17

# CS 504 · Introduction to Software Design

## Can a power-up change a character without changing the original?

Build two warriors, add capabilities with decorators and select combat rules through a context. Begin with [Warrior](Warrior.java), then compare the [decorator](WarriorDecorator.java) with the [strategy interface](CombatState.java).

**Tools** · JDK 17+

**Start with** [DesignDemo.java](DesignDemo.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/cs504-design-patterns
```

## Worked example

The level-two base characters each have power 12.5. Two stacked decorators raise power to 19 while the original objects retain 12.5. The demo also checks the outcome of each of five rules before deciding the duel.

## Try it yourself

Implement a new rule that favors defense on a tie. Test it directly before adding it to the context. Revisit the majority threshold when changing the number of rules.

## Check your reasoning

Which object owns validation, and how can two builds from one builder prove that the first object is independent?

---

Previous · [CS 502](../../02-winter-2022/cs502-data-structures/) &nbsp; / &nbsp; Next · [DSCI 501](../../02-winter-2022/dsci501-quantitative-foundations/)
