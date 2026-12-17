# IND-01 · Personas, scenarios and task flows

[Coursework](README.md) · [Study workshop](study.md)

Start with two needs from the individual report. For practice, translate “around $100” into an inclusive $100 cap and add SATA and stock requirements. The laptop scenario adds stock availability. These choices make the outcome checkable. The fictional personas describe goals, without inferring demographic traits from the goals.

## A first-time upgrader

The shopper has read the computer manual and knows the required connector. They want a backup drive and need to check alternatives before deciding. They can change the budget, but the connector must fit.

**Baseline prototype** — search drives → open filters → select SATA and set the cap → inspect the first drive → return to an unfiltered list → reconstruct both conditions.

**Revision** — search drives → select SATA and the cap → see “2 available” with both conditions → open details → return to the same list, scroll position and focused product → compare the second drive.

**Recovery test** — lower the cap to $70. Explain that no available SATA drives meet the cap. Offer to remove only the cap. The revision passes if all three available SATA drives return and the incompatible option stays excluded.

## A laptop buyer

The buyer has a processor requirement and wants to verify it against a product specification. The product title alone may omit the processor.

**Baseline prototype** — search “i7” → scan mixed categories → open a promising result → return and repeat.

**Revision** — choose laptops → select Core i7 → inspect the processor row → return with the selection intact. Let the buyer view unavailable matches separately.

**Transfer test** — the in-stock list contains only Birch. Including unavailable items adds Cedar. Switching from drives to laptops should drop drive-specific constraints. Returning from a laptop detail page should preserve laptop constraints. These transitions require different persistence rules.

## Method

Sketch both paths before testing. Walk through them using the catalog in [verify.py](verify.py). Record expected state, displayed state, action and recovery separately. For example, a missing chip with an unchanged result set is a display defect. An extra incompatible drive after returning indicates that eligibility changed too. A screenshot of the chip alone cannot distinguish these cases.
