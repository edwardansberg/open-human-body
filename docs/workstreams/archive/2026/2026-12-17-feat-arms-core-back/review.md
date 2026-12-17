# Goal 10: the draft plan read by two readers, and the answers

Date: 2026-12-16. Two sub-agents, each alone, read the draft plan with no network and wrote nothing. Reader C read it against the code and data; reader A against the authority, scope and framework. Their findings are given here in the builder's short words, each with its answer. The builder answered C2 with a new measure in the [evidence](evidence.md), and checked C3, A10, A12 and C7's help dialog against the files they name. The other findings are taken on the reader's evidence and are not yet checked by the builder. The plan changed with every finding that is held.

## Reader C, against the code and data: 17 findings

- C1, the stop rule of the speed work did not fit its aim: a cut of a third still misses 12 poses a second. Held. The aim is now put in W8's terms, and the stop rule in the aim's terms.
- C2, "a held lean costs nothing" was reasoning, not a measure. Held and measured: the [evidence](evidence.md), second set. Walking with the trunk held at 8 degrees took 55.1 ms against 58.3 upright; with the neck held as well, 52.8. The line now stands on that measure.
- C3, the cause of the cost was named wrongly: each chain is bent apart, so an arm's parts are bent twice when the trunk moves too. Held (`src/viewer/mover.ts:121-123`, `:164`). The first step of the speed work counts bends per part per pose. Its first candidate is to bend each part once per pose.
- C4, the trunk's angle in the file is not the angle a watcher sees: the model spreads it over the spine's pins. Held. W7 is measured on a named line of the body. The factor from the text's angle to the file's is the builder's, said.
- C5, W5 left out the bend forward and back. Held. W5 now measures the head's direction itself, with the mover's own axes, in all three ways.
- C6, the ribs' sideways turn swings each rib's far end out by about a centimetre, and the plan set no bound for the miss at the breastbone. Held. The plan now says the change comes before the cartilages' follows. Rib eleven takes half of ten's sideways turn as well. A miss of more than 10 mm at any front end goes back to the owner before the handover. The outward swing is measured, not taken from the reader's reckoning.
- C7, user-facing and developer texts that would become false were not named. Held: the help dialog's entries, About, `README.md:66`, `docs/dev/architecture.md:79`, and `add-an-animation.md` at lines 11, 90 and 228 are added to A8.
- C8, a key shaped from words collides with the limits, and running's pinned list of what goes beyond. Held. A key from words is held at the joint's limit and said. A measured key beyond a limit needs a `beyond` entry and the owner's yes. `tests/stride.test.ts:524-537` and `docs/ops/release.md:47` are named among what may change.
- C9, the speed work came before anyone knows whether a text gives a turn. Held in part. The second set shows that the arms alone bring a pose near the limit (79 to 91 ms), so the speed work stays in slice 2 for the arms. Work on the turn's own cost waits until slice 0 finds a text that gives a turn.
- C10, the running tool's `--check`, its write guard and the guide's line were not named. Held, added.
- C11, the reason for "both sides at once" was wrong, and a one-sided trunk row's heading was not said. Held. The true reasons are that the panel and `working` list such a row once under each leg, and that work on both sides once a stride cannot be said. A one-sided trunk row is headed "Trunk, right side" or "Trunk, left side".
- C12, no evidence that the view buttons need a change. Held. A7 becomes a check in slices 3 and 4. `showStride` changes only if that check fails.
- C13, no instrument for W2's pixels. Held. The hand's travel is read in the page with the mover's box of the moved parts, as goal 9's floor measure read private fields. The pixels are reckoned from the side view's scale, and the reckoning is given.
- C14, the arm's chain holds the collarbone and shoulder blade, which touch the trunk at rest; and no point-in-mesh helper was named. Held. W3 covers the humerus, the forearm and the hand. Muscles are counted against rest. The helper is named, with a box pre-filter.
- C15, a movement file has no form check; its rules live in the tests. Held. The plan now names `tests/stride.test.ts`, its parts rule and its place-by-place test.
- C16, the file should say the paper's conditions and the model's other slopes at rest. Held, with A9.
- C17, the time to the first pose was not measured. Held. The time from `chooseAnimation`, and from a link that opens a stride, to the first pose is measured before and after, at both sizes.

## Reader A, against the authority, scope and framework: 21 findings

- A1, blocks: slice 1 would build on numbers that the owner said wait, if they must be read again. Held, and decided. The sixteen numbers stand on goal 7's reading of the paper's Table 1, by the builder in its session on 2026-12-15, recorded in goal 7's [sources](/docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md). The human allowed those sixteen. They need no new reading, so slice 1 may begin. The plan no longer promises a check against the paper, and the question is dropped. Six of each column are named as worked out by the builder from the table.
- A2, "the head faces forward and stays level" was a promise that no text supports, and a neck shaped to pass W5 would be a builder's number that moves a part. Held. The head follows a text. If no text speaks of it, the head goes with the trunk, W5 is reported as measured, and the owner decides whether the builder may hold it.
- A3, 83 ms leaves no time for drawing. Held, with C1: the aim is 12 poses a second drawn, and the working-out aim is 70 ms.
- A4, the trunk's turn had no watcher's criterion. Held: W11.
- A5, no rule for when a watcher's point and a text disagree. Held: the rule now stands in the plan.
- A6, the rule on numbers that move a part stood only in the ribs' section, and W1 passes by construction. Held. The rule now stands once for the whole goal. W1 says what it shows when an arm is keyed from the leg.
- A7, the known sources were not listed with their cost. Held: the plan lists them.
- A8, the goal could end with few marks above the legs, and the plan settled that alone. Held. If slice 0 finds no text with times for these muscles in a movement, the owner decides before that movement's slice. The plan says plainly that the goal may fill the gap only in part.
- A9, the turning lines and their order are the builder's, and the paper's conditions were not to be said. Held, with C16.
- A10, Gray was misquoted. Held: written as a summary of p. 408, without quotation marks.
- A11, the debt register's numbers, the README's Status line and About were not named. Held, added to A8.
- A12, the list of axes was incomplete, the spine's spreading of the trunk was not said, and the limits set by eye were misnamed. Held, corrected.
- A13, nothing said what happens at a limit. Held, with C8.
- A14, the measures were not saved, and "41 to 46 ms" had no source. Held. The measures are in the [evidence](evidence.md) with their window and method; the figure is the builder's 43.5 and 46.6 of the first set.
- A15, the arm's muscles against the trunk's were not counted, and the hand was set against the femur, not the thigh's muscles. Held: W3 counts both. The evidence now gives the hand's distance from the vastus lateralis.
- A16, a marked muscle that cannot be seen does not answer the eye. Held: W9 asks that each be seen in a view button, or the panel says where to look.
- A17, W4 did not say what holds when no text speaks of the middle. Held: no point of a hand passes the middle line.
- A18, "the elbow stays bent" and "each against the leg of the other side" were written ahead of a text. Held: both depend on the text.
- A19, walking's upright trunk was not tied to Perry, and a lean to the side was not looked for. Held.
- A20, a change of the file's form and of the state is not a builder's detail. Held: it is among the decisions asked.
- A21, how the arms are carried, the two sides matching, and walking against running were not looked at. Held: added to W10's points, with no number unless a text gives one.
