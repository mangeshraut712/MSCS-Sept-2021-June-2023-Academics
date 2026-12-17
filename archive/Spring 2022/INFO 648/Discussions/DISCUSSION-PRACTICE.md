# INFO 648 · Reconstructed discussions 1 and 2

The original questions and peer posts are unavailable here. The syllabus names the topics. These are new exercises for those topics. Each discussion includes two hypothetical responses to practice the reply requirement. No classmate is quoted and nothing was posted.

## DB1 · Evolution of health informatics

**Practice question.** What changes when a clinic moves from a paper appointment book to a shared digital reporting system? A hospital tracks missed appointments. A partner clinic wants to combine its data with the hospital’s monthly report. What would you check first?

**Opening post.** A receptionist can explain a crossed-out entry in a paper appointment book. Once a regional dashboard counts thousands of visits automatically, that local knowledge has to travel with the data. I would ask both teams to walk through a visit that was canceled and rebooked on the same day. If one system stores a cancellation and a new booking while the other edits the original visit, their counts can differ even when patients behave identically.

Consider 100 scheduled visits, of which 10 were canceled before the cutoff and nine were missed without notice. Dividing nine by 100 gives 9%. Restricting the denominator to the 90 visits still booked at the cutoff gives 10%. I would show both calculations to the people responsible for staffing. They can decide which measure answers their question. A scheduling team trying to recover unused slots may also need cancellation times.

I would start with a small shared dictionary, then replay the same fictional visits through both reporting systems. Which edge case would you add to the test?

**Practice reply about identical codes.** A shared status code would make the comparison easier. I would still test whether a clinic marks a late patient as absent before changing the visit back to completed. Does the export capture the last status or every change?

**Practice reply about excluding cancellations.** Excluding cancellations makes sense for a missed-visit measure. For staffing I would keep a second count of late cancellations that the office could not refill. Would your recommendation change if a waiting list filled most of those slots?

## DB2 · Sociotechnical issues and decision support

**Practice question.** A service manager wants a dashboard that alerts schedulers to delayed referrals. Who should act on an alert? Which fields would you share and what would you hold back?

**Opening post.** I would first define the interval. A referral can be ordered, received, reviewed and scheduled on different dates. For a question about scheduling capacity, I would measure the time from receipt to the first offered appointment. Patient preference can move the booked appointment later even when an earlier slot was available.

I would test a queue of referrals still awaiting an offer after seven days. This is an illustrative administrative threshold. A designated scheduler would review the queue daily and record who owns the next action. Duplicate alerts across shifts could waste time, so I would check handoffs with staff and measure unresolved cases alongside alert volume.

The source team could calculate elapsed days, retain the original timestamps locally and share clinic, month, referral status and elapsed days. I would keep unresolved referrals visible. If eight of ten referrals receive offers within a week while the other two remain open for a month, reporting only completed waits conceals the cases most in need of attention.

Before publishing a breakdown, I would ask whether a small clinic and a rare referral category together identify someone. I would combine sparse groups or omit that breakdown, and explain the resulting loss of detail. What decision would justify requesting more detail?

**Practice reply about alert recipients.** Sending every reminder to the whole team could leave everyone assuming a colleague acted. Could the shift lead assign a backup and review unclaimed cases?

**Practice reply about a median.** A median makes the typical wait easy to read. I would pair it with the number still waiting and the age of the oldest open referral. Otherwise the median can improve when fewer difficult cases receive offers.
