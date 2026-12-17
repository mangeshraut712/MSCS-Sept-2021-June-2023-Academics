# Project practice · Evaluate the last rental

The archived project document was a blank evaluation form labeled CS 338. This new exercise uses [a2](a2/run.py) as a substitute prototype. No completed student evaluation or participant feedback was available.

## Walkthrough

A visitor wants to rent the last City 1 bike. The interface should make the outcome clear even if another visitor acts first.

```text
City 1   1               [Rent] [Return]
City 2   0 Unavailable   [Rent disabled] [Return]

Demo controls
[Reset all demo bikes]
```

The [browser](a2/static/js/rentView.js) loads the inventory from GET /api/get_bikes. Rent posts the model, displayed count and proposed count to /api/update_bikes. The [database](a2/db.py) checks the model and displayed count in the same update. When a stale count prevents the write, the server returns HTTP 409 and the latest inventory.

## Evaluate and revise

| Task | Evidence to collect | Design rationale |
| --- | --- | --- |
| Narrow the viewport to 320 pixels, then widen to 1280. | Record scroll width and whether both action labels remain readable. | Wrapping the controls keeps actions available without hiding overflow. |
| Tab to Rent and press Enter three times, then reload. | Check for zero, Unavailable and disabled Rent. Before reloading, check that Return receives focus. | Keyboard users need a next action when their current button becomes disabled. |
| Return one unit and open a second tab. Rent in both tabs without refreshing. | Record both messages and the count after reloading. Expect one success and one conflict. | A final count of zero alone cannot rule out two successful rentals. |
| Return one unit, cancel reset, then confirm reset. | Check that cancel preserves one and confirmation restores all ten models to three. | Separate and confirm changes that affect the whole table. |

For a participant session, ask someone to rent and return a bike without explaining the controls. Record completion, hesitation and accidental actions without personal identifiers. Propose one change tied to a specific observation and repeat that task. Keep predicted outcomes separate from observations.
