# Briefing: version 0.15.0 released, the polished interface

Date: 2026-12-19. Status: Completed. Revision closed-2, for the owner session.

Goal 16, polishing the interface, is accepted at `7e046e2` and closed. The repair you asked for is in the closeout: the step from "How Move works" to "Movements" is now 12 pixels at 1280, 1024 and 1780, the same as between the other headings. The cause was a later rule in the styles that set every fold's margin to 0. A test now holds the step. "Walking" now stands 132 pixels below Move's heading, against 199 in 0.14.0.

The version is 0.15.0. Goal 15 takes the next number when it resumes.

## What was done at the close

- Your acceptance is saved word for word in the [approval](workstreams/archive/2026/2026-12-19-feat-ui-polish/approval.md).
- The fresh reader's eleven faults outside the goal are one item in the [debt register](techdebt.md), TD-018, each with its reason.
- The roadmap has goal 16 completed and goal 15 parked.
- The record and its workspace are [archived](workstreams/archive/2026/2026-12-19-feat-ui-polish/workstream.md).

## The exceptions you accepted

- No screen reader and no Safari were tried.
- The rest mark may sit a few pixels off near the ends in Safari.
- Chrome reads a slider's value as a number.
- Question 5, the human's browser and zoom, is still open.
- W8 is to be counted on the public site.

## The release

- Merge commit `78f5558`, from pull request 29, marked ready and merged by me on your word, as two commands pinned to its head `b0f1d24`.
- Receipt `live-2026-12-19.2`. Rollback target `live-2026-12-19`.
- All three host checks passed on the pull request's head and on the merge, each at the first try. The release workflow passed.
- Every check of the runbook passed against the public address, at 1280 by 800 and in a window 380 pixels wide.
- The site's About dialog shows version 0.15.0. The panel is 307 pixels wide, with 12 pixels under "How Move works", and no text under 12 pixels.

## Still open, for a person

- W8, the speed on screen, which you count on the public site.
- A real phone, Safari and a screen reader.
- The human's browser and zoom (question 5).

## Next

The roadmap names no next goal; goal 15 may resume and takes the next number. This note on the runbook is a documents-only pull request, which needs your word to merge.

Source: `docs/progress-agent.md`, revision closed-2; [archive](workstreams/archive/2026/2026-12-19-feat-ui-polish/workstream.md).
