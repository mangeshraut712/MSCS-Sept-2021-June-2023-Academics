# INFO 648 · Spring 2022 coursework review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The [syllabus](Course%20materials/INFO%20648%20Spring%202022%20Syllabus%20031822%281%29.docx) assigns 100% across the six categories below. No separate Week 0 task, midterm, final exam or programming exercise is listed. The syllabus ends with a weekly calendar and a due-date table. They establish the planned schedule. Blackboard changes, actual submissions, instructor approval, replies and grades remain unverified.

## Spring 2022 calendar

Dates use the syllabus deadline of 11:59 p.m. Eastern unless otherwise specified. Discussions call for a first post by Thursday at midnight and responses to at least two classmates. The dated table lists Friday June 3 for DB5, earlier than the general Sunday closing rule.

| Week | Scheduled activity | Local evidence |
| --- | --- | --- |
| 1 · Mar 28–Apr 3 | Introduction with goals and experience Mar 31, DB1 Evolution of Health Informatics Apr 3 | No archived introduction or DB1 response identified. Practice material below. |
| 2 · Apr 4–10 | Briefing paper Apr 10 | Two different papers. Instructor notification of article choice and discussion board posting remain unverified. |
| 3 · Apr 11–17 | Standard assigned by Apr 13, DB2 Sociotechnical Issues and Decision Support Apr 17 | CPT materials available. DB2 practice only. |
| 4 · Apr 18–24 | Standards report Apr 24 and team assignments | CPT report and slides. Discussion board posting remains unverified. |
| 5 · Apr 25–May 1 | DB3 and team topic May 1 | Discussion and proposal present. |
| 6 · May 2–8 | Mid-course evaluation/reflection, supplemental materials and project start | No separate mid-course response identified. The calendar gives no separate weight or precise deadline. |
| 7 · May 9–15 | Dataset review May 15 | CDC analysis and response. |
| 8 · May 16–22 | DB4 Telehealth and Public Health Informatics May 22 | Response discusses telemedicine and COVID-19. |
| 9 · May 23–29 | Team deliverables May 29 | See project review below. The v3 instructions also require peer and self-evaluation after submission. |
| 10 · May 30–Jun 3 | DB5 project reviews and final reflective evaluation Jun 3 | Both present. The final evaluation does not establish Week 6 participation. |

## Grading and evidence

| Graded work | Evidence and gaps |
| --- | --- |
| Briefing paper · 15% | The [JAMIA brief](Papers/Briefing%20Paper.docx) cites a February 2022 article in an eligible journal. The [brain temperature brief](Papers/Briefing%20Paper%20final.docx) cites *Brain*, outside the two journals specified. They cover different articles. The syllabus requests two pages. Cached totals are five and six pages respectively. |
| Standards · 15% | The [CPT report](Papers/CPT.docx) covers the acronym, maintainer, resources and illustration. The [eight-slide deck](Papers/CPT.pptx) accompanies it. The report records seven pages against a three-page limit. |
| Dataset review · 15% | The [response](Data%20review/Dataset.docx) addresses all four [prompt](Data%20review/Data%20Sets%20Review%20short%20paper%281%29.docx) sections and gives a CDC link. It describes vaccine allocations by jurisdiction. Allocations alone cannot establish doses administered. The prompt limits the double-spaced report to three pages. Word’s saved page breaks put the References heading at the start of page four. The prompt does not say whether references count. The [recovered CDC extract and analysis](Data%20review/ALLOCATIONS.md) now accompany the paper. |
| Discussions · 25% | [DB3, Week 5](Discussions/Forum-%20DB%233%20%28Week%205%29%20Safety%2C%20Quality%20%26%20Value%3B%20EBM%20%26%20Guidelines%20.docx) compares closed-loop medication administration with a case involving β-blockers in standard admission orders. [DB4](Discussions/DB4.docx) discusses telemedicine and COVID-19. [DB5](Discussions/db-5.docx) reviews Team Red’s presentation on barriers to AI adoption in heart disease diagnosis. This single review does not establish two peer replies. DB1 and DB2 are absent locally. |
| Team project · 25% | See the final project review below. |
| Reflection · 5% | The [evaluation](Course%20materials/Reflective_Evaluation_Fall2021.docx) identifies Spring 2022 internally and answers both required questions and the optional one. |

## Team Purple final project

The [proposal](Team%20work/INFO-648%20Team%20Purple.docx) leads to the [AI in healthcare paper](Papers/Artificial%20Intelligence%20in%20Healthcare.docx). The [v3 instructions](Team%20work/Team%20Project%20v3.docx) request 12–15 double-spaced pages including references and excluding the cover. Word records 12 pages overall and the first saved page break precedes the Introduction on page two. That leaves 11 counted pages in the saved layout. The separate team rubric is dated Fall 2020.

- I counted nine citation and annotation pairs in the [bibliography](Papers/Annotated%20Bibliography.docx), one below the v3 minimum. The new [tenth annotation](Papers/BIBLIOGRAPHY-SUPPLEMENT.md) brings the combined set to ten. The study is distinct from the nine entries. The complete Blackboard reading list is unavailable to verify the course-material exclusion. The program evaluation example belongs to a different project.
- The [presentation](Team%20work/Group%20project%20info%20648.pptx) has 16 slides and 15 audio files totaling 12 minutes 8 seconds. If played sequentially in full, they exceed the ten-minute upper limit by about two minutes. Actual playback timing and trimming remain unverified.
- The confidential peer form includes descriptions for the author and both teammates. It separately requires submission through Blackboard. The reflection template asks for three lessons and future changes, while the syllabus also asks about individual contributions and team functioning. The peer form provides evidence for that latter requirement. Keep its contents private.

### Original presentations and speaker notes

The CPT slides introduce the code set and categories on slides 1–2 and examine six sources on slides 3–8. The file contains no speaker-note parts. The team deck’s only notes page links to slide 4 and repeats the slide’s BMC source for types of AI. The paper and slide titles connect surgical simulation to slides 6–7, diabetic retinopathy to slides 8–9 and stroke prediction to slides 10–14. The [stroke results analysis](Team%20work/TEAM-SUPPLEMENT.md#interpreting-the-stroke-results-on-slide-14) checks an inference in the paper against the reported metrics.

Both versions of the team deck specify automatic advance times only for slides 10–15. Allow for manual advances on slides 1–9 and the untimed closing slide. The summed audio duration alone cannot establish a hands-free run time.

## Reproduce the archive checks

Run `python3 -B verify.py` on macOS with ffprobe installed. The [script](verify.py) passed archive integrity and XML parsing for all three decks and all 20 DOCX files, checked dataset and reflection markers, measured the audio and extracted the legacy form using textutil. Page totals are cached Word metadata. Verify rendered pagination and whether references count before drawing grading conclusions. The script compares the six syllabus weights with the grading table, checks each slide’s narration link and compares rehearsal timings with the measured clips. The dataset checker also reconciles the printable review’s counts, peak week and weekly drop with the extract. Qualitative comparisons remain manual. Original documents remain unchanged.

[Recovered CDC extract and independent weekly analysis](Data%20review/ALLOCATIONS.md) accompany the original dataset paper.

## New writing supplements

- [Critical briefing and CPT review](Papers/WRITING-SUPPLEMENT.html) contains a two-page brief on the eligible JAMIA article followed by one page on CPT. Chrome rendered three Letter pages in total and fit a 375-pixel viewport. Print pages 1–2 for the brief or page 3 for the standards report.
- [DB1 and DB2 practice](Discussions/DISCUSSION-PRACTICE.md) supplies two new questions, two opening posts and four hypothetical follow-ups. The original prompts, peer posts and participation history remain unavailable.
- The [team extension](Team%20work/TEAM-SUPPLEMENT.md) adds five categories of supporting material, a worked example and an eight-minute presentation plan. The v3 instructions exclude the cover from the 12–15 pages. A cached 12-page total including the cover may leave only 11 counted pages. The extension is separate, so the original paper’s eligibility and recording duration remain unconfirmed.

These materials were created during the review. No original file or submission record was changed.

## Timed rehearsal copy

[Rehearsal.pptx](Team%20work/Rehearsal.pptx) retains the 16 slides and speeds the supplied 15 narration tracks to 1.32× with FFmpeg's pitch-preserving tempo filter. The [builder](Team%20work/rehearsal.py) updates associated slide timings and checks every track. The decoded material totals 551.57 seconds (9 minutes 12 seconds), leaving about 48 seconds for pauses and transitions within ten minutes. Verify live pacing in PowerPoint before using it. This measures file duration only. The original remains unchanged. Keep the team's recordings private.

## Additional review copies

The [two-page dataset review](Data%20review/DATASET-REVIEW.html) addresses all four rubric items using the recovered extract. It includes the export URL within the double-spaced report. Chrome printed two Letter pages and displayed the review at 390 and 1280 pixels.

The original DB4 opening dates India’s COVID-19 lockdown discussion to April 2019. Omit that unsupported date and the generalizations about household behavior. A replacement opening based on the archived discussion follows.

> During pandemic restrictions, how many people who wanted a remote appointment could actually complete one? A video visit requires a suitable device, a stable connection and enough familiarity with the software to join. A clinic that counts only completed video visits will overlook patients who could never connect. I would compare scheduled visits with successful connections, telephone follow-ups and unresolved requests. Recording where the connection failed could help the clinic decide whether to offer setup assistance or improve access to telephone appointments.
