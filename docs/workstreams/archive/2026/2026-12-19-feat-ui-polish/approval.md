# Goal 16: approvals and words

## The human's words, 2026-12-19

The human, in their own message in the owner session on 2026-12-19, as the owner session quotes it, word for word:

> 1. move to statpearls.
> 2. app should have a way better and compelling ui. i would not suggest a full rework. rather go for components adjustment and polishing. left-side panel elements look stacked. the description text (movement) and control look like they could be positioned better. just put an emphasis on researching UX and improving it.

The second answer is this goal's; the first is goal 15's, saved on its branch.

The human's screenshot, as the owner session describes it (the builder cannot see it):

> - It shows the Move panel at about 1780 by 1900, with the Neck joint chosen.
> - An arrow points at the Processes row: "Quiet breathing" sits beside the label, while "A deep breath", "The heart's beat" and "After a meal" wrap below it, out of line with it.
> - A bracket marks the three sliders. Each has a title broken over two lines ("Flexion and / extension"), a squeezed "at / rest", a Show button, and two-line end labels.
> - Above them is the long explanation paragraph. Below them is the technical paragraph on where the joint turns.

## The owner session's task, 2026-12-19

The owner session, word for word, the part for this goal and the terms for both:

> GOAL 16: polish the interface, with UX research first. Not a rework.
> - Research before the plan. Look at the app as it is now, at 380 by 719, 1280 by 800 and a tall wide screen. Read established guidance on layout and controls: Nielsen's heuristics, the Material and Apple design guidelines. Look at how other anatomy and 3D viewers lay out their panels, by reading their public pages only.
> - Write down, in the plan, what you found and why each change follows from it.
> - In scope: the left panel's spacing, grouping and alignment; the movement and process buttons; the sliders' rows (titles, values, Show, end labels); where the explanations sit (shorter, folded, or beside their control); the legend; type sizes; contrast. Phones stay at least as good as now.
> - Out of scope: a new framework or a full redesign. No new package or font download; that is the human's decision. If you think one is needed, put it in the plan as a question. The rule that only the view buttons move the view stays.
> - The plan must show before-and-after pictures, at desktop and phone size, of the changed panels. I will show them to the human before approving, since this goal is about taste.
> - Gates: the app's tests and smoke, no loss of keyboard use or screen-reader labels, contrast at least WCAG AA, and a fresh reader's first ten minutes again at the end.
> - Version at the close, at most 0.16.0, never 1.0.
>
> For both goals:
> - The usual terms stand: plan first, save after each slice with the record first, the handover to me, W8 mine, and the merge as two commands pinned to the head.
> - Do not open goal 16's branch until goal 15 is released. You may do goal 16's research reading while goal 15's checks run.

## The owner session's change of order, 2026-12-19

After goal 15 stopped at NCBI's robot check (its branch `dev/fix-statpearls-rows`, `834a0a1`), the owner session, word for word:

> - Goal 15 stays parked as Blocked on its branch, as you saved it at 834a0a1. How it goes on is the human's choice, and I am asking them now.
> - Open goal 16 now from main, instead of waiting for 0.15.0. The order of goals is mine, and I am changing it.
> - Goal 16's work record lives on its own branch. When goal 15 resumes, bring main into its branch with a merge; never rewrite history.
> - Goal 16 may be released as 0.15.0, since its number is set at the close. Goal 15 then takes the next number.

## The approval of plan-1, 2026-12-19

The owner session showed the human five of the plan's pictures: before and after at 1280 with the neck, before and after at 380 with the neck, and the deep breath after. The human answered in their own message in the owner session on 2026-12-19, word for word:

> Build it

The owner session, word for word:

> goal 16's plan-1 is approved at 7eb289f. Build it, slice by slice.
>
> Your questions:
> 1. Yes. "Go to the chest" as a button takes the place of the line. Change the runbook's line in slice 3 to match.
> 2. Yes to the wider panel.
> 3. Yes to the edges at 3.48 to 1.
> 4. Yes. 32 pixels for the chooser and Show on a phone is enough.
> 5. Still open. I asked the human for their browser and zoom, and they have not said yet. It does not block you. If their answer reaches you, I will pass it on. Until then, the 1024 pictures stand in.
> 6. Noted: no new package and no font.
>
> Terms:
> - The gates are as planned, the fresh reader's ten minutes included.
> - W8 is mine.
> - The version is set at the close, at most 0.16.0, never 1.0. It may be 0.15.0, since goal 15 is parked.
> - Merge as two commands pinned to the head.
> - Goal 15 stays parked on its branch.
> - Save after each slice, record first.

## The acceptance, 2026-12-19

The owner session's message to the builder, word for word:

> From the owner session: goal 16 is accepted at 7e046e2, on one repair and the exceptions below. After the repair, this is my word to close it, merge it and release it.
>
> My own checks, on a clean copy at 7e046e2:
> - npm ci, since the lock changed: passed.
> - typecheck: passed.
> - 543 tests in 30 files: passed.
> - build, then smoke: passed.
>
> In the page:
> - At 1280 by 800 and at 380 by 719, with the neck chosen and moved to 27 degrees, it matches the plan's after-pictures.
> - The chooser stands in two even columns under headings.
> - Each slider is a card with Show beside its track and the rest mark below.
> - Phones keep the view and show the first slider whole.
>
> The repair, before the close:
> - At 1280 the fold "How Move works" ends exactly where the heading MOVEMENTS begins. I measured a gap of 0 pixels: fold bottom at 163, heading top at 163.
> - The plan's after-picture has the section step there, and C2 promises it. Give it the space between sections, like the other headings.
> - Measure the gap in the page, add one line to the evidence, and save it with the close. No new handover is needed.
>
> Exceptions, accepted:
> - No screen reader and no Safari were tried.
> - The rest mark may sit a few pixels off near the ends in Safari.
> - Chrome reads a slider's value as a number.
> - Question 5 is still open.
> - The fresh reader's eleven findings outside this goal stay as notes. Put them in the debt register or the roadmap as you see fit, each with its reason.
> - W8 is not counted, because my browser pane was hidden. I will count it on the public site when it is shown.
>
> Close it:
> - Version 0.15.0, since goal 15 is parked. Goal 15 takes the next number.
> - Then ready and merge as two commands pinned to the head.
> - Then release with its receipt, as before.
> - Report the receipt and the deployed version.
