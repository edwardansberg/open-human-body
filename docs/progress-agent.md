# Active workstream: feat-running

State revision: plan-1
Status: Awaiting plan approval
Current gate: The plan is written; nothing is built and nothing is downloaded before the owner session approves it.
Next action: Owner session: approve the plan or change it, and answer its six questions. Agent: nothing on this goal until then. If the human's word on the merge of goal 6 comes first, that merge and the release go first.
Workspace: /docs/workstreams/active/feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Snapshot observation: 2026-12-04, agent, local checkout at `7251498` with the plan uncommitted.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The owner session, 2026-12-04, named running the next goal, before goal 7: "Begin it with the planning step and stop at "Awaiting plan approval"." Its reading of the sources is on the roadmap; the plan follows it and says where it asks.
- The owner session, 2026-12-04, later: the plan goes on a branch of its own that begins at `7251498` and does not wait for the release. "No download before my approval." The plan names the 39 processed files and the table of the runners, about 4.6 MB; the marker files only on a later word of the owner session.
- The data set: the human allowed the download of this one, Fukuchi, Fukuchi and Duarte at Figshare, doi 10.6084/m9.figshare.4543435, on 2026-12-04, as the owner session reports: kept outside the repository, only worked-out angles go in, with the credit; no other download.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- The conditions of goal 6 hold: the view never moves by itself; a slider over the stride; every row its source; evidence at 380 by 719 and in a wide window; push early.
- Observed 2026-12-04: the builder's session refused the merge of goal 6's pull request although the owner session had given the word. The owner session put it to the human. The builder tries neither merge nor release again until the human's word comes in its own session; then they go before this goal. This branch then takes the main version in by a merge.
- Not authorized: any building, any download, before the plan is approved.

## Acceptance criteria and plan

Proposed at plan-1; details, sources and slices: the [plan](/docs/workstreams/active/feat-running/plan.md).

- R1: "Running" can be chosen, played, paused and stepped by the slider, at the three speeds; the marked muscles change with the stride on both legs.
- R2: twice in a stride no foot is on the floor, the app says so in words, and at no per cent is a foot under the floor; measured by script at every per cent.
- R3: every angle cites the data set and its count of runners, or says "set by the builder" with the reason; every row of muscles cites its text and section; a test fails otherwise.
- R4: the numbers are checked against the data set's own paper, Novacheck's knee and toe-off, and the body's rise from the ground's force; each difference is said.
- R5: the hip's count is found by the floor and its fit is said; if no single number fits within 2 centimetres, the owner session is asked first.
- R6: the view never moves by itself; walking is unchanged.
- R7: the app and `DATA-LICENSE.md` credit the data set; the repository holds none of its files.
- R8: the guide and the scripting page say how a file tells when a foot is on the ground.
- R9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

Slices: 0 the numbers, downloaded and checked, no change of the app; 1 the float in the player; 2 running from the side with the hip's count, then the owner session's look; 3 muscles, texts, credit and the handover.

Asked of the owner session, each a decision of its own: the files; the hip's count by the floor; the arms; the trunk; marks by measured activity; the two rows that stand on Physiopedia alone.

## Evidence and unresolved risks

Read for the plan on 2026-12-04, nothing downloaded: the [notes of the sources](/docs/workstreams/active/feat-running/sources.md).

- Verified by reading: the data set offers its files singly; the processed files hold hip, knee and ankle and the ground's force at each per cent of the stride for three speeds; the hip is the thigh against the pelvis.
- Inference requiring validation: that the columns are as the paper's Table 3 says; slice 0 checks it against the paper's Table 4.
- Risk: the hip's count. The pelvis's lean is not in the processed files; the floor has to find one number, as in walking, and may not.
- Risk: the muscles are as coarse as Novacheck's text, by halves of stance and swing; his bars are in a figure.
- Risk: the arms and the trunk have no source with numbers.
- No check was run for this plan: it changes documents only. `npm run check` and `npm run smoke` passed at `7251498` on the builder's machine and on the host.

## Human review and next gate

Next review: the owner session's approval of the plan at plan-1. After slice 2 its look at running from the side, in the preview at 380 by 719.
