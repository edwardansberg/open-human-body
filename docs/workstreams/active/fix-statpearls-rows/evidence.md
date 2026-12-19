# Goal 15: evidence

Written 2026-12-19 by the builder, for the owner session's acceptance.

## What was built

- `229dc17`, slice 1: the 24 rows as [plan-1](plan.md) says, with the owner session's three answers. The two tests and the README count changed with them.
- `a918f3d`, slice 2: the movement guide, the handbook, a dated section in `docs/dev/gray-passages.md`, and TD-019.
- Deviation from the plan: `gray-passages.md` gets one dated section at its end, row by row, instead of a line under each passage. The elbow and the knee's bending have no passage in that file for a line to sit under.

## Checks

- `npm run check`: Passed on `a918f3d`, 544 tests in 30 files. It includes the type check, the link check and the build.
- `npm run smoke`: Passed on `229dc17`. Slice 2 changed documents only.
- No file under `src/` names OpenStax. Every `today.source` begins with `StatPearls, `.
- 32 rows have `today.differs`, and 9 rows read "does not name it for this movement". The tests count both.

## The app, looked at

Looked at on 2026-12-19, on the dev server at `a918f3d`, in a headless Chrome at 1280 by 800 and at 380 by 719. Seven movements were shown with the left side's joint chosen:
- the head turned 40 degrees each way;
- the arm turned 45 degrees outwards;
- the sole turned 20 degrees in and 12 out;
- the thigh moved 15 degrees back;
- the thumb bent 40 degrees.

What the panel showed:
- The changed rows show their new text, ending in the article, its NBK number, its date and "via Europe PMC". Examples: the calcaneofibular ligament in turning the sole inwards; the pubofemoral and ischiofemoral ligaments in moving the thigh back; the adductor pollicis in bending the thumb.
- Turning the arm outwards lists no part of the deltoid. Turning the sole outwards lists no ligament, and the new note says why.
- Turning the head:
  - The semispinalis capitis of the other side works, and that of the same side gives way, as Gray and StatPearls have it.
  - The panel says the working one runs against its role. At 40 degrees to the left, the drawing makes the right one 1 per cent longer than at rest. At 40 to the right, the left one is as long as at rest and was getting longer.
  - The panel explains this with its standing words: the drawing turns every point around a pin and does not wrap muscles around bones. No number was changed to hide it.
- No page named OpenStax. The page logged no errors.
- At 380 by 719: in all four 380 pictures, looked at one by one, the changed rows read in full. Turning the arm outwards lists the infraspinatus and teres minor and no deltoid. The panel's width was not measured.
- A first set of 380 pictures had a blank lower half. My script had scrolled the whole page; the second set scrolls the panel only.

Pictures, in [pictures](pictures/):
- at 1280: `neck-left-1280.png`, `shoulder-out-1280.png`, `sole-in-1280.png`, `sole-out-1280.png`, `hip-back-1280.png`, `thumb-bent-1280.png`;
- at 380: `neck-left-380.png`, `neck-right-380.png`, `sole-in-380.png`, `shoulder-out-380.png`.

## Not compared, and where the articles part

- Turning the sole outwards: "Lateral Ankle Instability" and "Acute Ankle Sprain" answered with a server error and were not read. The row went on the owner session's answer 2.
- Moving the thigh sideways: "Thigh Sartorius Muscle" names no abduction for the sartorius, and "Hip Joint" names it as a helper. The row follows the joint's article, as the plan says.
- The twelve older StatPearls rows were not read again (TD-019).

## The fresh reader

On 2026-12-19, a reader told nothing of the work but the plan checked `229dc17` and `a918f3d` against the plan. It read no article, by the owner session's terms. It confirmed:
- every title, NBK number and date of the 24 rows, character by character;
- that no other row changed;
- the counts, 32 and 9, and that every `today.source` begins with `StatPearls, ` while twelve have no NBK number;
- the README, the three tests (69 passed) and the documents.

It found:
- the debt register's count of active items still at thirteen;
- the new section of `gray-passages.md` saying each article is in its row's `today.source`, which is not so for the four rows that lost their mark or their place.

Both are mended in the next commit. It also noted, as the plan intends, that TD-006's text and the handbook's "since version 0.16.0" wait for the close.
