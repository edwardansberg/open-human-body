# Briefing: goal 10, the arms, the core and the back: the handover for 0.10.0

Date: 2026-12-17. Status: Ready for user validation. Slice 5, the goal's handover.

## Done

- Your look at slice 4 and choice A are saved. Your W8 rates are in the evidence: 15.4 poses a second for walking and 16.4 for running. The head stays as measured: W5 in running is not met by 1.1 degrees, because the neck is held at rest and no text gives its angle in running.
- The table picture's download went to the app's folder of unfinished downloads, not to Downloads: one file of 299,847 bytes. I did not open, use, move or delete it. Its full path is in my message to you, for the human.
- The version is 0.10.0 in package.json and its lock file. There is no tag; the tag is the release step's.
- The fresh reader of W10 saw walking's arms held out in an A-shape. The cause was a counting error of mine. The model's upper arm already stands 11.0 degrees out at rest, and the file added Kahn's 6.4 on top. The file now turns the arm in by 4.6, so it stands at 6.4, as the joints already do for the elbow's rest bend. New pictures show the arms hanging near the body.
- Every criterion has its result in the evidence (below). The README, About, the data licence, the runbook's checks since 0.10.0, the guides and the architecture now say what goal 10 built.
- The debt register has three new items, each an exception you accepted:
  - TD-009, running's arms do not swing;
  - TD-010, the head bends with running's lean;
  - TD-011, the ribs' miss of 10.2 to 12.9 mm.
- W10: all 11 of the fresh reader's findings are answered, and your sample is set beside what was built. Running's "Not shown" now also covers the still forearms and hands, and the trunk's marks ending in the air.

## Checked

- Passed:
  - A1: walking; running only with its swing at rest;
  - A2: W7 in both, W11 under way 2; W5 in walking;
  - A3 through the panel notes;
  - A7 and W2 to W4 again after the arm fix;
  - P1, P2, and P3 with its differences listed;
  - A6, with the deep breath's real clicks and pose times now taken;
  - `npm run check` (475 tests) and `npm run smoke` at cfd66ce.
- Failed, as you accepted: W5 in running by 1.1; the ribs' miss; running's W1 and W2, as its arms are still.
- Two final readers. One found 8 defects in my words, all fixed; for example, TD-011 had the ribs' scope wrong. The other, a second fresh look at walking after the fix, found the arms opposite the legs and nothing passing through the body. Walking's "Not shown" now also says that the forearms and hands stay at rest.
- The time to the first pose grew. Measured as work alone, the first movement chosen in a page now takes about 1.5 seconds, and up to 2.5 if running comes first, against about 0.85 at slice 2. The cause is the arms' and the spine's points being sorted once. No aim was set.
- Pending, yours to measure on screen: the first pose as drawn and from a link; the deep breath's clock and drawn rate. This session was in no window, so the pane drew one frame a second.
- The host's jobs: see the handover message.

## Your decisions

1. The fifth mark of the deep breath is 39 points, where goal 7's accepted exception was 36. Your acceptance at b99280e names the ribs and not the 39. Accept it as part of TD-008, or say otherwise. I recommend accepting.
2. The pelvis has no joint. It blocks the trunk's turn in both movements, two debt items' remedies, and the pelvis's drop and tilt. Open a debt item for it, or leave it as a revisit trigger. I recommend an item, as it is the next agent's first question.
3. Accept goal 10 for 0.10.0, or name what is missing. On your acceptance I archive the workstream, move goal 10 on the roadmap, and the close and release follow on your word.

Source: `docs/progress-agent.md`, revision build-11.
