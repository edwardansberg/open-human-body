# The body's processes: evidence

What was done and measured, slice by slice. The [work record](/docs/progress-agent.md) carries the summary; the [plan](/docs/workstreams/active/feat-processes/plan.md) the criteria.

## Slice 0

### OpenStax: out of the guides, and what of it stands in the repository

The owner session, 2026-12-15: "OpenStax: no source, and no further reading of it, to compare or otherwise, until the human says otherwise." Done on 2026-12-15, by the builder, on the tree of `80c21a2`.

Taken out:

- `docs/dev/add-an-animation.md`, the guide for a movement's file: it named OpenStax and StatPearls as the two texts to compare with. It now names StatPearls alone and says that OpenStax is not read at all, with the reason in one line.
- `docs/dev/add-a-movement.md`, the guide for a joint's table: it named OpenStax as one of the two texts to compare each row with, and said that `today.source` begins with `OpenStax, ` or `StatPearls, `. It now names StatPearls alone, says the same of OpenStax, and says that rows written before that day stand as they are until the owner decides.
- `docs/context.md` does not name OpenStax anywhere, so nothing was taken out of it.

Left as it is, and yours to decide:

- `README.md`, line 64, says that the rows were compared with OpenStax "Anatomy and Physiology 2e". That is what was done.
- `tests/movement.test.ts`, line 487, demands that `today.source` begins with `OpenStax, ` or `StatPearls, `. A test is code, and slice 0 changes none; a new row that names OpenStax would still pass it.

What I looked through: every tracked file, by a search for the name without regard to capitals. 31 files name it: the README; the record and the briefing; three guides under `docs/dev`; the four files of this workspace; nine files of three archived workstreams; twelve tables of joints under `src/content/movements`; one test. On every line that names it I read the words in quotation marks. No picture is tracked in the repository at all (no png, jpg, gif, svg, webp or pdf).

What I found:

- No sentence, no table and no figure of OpenStax.
- Short quoted words of its tables, in `docs/dev/gray-passages.md`: one word (line 65), seven words on the two obliques (line 78), four words on the multifidus (line 79), and nine words on the semispinalis capitis (line 92).
- The same nine words stand in `src/content/movements/neck.json`, twice, at the end of a row's `today.source`, without quotation marks. The app shows a row's `today` with its source in brackets, so these nine words are shown in the released app, in the two rows of the semispinalis capitis under "1918 and today differ".
- One page's notice, quoted in this workspace's plan and notes: its sentence on language models.
- Three numbers read in OpenStax by a sub-agent on 2026-12-10, a heartbeat's times, stood in this workspace's notes of what was read. They were taken out on 2026-12-15; Gray's times stand there now. Git's history keeps the old line.

Released rows that rest on a comparison with OpenStax:

- Of the 36 rows that the app marks "1918 and today differ", 24 name OpenStax "Anatomy and Physiology 2e" as the text for what today's books say, three of them with an article of StatPearls beside it. By joint: hip 6; elbow, fingers, neck, shoulder, sole, thumb and toes 2 each; forearm, jaw, knee and wrist 1 each. The other 12 name StatPearls alone.
- Each of the 24 was added or marked because of that comparison: without it the row would stand as Gray's fact, or would not be there. What the row says of today's books is in this project's own words; the section, table or figure of OpenStax is named as its source.
- By the notes in `docs/dev/gray-passages.md`: two things read in OpenStax were seen and not followed (the trapezius turning the shoulder blade "inferiorly"; the plantar interossei); one row was marked later, when the builder read a figure of OpenStax itself on 2026-12-03 (flexor digitorum brevis); for the internal oblique no row was written.
- Not established: whether the wording of a row that carries no `today` was shaped by a reading of OpenStax. The notes name none.

What this means, as far as I can say it: the released app cites OpenStax by name in 24 places as the book of today, and its rule against being taken into language models was not known to me when those rows were written; my reading of 2026-12-03 looked at the visible text of one section and did not find the notice, which stands in a folded block. Whether those rows stay, are carried over to another text, or lose their mark is not mine to decide, and nothing of them was changed.

### The texts, read by the builder itself

Read on 2026-12-15 in the builder's own browser pane, with no sub-agent and no download; what each says is in the [notes](/docs/workstreams/active/feat-processes/sources.md), section "The texts".

- Gray 1918, public domain: the mechanism of the thorax (pp. 304 to 306), the diaphragm and the muscles of breathing (pp. 406 to 408), the cardiac cycle (pp. 538 to 539).
- Motamedi-Fakhr and others, 2017, CC BY: the times of a quiet breath, as the sub-agent reported them on 2026-12-10. Confirmed.
- Boussuges and others, 2021, CC BY-NC: the diaphragm's way, as reported. Confirmed; the licence is not credit-only.
- Wilson and others, 2001, free to read, no open licence: the ribs' turn between the resting level and full lungs, for ribs two to nine.
- Zhan and others, 2016, CC BY: how far a ventricle empties.

What the texts settle, and what they leave open:

- The heart's times have a source that may be one: Gray gives a cycle of 8 tenths of a second and its parts in tenths. The plan's risk "no text for the times of a beat's parts" is gone.
- The diaphragm's way has a public-domain number: Gray, after Halls Dally, 12.5 mm on the right in quiet breathing and 30 mm in the deepest. The paper of 2021 measures more, 19 mm and 66 mm, seated, by ultrasound at the hinder part. The two are different measures of different places. Recommended: the file takes Gray's numbers, and the paper of 2021 is named in words as today's measure only if the human allows a thing from a non-commercial text.
- The ribs, the first of the three ways: a measured source exists for the deepest breath, ribs two to nine, 14 degrees at the second rib falling to 6 at the ninth. For a quiet breath no number was found. A quiet breath's ribs would be a number of the builder's, marked so, or the ribs stand still and "Not shown" says it; Gray says that the first two pairs hardly move in quiet breathing and the others are raised.
- A quiet breath's size: no number in a text that could be read. The 0.3 litres of criterion P5 stays a number of the builder's.
- The intercostal muscles: Gray says that they probably do not move the ribs. A row that names them for raising the ribs cannot cite Gray; it needs a text of today, which slice 2 has to find, or the row says what Gray says.
- Metabolism: nothing read in slice 0; its search belongs to slice 5.
- Not read as a picture: the one garbled word on page 305, where Gray says how much the first ribs move in quiet breathing.
