# INFO 608 · Newegg usability study

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The [syllabus](Course%20materials/INFO608_McLaurin.docx) says Fall 2021–22 and gives September–December 2021 dates. It cannot establish Winter deadlines. Its week 3, 6 and 9 assignments concern personas, human capabilities and socio-technical systems. It explicitly rules out tests, quizzes, midterms and a final exam. The two final deliverables are a summary video and reflection. This folder has no separate Week 0 or midterm artifact, confirmed original final video or essay, or complete record of weekly participation. The Fall grading table assigns 20% each to A1, A2, A3 and weekly participation, plus 10% each to the project summary video and class reflection essay. The Winter assessment schedule and weights remain unverified. A participant recording is research material.

| Available work | Review |
| --- | --- |
| [DOET 1](Individual%20work/DOET-1.docx) | 1a–1c ask about the six principles of discoverability, the three conceptual models in Figure 1.11 and the paradox of technology. 2a–2c connect the seven stages of action with execution and evaluation, cognitive processing and design cues. |
| [DOET 2](Individual%20work/doet-3.docx) | The heading identifies assignment 2. Questions 3a–3c cover internal and external knowledge, memory limits and mappings. Questions 4a–4c cover four kinds of constraints, control mapping and sound as a signifier. The final part of 4c asks for personal examples for extra credit. |
| [DOET 3](Individual%20work/doet-2.docx) | The heading identifies assignment 3. Questions 5a–5c cover slips, mistakes, prevention and examples of design principles. 6a–6b connect the Double Diamond with iterative human-centered design. Question 7 asks how to support thinking without adding needless complexity, drawing on earlier chapters. |
| [IND-01](Individual%20work/Individual-1.docx) and [guidance](Individual%20work/IND-01%20HINTS%20%26%20Tips%20for%20Personas%20Scenarios%20Flows.docx) | The guide links user types from GRP-02 to an individual methodology, scenario, persona and flow analysis. The report documents two Newegg tasks in its Scenario section. One involves finding a hard drive in the $100 price range and the other a laptop with an i7 processor. The flow analysis compares existing and revised paths. |
| [Weeks 5–6](Course%20materials/week%205-6.pptx) | The single slide discusses disability and access to technology in prisons. Consider how institutional rules and accessibility needs separately constrain technology use. |
| Group 5 comparison | The [workbooks and research instruments](README.md) include four competitive-analysis tabs. The Usability Scores tab and both utility tabs retain animal-rescue template text. Treat it as a heading error when interpreting the electronics comparison. |
| GRP-02c and 02d | The outline still contains a `<site>` placeholder. The interview guide offers examples and instructions. The outline covers background, site use, ratings, visit outcomes, suggestions and follow-up. The preparation guide calls for a protocol, exploratory probes, recording permission and rehearsal. Neither establishes the exact questions administered. The coded workbook contains 35 dated responses with distinct IDs. The private recording decoded through 547 seconds in FFmpeg. This review omits participant statements. |
| GRP-03 | Recalculated all 35 sorted findings. Five rows have a mean of 3. G25 contains text `0-`. The cached mean in K25 is 1.75 across four ratings. Its whole-number format displays 2. The unsorted master also stores 1.75 in K11, while the color-coded copy stores a literal 2 in K20. Assuming a zero would lower it to 1.40. The intended rating is unknown. |

## Project synthesis

### Strengths and weaknesses

The competitive workbook calls its last columns “TOTALS”. Their values are unweighted means of eight usability dimensions and ten utility dimensions. Rows 4–8 compare the same five sites. These are historical team assessments on a 0–10 scale.

| Dimension | Newegg | Comparison and recommendation |
| --- | ---: | --- |
| Utility overall | 9.175 | Highest of five, just ahead of Best Buy at 9.1. Preserve access to product selection and checkout when changing results. |
| Usability overall | 9.46875 | Second to TigerDirect at 9.625. Inspect individual dimensions before prioritizing a redesign. |
| Search (Usability Scores V) | 10 | Three competitors also scored 10. Check specific failure cases even when the broad rating is high. |
| Readability (Usability Scores Y) | 8 | All four competitors scored 9. Compare how quickly a shopper can scan specifications and spot a missing match. |
| Profiles and wishlists (Utility Scores K) | 7.5 | Micro Center scored 8.5. Test whether shoppers can save a drive and return to it from their profile. |

In Raw Survey Responses, Q10_4 (W3–W37) combines ease of search, intuitive behavior and filter availability. Of 35 responses, 19 agreed to some degree, 10 were neutral and 6 disagreed to some degree. This question cannot isolate the effect of a wrong count. The sorted heuristic sheet has 35 observations but only 34 distinct descriptions. Rows 32 and 36 repeat a description with different rating sequences. Keep both observations when reproducing the workbook and review them together before counting unique problems.

### Applying the individual assignments

For the IND-01 drive task, keep the $100 price target visible beside the chosen interface. A labeled filter and immediate result count make the next action discoverable (DOET 1). Returning from a product page should restore the price and interface so the shopper can read them instead of remembering them (DOET 2). Accidentally clearing the price is a slip that Undo can repair. Assuming every drive fits the computer is a mistake that calls for a compatibility explanation (DOET 3). Repeat the return-path test with the i7 laptop scenario to check whether selection persists across categories.

### Follow-up tests

The highest-scoring observations include mismatches between filter counts and displayed products, stale product options and unsuccessful searches after misspellings. First, compute counts and product lists from the same set of eligible items. With a fixed catalog, compare the displayed total with distinct matching items across pages. Then test misspellings with a visible suggested query and a way to recover the original search. Measure task success and the number of query edits separately. These are proposed follow-up tests. Reviewer severity scores do not measure participant failure rates.

Run `python3 check_study.py` with openpyxl and ffprobe installed. Missing archived inputs now fail the check. Both recordings must have audio and video streams and positive duration. This metadata check does not play the recordings. The [checker](check_study.py) validates Office packages and cached spreadsheet errors, checks assignment headings and topics, reproduces ten site averages and the search response distribution, and compares all sorted severity records with the unsorted master. It leaves the source workbooks unchanged.

## Reconstructed assessment materials

The Fall-dated syllabus is used as a practice guide only. The following worked examples apply the three assignment topics to the [sorted heuristic worksheet](Group%20study/GROUP%205%20-%20GRP-03%20-%20Heuristic%20Analysis%20Spreadsheet.xlsx). No separate historical A2 or A3 submission was identified.

### A1 · System and target persona

Newegg’s component search lets a shopper narrow a catalog by hardware specifications. Consider a first-time upgrader who knows the required SATA interface but has no preferred brand. This illustrative persona needs to compare compatible drives without accidentally dropping the interface constraint. The shopper selects the interface, opens a product, checks the specification and returns to compare alternatives. Success means identifying a compatible drive and explaining which filters still apply. If there are no matches, the shopper should be able to relax a price limit while keeping compatibility fixed.

### A2 · Human capabilities

Row 6 reports a SATA filter count of three with one item visible. Row 7 describes two options for 96 GB RAM with one result in the PC builder. Both force the shopper to remember a number and reconcile it with a different display. Keep the selected specification, total matches and number currently shown together. If only one of three items is available, label both counts explicitly. Test by asking a shopper returning from a product page to identify the active constraint and explain the remaining options without reopening the filter panel.

### A3 · Socio-technical systems

Row 9 reports missing processor choices. A catalog editor might have no matching attribute, a seller might omit it, or the index might lag behind a valid update. To distinguish these possibilities, trace a known compatible product from the seller’s specification through the catalog record, index and visible filter. If the source lacks a value, route it to catalog review. If the indexed value differs from the current approved record, check the update process. If both agree, check the interface’s eligibility rules. These are proposed responsibilities and tests. The archive does not establish how Newegg assigns this work.

### Final project and reflection

The [new project video](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/02-info608-video.zip) connects A2's memory demands with A3's inventory and indexing decisions. Its [transcript](Reconstructed%20final/TRANSCRIPT.md) records the synthetic narration. The [reflection essay](Reconstructed%20final/REFLECTION.md) discusses the evidence and proposes a controlled follow-up. These are new study materials, separate from historical submissions.

The 1280 × 720 H.264 video and AAC audio decoded with FFmpeg. All six panels were checked against the study summary. No participant footage or voices were reused.
