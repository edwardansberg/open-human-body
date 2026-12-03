Both halves of "Movement, second part" are handed over, with the repair that the human's look at the collarbone asked for, saved and uploaded at `b8a1fa5` and the commit of this briefing, pull request 10. The human's finding is reproduced: no direction was blocked; in a window 380 pixels wide the lowered shoulder crossed 2 pixels and the shoulder drawn forwards ran towards the viewer. Now the view goes to a movement that could not be seen. What I ask of you: your checks of the second half and of the repair, the human's second look, and then acceptance or what to change.

The finding and its cause.

- The human, 2026-12-03, with the sliders, in the app's browser pane: "collarborne may be moved up but not down, back but not front."
- At 380 by 719 the body is about 170 pixels tall. From rest to the end of each movement the outer end of the collarbone crossed: raising 7 pixels, lowering 2, drawing forwards 3 (0.40 of its way across the screen, the rest towards the viewer), drawing back 4 (0.67 across). The order of these numbers is the human's sentence.
- On the first half's branch, which the human saw, the panel with the sliders also lay over the body. On this branch the sliders stand under the view (slice 5).

What I chose, the smallest change I found that meets the requirement.

- When a slider is moved by hand and its movement would cross under 10 pixels, or lie less than 0.6 across the screen, the view flies to the joint: from the front or from the joint's own side, whichever shows the movement, and as near as the smaller movement of the pair needs. A view that already shows the movement stays where it is.
- "Show" beside every slider goes to that view at any time. "Reset view" brings the whole body back.
- Scripts, links and drags never move the view.
- A drag is as it was, with one addition: seen from the side of two of its movements at once, a joint follows the pointer in both. The collarbone from the side of the body goes forwards and back with a drag across and up and down with a drag upwards; the shoulder from above likewise.
- The ranges are unchanged. I read no new source.

After the repair, at 380 by 719, in the view the app goes to: lowering the shoulder 15 pixels, raising it 44, drawing it forwards 20, drawing it back 15.

To see it: start the branch, make the window 380 pixels wide, choose "Move", the joint "Collarbone", and move both sliders both ways. Then the jaw and the neck's bending, which go to the side.

How each pair of movements is reached while the body is seen from the front (the left side and the middle; the right side is the same by test).

- By a drag from the front, 13: elbow bending; wrist to the sides; knee bending; ankle; shoulder to the side; hip to the side; collarbone up and down; fingers bending; thumb bending; small toes bending; big toe bending; jaw; neck bending to the side.
- By a drag from another side, 7: wrist bending, shoulder forwards and back, hip bending, neck bending forwards and back, all from the joint's side; collarbone forwards and back, from its side or from above; thumb spreading; big toe spreading, from above or below.
- By slider alone, 12: the turning of forearm, shoulder, hip, bent knee, trunk and neck; shoulder blade; sole; fingers spreading; small toes spreading; trunk bending forwards and to the side.

Window sizes in which I tried the result, by real drags of the sliders with the mouse: 380 by 719, 768 by 1024 and 1280 by 800 (both sliders of the left collarbone at each; at 380 also the right collarbone with "Show", the jaw and the neck). All 60 movements of the left side and the middle that have a range at rest, by a script at 380 by 719: 43 could not be seen from the front with the whole body in the view; in the view the app goes to, 57 cross 10 pixels or more.

What is not as it should be after the repair.

- Three movements stay under 10 pixels at 380 also from near: straightening the knee (1 degree in this model), drawing the small toes together (5 pixels), drawing the big toe to the others (8 pixels).
- The view moves by itself and there is no switch for it.
- From the front a drag still makes 13 of 32 pairs.
- The measure knows nothing of what hides what: a knee bent while seen from the front counts as seen, though the shin goes behind the thigh.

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

Checked: `npm run check` (231 tests) and `npm run smoke` on the development machine at `b8a1fa5`. The host's three runs I read as passed at `d992969`; for later commits I have not read them. Not verified: a phone; the browser pane on screen, which was hidden while I worked, so some pictures came cut at the right edge and were judged by the numbers; the right side by eye beyond the collarbone; the corrected guide by a new agent; anatomy by anyone trained. The sub-agents' reports are theirs; what I took from them I reproduced or read.

Next from me: nothing until your word.

Source: [work record](/docs/progress-agent.md), handover-3.
