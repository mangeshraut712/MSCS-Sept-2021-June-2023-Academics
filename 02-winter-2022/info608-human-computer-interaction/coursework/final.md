# Synthesis · A count needs a definition

[Coursework](README.md) · [Workshop](study.md)

## Worked analysis

**System and persona.** A first-time upgrader wants an available SATA drive at or below $100. Ash and Elm qualify. A third drive, Yew, meets both specification and price but is unavailable. “3 matching, 2 available” can be accurate even when the first page shows one item. Specify whether the number counts eligible products, available products or visible cards.

**Human capabilities.** On return from a detail page the shopper may remember the price but forget the stock rule. Show active constraints and “Showing 1 of 2 available” beside the list. Preserve keyboard focus, announce updates and make the second page reachable without a pointer. Ask the shopper to explain the missing item before revealing the stock rule.

**Socio-technical systems.** A better label cannot fix an incorrect catalog entry. Compare the approved specification with the stored attribute, then compare the indexed value with the stored one. Have catalog staff review missing fields, the indexing team investigate stale updates and the interface team compare count and list queries against one inventory snapshot. These are proposed responsibilities.

## Final presentation script

**Opening frame — the task.** “We need a SATA drive for at most $100. The filter says three, yet I see only one card. Before calling that a bug, I want to know exactly what each number counts.”

**Second frame — the evidence.** “The fictional catalog has two available matches across two pages and one unavailable match. The same screen could hide pagination, exclude stock or report stale data. A reviewer can identify the ambiguity. Their severity score cannot tell us how many shoppers abandon the task.”

**Closing frame — the test.** “First check the entire result set against the catalog. Then compare the original drawer with a persistent summary. Give each version an equivalent task and vary the order. Track correct choices, repeated edits and explanations of the stock rule separately. If shoppers can explain the counts but still choose incompatible drives, revisit the compatibility guidance.”

## Model reflection

My first instinct was to make the number larger and easier to see. Working through the inventory changed my recommendation. An emphatic three would still leave the shopper wondering whether to look for another page or relax the budget. Writing out every eligible item exposed a missing definition.

I would keep two checks independent. A catalog check can catch an incompatible product even when a shopper overlooks it. A task observation can reveal confusion even when every number is correct. The exercise verifies the first kind of reasoning on a small fixture. The second requires evidence from actual use, and the proposed redesign remains untested.
