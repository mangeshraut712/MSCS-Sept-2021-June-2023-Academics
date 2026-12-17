# CS 530 interface checks

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

All three Flask exercises passed in isolated Chrome sessions at widths of 320, 390, 768 and 1280 pixels and a height of 800 pixels. These were browser viewport tests on a computer. No physical phones or production servers were involved. The archive does not identify separate weeks, a midterm or a final exam.

| Assignment | Observations |
| --- | --- |
| [a0](a0/) | The greeting rendered, jQuery changed the test label and the photograph decoded. The test phrase uses plain text in place of four empty links. |
| [a1](a1/) | Navigated from Home to About to Our Bikes using the collapsed menu on mobile. Ten rows and their images loaded. The page originally measured 555 px at a 390 px viewport. The narrow layout now fits 390 px with visible attribute labels. All ten catalog availability values matched at every width. |
| [a2](a2/) | Navigated to the rental table, lowered the first count from three to zero, reloaded, increased it to one and reset all ten rows to three. Buttons disabled at both limits. The responsive layout keeps the increase button legible even at zero. The last row completed a keyboard-only cycle from three to zero and back. The enabled action kept focus at both limits. |
| [Project form](Project/Graphical%20User%20Interfaces%28EvaluationReport%29.docx) | The DOCX passed archive checks. Text extraction showed a CS 338 Stage 1 evaluation template with blank group, idea, feedback and revision fields. No separate prototype or completed evaluation was present. The bike exercises cannot establish which project was intended or what evaluators said. |

## Offline verification

The Flask test clients returned HTTP 200 for the seven HTML pages across a0, a1 and a2, the inventory endpoint and all directly referenced local links and assets, including the ten inventory images. Node checked the rental script syntax. The DOCX passed archive integrity checks and its text still contains the blank evaluation form. The separate Chrome checks below block external sites.

Seven rental tests passed. The added checks exercise the full 3 → 0 → 3 cycle, reject both out-of-range changes and compare the [rebuilt database](README.md#rebuild-the-demo-from-the-catalog) against all ten archived records. Repeating the import after a rental failed as intended and preserved the changed count. The rebuild test skips when the SQLite CLI is unavailable.

## Repeat locally

Use Python with Flask, Node.js with playwright-core available to require(), and local Chrome. The [launcher](check_browser.py) copies each app into a temporary directory and serves it on an ephemeral loopback port. The [browser tests](check_browser.cjs) block other origins and check for page errors, missing images and horizontal overflow on the target screens. The archived database remained at ten bikes with three units each.

```sh
python3 -B -m unittest discover -s a2
python3 -B check_browser.py
```

## Rental project follow-up

Two concurrent Flask clients initially received two successes for the same last unit. The [updated database method](a2/db.py) checks the previously displayed count in the same SQL statement that writes the new count. The [API](a2/run.py) now requires a form field named `expected` alongside `id` and `available`. Direct callers must send a one-unit change. A stale count receives HTTP 409 with refreshed inventory. This checks quantity, without tracking individual renters.

The [Flask regression](a2/test_rent.py) synchronized two threads with separate clients. It verified one HTTP 200, one HTTP 409, zero units left for the requested model and no changes to the other nine rows. In a second test, two isolated Chrome contexts loaded one remaining unit and clicked rent concurrently at all four tested widths. Both pages showed Unavailable. The successful page reported the rental, while the other explained the conflict. Reload preserved zero. Returning one bike, canceling reset, then confirming reset produced one, one and three units respectively. All ten rows returned to three. No page errors or horizontal overflow occurred.

The original SQLite SHA-256 remained `786d6d008a41e3697659b2fcfaba202237b495f4f4f980bf462d2dd804961516`. External links, physical devices and a participant usability study remain untested.

[Reconstructed rental evaluation](Project/REVIEW.md) uses the available exercise and browser observations. The original blank form remains unchanged.

## New assessment practice

**Midterm.** At 390 pixels the original bike listing spanned 555 pixels. What should be tested after a responsive change? The overflow was 165 pixels. Check the actual scroll width against the viewport and ensure every label remains associated with its value. Simply hiding the extra width could conceal content. Repeat at desktop width and confirm that all ten images load.

**Final.** Two customers see one available bike. What invariant should hold after both press Rent? At most one can succeed. Both clients submit a change from 1 to 0. An atomic database update conditioned on the current count being 1 can affect only one row across the two requests. The loser receives a conflict and refreshes the inventory. Checking only that the final count is zero would miss two accepted rentals. The concurrency tests above count both response codes and the inventory.

These are new examples based on the exercises. No historical exam wording is attributed to the course.
