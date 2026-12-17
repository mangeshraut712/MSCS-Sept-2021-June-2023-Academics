[All quarters](../../README.md) · [Spring 2022](../README.md) · Lab 11 of 17

# INFO 648 · Healthcare Informatics

## Does a weekly drop reflect fewer allocations or a missing report?

The fictional table keeps one row per region and Monday. Check the reporting interval and require the same set of regions each week before summing two allocation columns. Allocations alone cannot tell you how many doses were administered.

**Tools** · Python

**Start with** [allocations.py](allocations.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 03-spring-2022/info648-healthcare-informatics
```

## Worked example

Two regions report 40 units in week one and 32 in week two. That is a 20% decline. Removing a row makes the comparison invalid. The lab rejects the incomplete week and also rejects repeated region-week pairs.

## Try it yourself

Introduce a missing Monday and a region that changes its name. Document what information you would need to repair either case without guessing.

## Check your reasoning

How would you compare two regions with different populations? State the denominator and its reference date.

---

Previous · [CS 503](../../03-spring-2022/cs503-systems-basics/) &nbsp; / &nbsp; Next · [CS 521](../../04-summer-2022/cs521-algorithms/)
