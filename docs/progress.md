The first part of "Movement, second part" is ready for your look, saved and uploaded as `8c78c87`: muscles between trunk and limb no longer tear, the arm rises above the shoulder, and the trunk and the neck bend and turn. An independent review found one fault, which is fixed and tested; the checks passed on the development machine, and the host's run for this last commit is not read yet. What I ask of you is acceptance of this part, or what to change.

What a person gets, beyond version 0.4.0:

- Joints "Collarbone" and "Shoulder blade" on each side, "Trunk" and "Neck" in the middle. With the shoulder at 90 degrees and the blade at 60, the elbow stands 23 cm above the shoulder.
- Muscles that run from the trunk to a limb are drawn as bands and stay whole.
- 85 new rows with their passages in Gray: 20 for collarbone and blade, 21 for the trunk, 44 for the neck. Four are marked "1918 and today differ".
- Before a joint's first move, which takes up to some seconds, the screen says "Working".

Addresses, each tried in my browser. Start the branch and open:

- `#layers=skeleton,muscles&view=1.6,1.2,0.4,0,1.1,0.1&move=trunk.flexion:60` (the trunk, from the side)
- `#layers=skeleton,muscles&view=0,1.6,1.1,0,1.55,0.05&move=neck.rotation:60` (the head turned left, the right side's muscles marked)
- `#layers=skeleton,muscles&view=0.15,1.45,-1,0.1,1.38,0.05&move=left-shoulder.abduction:90,left-scapula.upward_rotation:60` (the left arm above the shoulder, from behind)
- `#layers=skeleton,muscles&view=-0.15,1.45,-1,-0.1,1.38,0.05&move=right-shoulder.abduction:90,right-scapula.upward_rotation:60` (the right arm)
- `#layers=skeleton,muscles,skin&view=1.8,1.3,0.9,0,1.15,0.1&move=trunk.flexion:70,neck.flexion:-30,left-shoulder.flexion:90,left-elbow.flexion:60` (four joints together, with the skin)

To see the sign: open the app with the skin on, choose "Trunk" and move a slider for the first time. To try the fault that was fixed: turn the trunk and an elbow, then press "Rest position".

The review. A sub-agent with a brief and no other context reviewed the commit of slice 3 against the start of the branch.

- The fault: with the spine and any other joint turned, "Rest position" and switching the mode off left the trunk and the head bent, up to 59 cm from rest. Fixed; a test holds it in four poses; in my browser every point of 1,144 parts came back.
- The tests did not hold the directions that the guide states. They do now, for every slider of trunk and neck, both ways.
- The first pull on the skin of the chest waited a second. Now 5 ms.
- The neck lacked the levator scapulae, which Gray has on page 435. Added, four rows. One quotation had lost a condition; completed.
- 24 quotations were found by the reviewer on their cited pages.

Numbers, the longest edge of a muscle against its rest length, left and right: arm raised sideways 4.6 and 4.8 (22.0 before); hip bent 4.7 and 4.1 (19.2 before); blade turned 4.8 and 5.0; trunk forwards 3.1; head turned 4.1.

What is not as it should be, and stays so in this part:

- The blade's lower corner stands some centimetres off the ribs at the end of its turn.
- The pelvis stands still, so the back is rounder than a real one when the trunk bends far.
- The arms do not hang by their weight: with the trunk bent 30 degrees to one side, the hand passes into the thigh. Found by the review; named in the README and the help.
- The flesh on the hip bone slides on it by up to 19 mm.
- The floor of the mouth is drawn out when the head turns far.
- A step of the trunk takes 0.12 s, which you accepted for this part. Computing the bend on the graphics card is an open point for later.

Open in the tables:

- The internal oblique in turning the trunk is left out, as you said, until a text of today has been read.
- The reviewer doubts, from memory and without a source, that books of today turn the head to the same side with the semispinalis capitis, which I mark as differing on OpenStax alone. Your sample may settle it.
- Plate V of 38 CFR 4.71a is a drawing and was not read. Rows that no book of today was found to speak of are listed in the verification.

Checked: `npm run check` (188 tests) and `npm run smoke` on the development machine at `8c78c87`; Linux, Windows and macOS on the host at `e9b7818`, the commit before the review's fixes. Not verified: the host's run for `8c78c87`; whether meshes pass through one another; skin and organs by measurement; anatomy by anyone trained. The review's report is the reviewer's; I reproduced or read each finding before acting on it.

Next from me, without waiting: slice 4, fingers and toes, on a branch of its own that begins at `8c78c87`.

Source: [work record](/docs/progress-agent.md), handover-1.
