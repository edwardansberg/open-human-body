The second part of "Movement, second part" is ready for your checks, saved and uploaded: fingers and toes bend and spread, the thumb and the big toe move by themselves, the sole turns in and out, and a bent knee can be turned. An independent review found four faults, and all four are fixed; the trial of the guide for other agents built the knee's turn and showed that the guide alone was not enough, which is corrected and not tried a second time. The checks passed on the development machine. What I ask of you: your checks of this part, and then, with the first part, the human's look and acceptance, or what to change.

What a person gets, beyond the first part:

- Joints "Fingers", "Thumb", "Toes", "Big toe" and "Sole" on each side, and a second slider at the knee, "Medial rotation and lateral rotation". The app now has seventeen joints and thirty-two pairs of movements.
- The four fingers of a hand move together, and so do the four small toes. The knee turns only as far as it is bent: nothing when straight, 10 degrees inwards and 20 outwards from a right angle on. A note under the slider says how far it goes now.
- Every joint that is away from rest stays marked, and the list has a heading "Held: ..." for each.
- Four rows hold only while another joint stands so ("when the fingers are bent"). While that is not so, the row says it and is not marked.
- On a narrow window (375 pixels) the sliders stand under the body.
- The eight colours of the marks have eight different brightnesses.
- The muscles under the tongue keep to the jaw and to the hyoid bone when the mouth opens. Skin and fasciae are drawn out at shoulder and hip, where they were cut before.
- 69 new rows with their passages in Gray. Twelve of them are marked "1918 and today differ"; the app has thirty-six such rows in all.

Addresses, each opened as a new page in my browser on 2026-12-04, after the fixes. Start the branch and open:

- `#layers=skeleton,muscles&view=0.5,0.84,0.5,0.27,0.79,0.12&move=left-thumb.flexion:40,left-fingers.flexion:76` (the left hand as a fist)
- `#layers=skeleton,skin&view=-0.1,0.3,0.9,-0.1,0.06,0.05&move=right-sole.inversion:30,right-big-toe.flexion:-30` (the right sole turned in, the big toe lifted)
- `#layers=skeleton,muscles&view=0.9,0.6,0.5,0.1,0.45,-0.1&move=left-knee.flexion:90,left-knee.medial_rotation:-20` (the left knee bent and the shin turned outwards; then drag the bending slider back and watch the other one)
- `#layers=skeleton,muscles&view=0,1.0,2.6,0,0.9,0.1&move=right-knee.flexion:60,left-elbow.flexion:90` (two joints marked together)
- `#layers=skeleton,muscles&view=0.5,0.84,0.5,0.27,0.79,0.12&move=left-fingers.flexion:40,left-wrist.flexion:40` (a row whose condition is met; set the fingers to rest and it is not)
- `#layers=skin&view=0.3,1.25,1.5,0.1,1.2,0&move=left-shoulder.abduction:90,left-hip.flexion:90` (skin at shoulder and hip; the Move mode shows bones and muscles too, switch them off under "Layers" to see the skin alone)
- `#layers=skeleton,muscles&view=0.5,0.84,0.5,0.27,0.79,0.12&move=left-thumb.flexion:40` (the fault that was fixed: the short bender of the thumb is marked in the left hand)

The trial. A sub-agent got `docs/dev/add-a-movement.md` as its only instructions and added the turn of the bent knee, with ten rows from Gray, p. 347, and tests. It reported that the guide did not carry it: the guide had no kind of axis for a turn around a limb's own length and no way to let a movement go only while the joint is bent. It read the code and wrote both. It named about twenty places where the guide was missing or unclear, and the guide has them now. It could not look at the app or at a page of the book; I looked at the turn in my browser afterwards and read its four sentences of Gray in the Internet Archive's text.

The review. A second sub-agent, with a brief and no other context, reviewed slices 4 and 5. I reproduced or read each finding before I changed anything.

- The left hand's short bender of the thumb lay in the right hand, so bending the left thumb marked a muscle of the right hand. The cause is in the first goal's data: two shapes of the source are in each other's place. The build corrects it now. This gives the parts of the model a new revision.
- A row whose condition was not met said "it is not marked" while another movement marked the same muscle. It now says that this row does not mark it, and for which movement the view shows it.
- The nerve to one of the muscles under the tongue had stopped going with the jaw. It goes with it again.
- A page for script writers listed eight of the seventeen joints.
- Two small muscle groups of the hand were listed as working and as giving way in one movement. Now as working only.
- The reviewer found right: every slider, on all 3,021 parts, comes back to rest exactly, in any order; left and right mirror each other; the quoted words of Gray on 14 pages.

Numbers, the longest edge of the skin against its rest length, left and right: arm raised sideways 7.8 and 8.1 (20.2 before); hip bent 9.0 and 10.0 (11.7 before). The right side is new: the review measured it, and a test holds both sides now.

What is not as it should be, and stays so in this part:

- Under an arm raised to the side a fold of skin still hangs from the chest to the forearm.
- When the big toe moves without the small toes, a sheet of skin is drawn out between it and the second toe.
- In the knee's turn the kneecap goes with the shin and leaves its groove by about a centimetre.
- The hyoid bone stays in its place when the mouth opens; in a body it moves.
- A single finger or toe cannot be moved, and the thumb cannot be set against the fingers. The app's own list says so.
- On a narrow window the legend covers the feet a little, and the panel of a selected part is hidden while the Move mode is on.

Open, for you or for someone trained:

- OpenStax's table of the foot says that the plantar interossei spread the toes. I read this as a slip of that table, because the same row has them end on the side for drawing the toes together, and left the row as Gray has it, unmarked.
- Three more pairs of parts may lie left for right in the source, by one to two centimetres: the middle pharyngeal constrictor, the ascending lumbar vein and the brachium of the superior colliculus. I did not change them; no movement names them.
- From the first part: the internal oblique's row; Plate V of 38 CFR 4.71a; rows that no book of today was found to speak of.
- Set by eye, without a source: 15 of the 16 limits of fingers and toes, both of the sole, both of the knee's turn. Thirty degrees on a slider as "bent" is the app's own reading.
- Pull request 10 is a draft onto the first part's branch, so that its page shows this part alone.
- The sub-agents' three working folders under `.claude/worktrees` are still there; I deleted nothing.

Checked: `npm run check` (217 tests) and `npm run smoke` on the development machine at `e554fef`; the host's three runs (Linux, Windows, macOS) read by me as passed at `d992969`, before the trial and the fixes. Not verified: the corrected guide by a new agent; the kneecap's place by measurement; the right knee by eye; whether shapes pass through one another; anatomy by anyone trained; a phone. The two sub-agents' reports are theirs; what I took from them I reproduced or read.

Next from me: nothing until your word.

Source: [work record](/docs/progress-agent.md), handover-2.
