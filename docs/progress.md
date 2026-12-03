The one change the human asked for is made, saved and uploaded at `74371e2` and the commit of this briefing, pull request 10: a slider never moves the view, at any window size. "Show" beside a slider is the one way to a movement's view, and it stands out where it would help. The longus colli is named as a gap. The checks passed on the development machine. What I ask of you: your try at 380 pixels, and then acceptance or what to change. No closeout before your word.

The human's words, 2026-12-04: "yes, the view moves by itself is disturbing. the button "show" is more than enough. user can click it whenever they want. but the custom view angle that user set manually should not be reset by that!" and "overall, i really like the job. very well done!"

Your six points.

- 1, done. Moving a slider turns the joint and nothing else. The code that made the view fly is taken out.
- 2, done. "Show" goes to the movement's view on a click: the joint near, from the front or from the joint's own side. "Reset view" brings the whole body back.
- 3, as you read it. In the Move mode the view is changed by the person's hand, "Show" and "Reset view" alone. Outside this change, and as in 0.4.0: a link with a view in it, a place, a click on a search result, a double click on a part and "Go to" at a selected part also move the view, each on the person's own click. A click on a row of the Move list selects the part and does not move the view.
- 4, done, and small: about forty lines. "Show" gets a blue border and blue letters where a movement of its slider could not be seen as the view stands (under 10 pixels, or less than 0.6 of its way across the screen) and would be seen after the click. Nothing moves, and the button keeps its size. A movement that is seen nowhere, the knee that straightens by one degree, does not light it.
- 5, done. README, the help, the hint in the panel, the guide for other agents, the architecture and the page for script writers.
- 6, done by hand. The README says, beside its other limits, that the model has the longus colli on the left side only and that the audit does not show this; the debt register has it under TD-002. The audit counts the right one as present because its reviewed list pairs the name with a set that has no side. I did not change the audit's tools: its next honest result would be to take the right muscle from Z-Anatomy, which is a change of the model and yours to order.

One thing for you to weigh. The human's last sentence can also be read as: "Show" itself should not reset the angle that I set, so "Show" would only come near and keep the direction. I built your reading, in which "Show" turns the view to the front or the side. If the human meant the other, it is a small change.

How often "Show" stands out, with the whole body seen from the front: at 380 by 719 at 26 of the 32 sliders of the left side and the middle; at 1280 by 800 at 16. In the view of its own "Show": at none. Calm at 380: bending the knee, the knee's turn, the hip to the side, the trunk to the side, the trunk's turning, the neck to the side.

To see it: start the branch, make the window 380 pixels wide, choose "Move" and the joint "Left collarbone". Both "Show" buttons have a blue border. Move both sliders: the view stays. Press "Show" beside the first: the view comes to the collarbones, and that button is calm. Turn the view by hand and move a slider again: the view stays where you put it.

Tried at `74371e2` in my browser at 380 by 719 by real drags and clicks, as written above, and by a script at 380 by 719 and 1280 by 800.

The first finding, 2026-12-03, and what stays of its repair.

- The human, with the sliders, in the app's browser pane: "collarborne may be moved up but not down, back but not front." No direction was blocked: at 380 by 719 the body is about 170 pixels tall, and the outer end of the collarbone crossed 7 pixels when raised, 2 when lowered, 3 when drawn forwards (0.40 across the screen) and 4 when drawn back.
- In the view of "Show" at 380 by 719: lowering 15 pixels, raising 44, drawing forwards 20, drawing back 15.
- A drag is as it was, with one addition: seen from the side of two of its movements at once, a joint follows the pointer in both, the collarbone from the side of the body and the shoulder from above.
- The ranges are unchanged. I read no new source.

How each pair of movements is reached while the body is seen from the front (the left side and the middle; the right side is the same by test).

- By a drag from the front, 13: elbow bending; wrist to the sides; knee bending; ankle; shoulder to the side; hip to the side; collarbone up and down; fingers bending; thumb bending; small toes bending; big toe bending; jaw; neck bending to the side.
- By a drag from another side, 7: wrist bending, shoulder forwards and back, hip bending, neck bending forwards and back, all from the joint's side; collarbone forwards and back, from its side or from above; thumb spreading; big toe spreading, from above or below.
- By slider alone, 12: the turning of forearm, shoulder, hip, bent knee, trunk and neck; shoulder blade; sole; fingers spreading; small toes spreading; trunk bending forwards and to the side.

Window sizes: this change at 380 by 719 by hand and at 1280 by 800 by script; the view of "Show" before it, by real drags, at 380 by 719, 768 by 1024 and 1280 by 800.

What is not as it should be.

- Three movements stay under 10 pixels at 380 also in the view of "Show": straightening the knee (1 degree in this model), drawing the small toes together (5 pixels), drawing the big toe to the others (8 pixels).
- In a small window "Show" stands out at most sliders while the whole body is in the view. That is true to the measure, and it is more than "a little" when all buttons of a joint are blue.
- The outline is a colour alone; a person who does not see the blue has the button's tooltip.
- From the front a drag still makes 13 of 32 pairs.
- The measure knows nothing of what hides what.

Seen by you and not followed up: the sign "Working" that stays in a tab that is not in front. I met the same: a hidden page draws about once a second, and the sign is taken away by a drawing. I changed nothing.

The second half, as handed over at `0a3f22d`: what a person gets beyond the first half.

- Joints "Fingers", "Thumb", "Toes", "Big toe" and "Sole" on each side, and a second slider at the knee, "Medial rotation and lateral rotation". Seventeen joints, thirty-two pairs of movements.
- The four fingers of a hand move together, and so do the four small toes. The knee turns only as far as it is bent; a note under the slider says how far it goes now.
- Every joint away from rest stays marked, with a heading "Held: ..." for each. Four rows hold only while another joint stands so, and say it.
- On a narrow window the sliders stand under the body. The eight colours of the marks have eight different brightnesses.
- The muscles under the tongue keep to the jaw and the hyoid bone. Skin and fasciae are drawn out at shoulder and hip.
- 69 new rows with their passages in Gray; twelve marked "1918 and today differ".

Addresses, each opened as a new page in my browser on 2026-12-04:

- `#layers=skeleton,muscles&view=0.5,0.84,0.5,0.27,0.79,0.12&move=left-thumb.flexion:40,left-fingers.flexion:76` (the left hand as a fist)
- `#layers=skeleton,skin&view=-0.1,0.3,0.9,-0.1,0.06,0.05&move=right-sole.inversion:30,right-big-toe.flexion:-30` (the right sole turned in, the big toe lifted)
- `#layers=skeleton,muscles&view=0.9,0.6,0.5,0.1,0.45,-0.1&move=left-knee.flexion:90,left-knee.medial_rotation:-20` (the bent knee turned outwards)
- `#layers=skeleton,muscles&view=0,1.0,2.6,0,0.9,0.1&move=right-knee.flexion:60,left-elbow.flexion:90` (two joints marked together)
- `#layers=skin&view=0.3,1.25,1.5,0.1,1.2,0&move=left-shoulder.abduction:90,left-hip.flexion:90` (skin at shoulder and hip)

The trial and the review. A sub-agent with `docs/dev/add-a-movement.md` as its only instructions built the turn of the bent knee and reported that the guide alone did not carry it; the guide has the about twenty points it named now and was not tried again. A second sub-agent reviewed slices 4 and 5 and found four faults, all reproduced or read by me and fixed: the left thumb's short bender lay in the right hand (two shapes of the source in each other's place; the build corrects it); a row that said "it is not marked" while another movement marked the muscle; a nerve under the tongue that no longer went with the jaw; a page for script writers that listed eight of seventeen joints.

Not as it should be in the second half, and staying so: a fold of skin under an arm raised to the side; a sheet of skin between the big and the second toe when the big toe moves alone; the kneecap leaves its groove by about a centimetre in the knee's turn; the hyoid bone stays when the mouth opens; no single finger or toe, no opposition of the thumb; on a narrow window the legend covers the feet a little, and the panel of a selected part is hidden while the Move mode is on.

Open, for you or for someone trained: OpenStax's row on the plantar interossei, read by me as a slip; three more pairs of parts that may lie left for right in the source; the internal oblique's row; Plate V of 38 CFR 4.71a; limits set by eye (15 of 16 at fingers and toes, the sole, the knee's turn, the collarbone and the shoulder blade).

How the two branches reach main in one go: pull request 10 goes into the first half's branch, then pull request 9 goes into main with both halves. Both are drafts and stay so until your word. The sub-agents' three working folders under `.claude/worktrees` are still there; I deleted nothing.

Checked: `npm run check` (233 tests) and `npm run smoke` on the development machine on the tree of `74371e2`. The host's three runs I read as passed at `d992969`; for later commits I have not read them. Not verified: a phone; the browser pane on screen, which was hidden while I worked, so some pictures came cut at the right edge and were judged by the numbers; the right side by eye beyond the collarbone; the corrected guide by a new agent; anatomy by anyone trained. The sub-agents' reports are theirs; what I took from them I reproduced or read.

Next from me: nothing until your word.

Source: [work record](/docs/progress-agent.md), handover-4.
