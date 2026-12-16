# Briefing: goal 8, the agent handbook, ready for your look

Date: 2026-12-16. Status: Ready for user validation.

Goal 8 is ready for your look at version 0.9.0, on `dev/feat-agent-handbook`. An agent given only the repository added a new movement, "Walking backwards", with no stumble against the documents. That is the roadmap's exit evidence. The one rule that failed chewing in round 3 is mended and now held by a test. On your acceptance I close the goal, merge it and release 0.9.0. Nothing is merged or released yet.

## What changed since your decision

- Pull request 17, the runbook's note on 0.7.0 and 0.8.0, is merged into the main version with a merge commit. Documents only; no release.
- The README's opening sentence now names the four processes after walking and running, in the order of the app's lists. A new check in the docs test holds the opening to the lists both ways. I made it fail three times on purpose before it passed: one name left out, one name too many, two names swapped.
- H4 was read again by a reader who is not me, and a second reader tested its findings. Result: 47 rules, 8 small findings, none a contradiction. The first reading had 28 rules stated twice and one contradiction. I mended all 8; no reader has read the mends.
- Version 0.9.0 is set. The runbook gained a check for the release: the help dialog names walking, running and the four processes. I tried it at 380 by 719, and it opens, closes and runs over no side.

## The criteria

- H1, the way in: Passed.
- H2, true documents: Passed, for what the docs test checks (11 tests, each failed on purpose).
- H3, every finding answered: Passed.
- H4, one home: Failed as read, by 8 small findings; all mended, and the mends not read again by a reader.
- H5, the exit evidence: walking backwards Passed on every count. As worded for a whole round, round 2 and round 3 both failed. Round 3 failed on chewing's one rule, now mended.
- H6, nothing released changes: Passed. The only change to the released app is the help dialog naming the processes, as planned.
- H7, the trials stay out: Passed.
- On the tree handed over, `npm run check` (455 tests) and `npm run smoke` both passed.

## For you

Look at the goal's handover. If you accept it, I close it, merge it and release 0.9.0 under your same word, never 1.0. The plan for goal 10 follows in its own briefing.

## Not verified

- Six trials, one agent each: no sample. No trial read a real text, and none installed the packages.
- The trials' plays were not timed.
- H4's 8 mends were checked only by me and the docs test.

Source: `docs/progress-agent.md`, revision handover-1.
