# Rental interface · reconstructed evaluation

The [archived Stage 1 form](Graphical%20User%20Interfaces%28EvaluationReport%29.docx) is a blank CS 338 template. This independent review uses the [rental exercise](../a2/) as a substitute prototype. No original sketch, group roster, implementation diagram or evaluator comments were available. The diagrams below represent the current exercise.

## Project idea

A visitor compares ten bikes, checks availability and rents or returns one unit at a time. The displayed count persists across reloads. A separate reset action restores the classroom demo to three units per model.

## Interface sketch and implementation diagram

```text
Rent a Bike
Choose Rent or Return to change the available count by one.
[Status message]
Image    Name        Available      Actions
[photo]  Model A     1              [Rent] [Return]
[photo]  Model B     0 Unavailable  [Rent disabled] [Return]

Demo controls
[Reset all demo bikes]

Browser action       Flask route               SQLite operation
Open or reload   →   GET  /api/get_bikes    →  Read all bikes
Rent or return   →   POST /api/update_bikes →  Update if id and displayed count match
Confirm reset    →   POST /api/reset_bikes  →  Set all counts to three
                     ↓
                     Return inventory to redraw the table
                     Include conflict notice on stale count (409)
```

## Independent observations

**Visibility of system status** improves when a zero count also says **Unavailable**. A visitor can see why the rent control is disabled without clicking it. **Recognition rather than recall** was weaker for the original two symbols because the explanation sits above a long list. A visitor at the tenth row may have to scroll back to check which button rents a bike.

**Error prevention** matters when two customers see one remaining bike. The [database update](../a2/db.py) compares the displayed count with the stored count during the write, so only one of the two requests can succeed. **User control and freedom** also matters for reset because it affects every model. Putting reset in the table header near individual controls could obscure its wider effect.

## Revisions and improvements

The current version labels the action **Reset all demo bikes** and asks for confirmation before replacing all ten counts. Canceling preserves the inventory. The revised sketch and implementation put reset below the table and label the row buttons **Rent** and **Return**. On narrow screens the buttons can wrap to keep both labels visible.

The [browser code](../a2/static/js/rentView.js) refreshes the inventory on a conflict and explains why the change failed. The [local checks](../COURSEWORK.md) exercise the last unit with two Flask clients and two Chrome contexts using disposable databases. After each update, focus stays on the same action unless it becomes disabled. The browser test used Enter six times on the tenth row. Focus moved to Return at zero and back to Rent at three.

## Participant follow-up

Ask a participant to identify an unavailable bike, rent the last unit of a different model, reload and return it. Record completion, confusion and any attempted reset before explaining the controls. No human feedback was collected.
