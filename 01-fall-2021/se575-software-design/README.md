[All quarters](../../README.md) · [Fall 2021](../README.md) · Lab 4 of 17

# SE 575 · Software Design

## When can an observer unsubscribe safely?

The index rotates each line, removes case-insensitive duplicates and delays publication until the finish signal. One listener is interested only in the first rotation. Follow the call from [Subject](Subject.java) to [Alphabetizer](Alphabetizer.java).

**Tools** · JDK 17+

**Start with** [IndexDemo.java](IndexDemo.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 01-fall-2021/se575-software-design
```

## Worked example

The first rotation is “green red blue”. Removing the one-shot listener must leave the other listener in the delivery sequence. Iterating over a snapshot makes the current delivery stable. Sorting occurs once at the finish signal.

## Try it yourself

Attach a listener during delivery. Test that it starts with the next message. Decide what should happen if a consumer sends a second finish signal.

## Check your reasoning

What is the cost of copying the observer list, and when would you move that cost to subscription time?

---

Previous · [CS 521](../../01-fall-2021/cs521-recursion/) &nbsp; / &nbsp; Next · [CS 502](../../02-winter-2022/cs502-data-structures/)
