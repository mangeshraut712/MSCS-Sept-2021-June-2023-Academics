# AI in healthcare · Reconstructed project supplement

This independent extension to [Team Purple’s paper](../Papers/Artificial%20Intelligence%20in%20Healthcare.docx) develops its diabetic retinopathy example. The five supporting items serve different purposes under the syllabus. The numerical example is a planning exercise, separate from the original study population.

## 1. Evidence card

[Gulshan and colleagues](https://pubmed.ncbi.nlm.nih.gov/27898976/) compared an image classifier with ophthalmologist assessments. On EyePACS-1, the more sensitive threshold increased sensitivity from 90.3% to 97.5% and reduced specificity from 98.1% to 93.4%. The [tenth bibliography entry](../Papers/BIBLIOGRAPHY-SUPPLEMENT.md) discusses the study’s limitations.

## 2. Capacity worksheet

Suppose 1,000 gradable images include 100 that specialists would flag. Apply the published EyePACS-1 rates to those two groups. Each cell gives an expected image count, so fractions are intentional.

| Threshold | True positives | Misses | False positives | Total flagged |
| --- | ---: | ---: | ---: | ---: |
| Higher specificity | 90.3 | 9.7 | 17.1 | 107.4 |
| Higher sensitivity | 97.5 | 2.5 | 59.4 | 156.9 |

For example, 900 × (1 − 0.934) gives 59.4 false positives. The second threshold would flag about 50 more images to capture about seven more positives. Several images can belong to one person. Staffing estimates require actual review time and patient-level grouping.

## 3. Workflow map

Image captured → quality check → eligible image scored → flagged image queued for specialist assessment → decision recorded → follow-up tracked.

Keep an explicit path for images that cannot be graded. Route them for manual assessment and record the reason. A blank score must remain distinguishable from a negative result.

## 4. Pilot decision memo

**Audience.** Clinic operations and informatics leads.

Run the model alongside the existing review process before considering changes. Keep the routine review independent so that the comparison includes both flagged and unflagged images. Ask reviewers to record time spent resolving disagreements. Test whether the extra workload predicted in the worksheet fits the available review sessions. If it does not, investigate staffing and image quality before changing the threshold.

At the end of the pilot, report the numbers of images received, excluded, scored and reviewed. Reconcile these counts and compare delays across sites. A capacity decision based only on the fraction of scored images can overlook clinics whose equipment produces a large share of unreadable images.

## 5. Evaluation checklist

- Can a reviewer trace each decision to the original image, model version and threshold?
- How many images could not be graded, and did that proportion differ by site?
- Did the audit include a sample of negative results?
- How often did a flagged image lead to a completed assessment?
- Did the additional review queue lengthen the wait for other patients?

## Suggested eight-minute presentation outline

| Minutes | Focus |
| --- | --- |
| 0–1 | Introduce the paper’s applications and select retinal imaging as the case study. |
| 1–3 | Explain the specialist reference standard and threshold tradeoff. |
| 3–5 | Work through the 1,000-image example and distinguish image counts from patient counts. |
| 5–7 | Walk through the workflow, including the ungradable-image path. |
| 7–8 | Present the pilot decision and ask which outcome would justify expansion. |

This outline is a proposed edit. The archived recording remains unchanged.

## Interpreting the stroke results on slide 14

The section “Machine Learning for Cerebral Stroke” in the [team paper](../Papers/Artificial%20Intelligence%20in%20Healthcare.docx) and the Liu, Fan and Wu entry in the [annotated bibliography](../Papers/Annotated%20Bibliography.docx) report a false-negative rate of 19.1% and accuracy of 71.6%. These figures answer different questions. Among actual positives the model detected 80.9%. Across all evaluated records it made errors on 28.4%.

The paper describes a reduction in missed positives alongside an increase in total error, then says that accuracy was preserved. For the same evaluation set and weighting, accuracy equals one minus the total error rate. An increase in error therefore costs some accuracy. The text does not distinguish relative changes from percentage-point changes in the comparison, so the magnitude of the tradeoff remains uncertain.

Let *p* denote the fraction of positives in the evaluation set. For rates calculated from a single confusion matrix, the false-positive rate would be (0.284 − 0.191 × *p*) / (1 − *p*). The two headline rates alone cannot establish the false-alarm burden. A defensible comparison would give the four confusion-matrix counts for each model on the same held-out records, identify any resampling, and report extra false alarms per additional positive detected. Separately averaged fold metrics would require the underlying fold counts before pooling.
