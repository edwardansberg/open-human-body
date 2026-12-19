# Goal 15, plan-1: the 24 OpenStax rows carried over to StatPearls

Written 2026-12-19 by the builder, on `04d2ded`, after reading the StatPearls articles through Europe PMC's REST API. One reader checked it against the code and found no wrong claim. It named a README test the plan had missed, and two points for the handover and the app check; all three are written in below. Not yet approved.

## The outcome

No row of `src/content/movements/` names OpenStax any more (TD-006).
- 20 rows keep their place and their "1918 and today differ" mark. Each now names the StatPearls article that says the same.
- 2 rows lose their mark: StatPearls has these muscles do what Gray says.
- 2 rows lose their place: Gray does not name these parts, and no article that may be read says they do the movement.
- The app marks 32 rows "1918 and today differ" instead of 36. It has 9 rows whose source reads "does not name it for this movement" instead of 11.
- The README, the test, the movement guide, the handbook and the debt register say so.

At the close the version is 0.16.0, never 1.0. No other row changes, and OpenStax stays unread.

## How the articles were read

- The route: Europe PMC's REST API, which its terms name for automated reading ([terms](terms.md)), in the builder's own browser pane.
  - Its search, to find an article and its record.
  - Its `/{PMID}/bookXML` address, to read one article's text.
  - One article at a time, 2026-12-19.
  - No script outside the page, no fetch tool, no download, no copy kept.
- No check for robots and no refusal came up.
  - Two articles answered with a server error (500): Lateral Ankle Instability and Acute Ankle Sprain. So did a first address that gave an NBK number instead of a record's PMID.
  - Each was left alone, not tried again.
- The builder's notes are in its own words and lie outside the repository. The facts below are in the project's words, and nothing is quoted.
- Every article read is under the CC BY-NC-ND 4.0 licence. So the rows name each article and say in the project's words what it says, as the other twelve StatPearls rows do.

## The form of `today.source`

`StatPearls, "<title>", NBK<number>, updated <date>, via Europe PMC`. Where a row rests on two articles, the two are joined by "; ". The date is the article's last update, as its record gives it.

The twelve rows that already name StatPearls alone stay as they are, as the scope says. Question 3 below asks whether they should take the new form.

## Row by row

The number before each row is its place in the test's list. "Says" is the row's `today.says`. Unless the row says otherwise, it stays word for word.

### Keep the row and the mark, with the new source (19 rows)

1. Elbow extension, extensors of the wrist; and 2, extensor digitorum and extensor digiti minimi.
   - Source: "Anatomy, Shoulder and Upper Limb, Elbow Joint", NBK532948, updated 2025-12-09.
   - It says: the triceps straightens the elbow, with a small share from the anconeus. Most muscles that arise near the elbow add little to its movement and work the wrist, hand and fingers. Says: same.
3. Fingers flexion, abductor digiti minimi; and 4, fingers abduction, flexor digiti minimi brevis.
   - Source: "Anatomy, Shoulder and Upper Limb, Hand Hypothenar Eminence", NBK546622, updated 2023-11-17.
   - It says: the abductor moves the little finger away from the hand, and the short flexor bends it at the knuckle. Says: same.
5. Forearm supination, extensors of the thumb.
   - Source: "Anatomy, Shoulder and Upper Limb, Hand Extensor Pollicis Longus Muscle", NBK544294, updated 2026-05-13; and "Anatomy, Shoulder and Upper Limb, Biceps Muscle", NBK519538, updated 2024-01-30.
   - The first article names the supinator for supination and the two thumb extensors for straightening the thumb. The second names the biceps the strongest supinator. Says: same.
6. Hip flexion, tensor fasciae latae; and 9, hip abduction, tensor fasciae latae.
   - Source: "Anatomy, Bony Pelvis and Lower Limb: Tensor Fasciae Latae Muscle", NBK499870, updated 2023-08-17.
   - It says the muscle helps the rectus femoris lift the thigh, and that it moves the thigh sideways and turns it inwards with the glutei medius and minimus. Says: same.
7. Hip extension, pubofemoral ligament; and 8, ischiofemoral ligament.
   - Source: "Anatomy, Bony Pelvis and Lower Limb, Hip Joint", NBK470555, updated 2023-07-25.
   - It says: the capsule is tight in extension and slack in flexion. The pubofemoral ligament checks too much abduction and extension, and the ischiofemoral too much extension. Says: same.
10. Hip abduction, sartorius.
    - Source: the Hip Joint article above, which has the glutei medius and minimus move the thigh sideways, helped by the tensor fasciae latae and the sartorius. Says: same.
    - The sartorius article ("Thigh Sartorius Muscle", NBK532889) names flexion and outward rotation at the hip and no abduction. The row cites the joint's article, not the muscle's.
11. Hip medial rotation, iliacus and psoas major.
    - Source: "Anatomy, Bony Pelvis and Lower Limb: Iliopsoas Muscle", NBK531508, updated 2026-06-08.
    - It says: the main flexor of the thigh, which adds to adduction and to turning it outwards; turning inwards is not named. The Hip Joint article does not list the two among the muscles that turn the thigh inwards either.
    - Says: "... for lifting the thigh and for turning it outwards, not for turning it inwards."
12. Jaw opening, lateral pterygoid.
    - Source: "Anatomy, Head and Neck, Lateral Pterygoid Muscle", NBK549799, updated 2024-09-10.
    - It says: it draws the jaw forward and lowers it, and opens the mouth with the digastric and mylohyoid. Says: same.
13. Knee flexion, posterior cruciate ligament.
    - Source: "Anatomy, Bony Pelvis and Lower Limb: Knee Posterior Cruciate Ligament", NBK535416, updated 2023-07-30. Three knee rows already cite this article.
    - It says: in general lax in the straight knee and taut in the bent one. Says: same.
16. Shoulder adduction, subscapularis.
    - Source: "Anatomy, Shoulder and Upper Limb, Glenohumeral Joint", NBK537018, updated 2025-03-03.
    - It names the subscapularis among the inward rotators, and the latissimus dorsi, teres major and pectoralis major for adduction. Says: same.
    - The current "Anatomy, Rotator Cuff" (NBK441844) says the same. The "Subscapularis Muscle" article is marked Archived and is not used.
20. Thumb flexion, adductor pollicis.
    - Source: "Anatomy, Shoulder and Upper Limb, Hand Adductor Pollicis", NBK526059, updated 2023-08-08, alone. OpenStax is struck from the source.
    - It says: its main work is to adduct the thumb. Says: same.
21. Thumb adduction, flexor pollicis brevis.
    - Source: "Anatomy, Shoulder and Upper Limb, Hand Intrinsic Muscles", NBK539810, updated 2025-07-26, alone.
    - It says: the short flexor bends the thumb, and it names the adductor for adduction. Says: same.
22. Toes adduction, flexor digitorum brevis; and 23, adductor hallucis, transverse head.
    - Source: "Anatomy, Bony Pelvis and Lower Limb, Foot Muscles", NBK539705, updated 2025-12-09, alone.
    - It says: the short flexor bends the second to fifth toes, and both heads of the adductor hallucis draw the big toe in. Says: same.
24. Wrist abduction, extensors of the thumb.
    - Source: "Anatomy, Shoulder and Upper Limb, Wrist Joint", NBK534779, updated 2023-09-04; and the Extensor Pollicis Longus article above.
    - The wrist's article names the abductor pollicis longus, flexor carpi radialis and the two radial extensors for abduction, and not the two thumb extensors. The second article names those for the thumb. Says: same.

### Keep the row and its mark, said again (1 row)

18. Sole inversion, ligaments on the outer side of the ankle.
    - Source: "Calcaneofibular Ligament Injury", NBK557378, updated 2026-03-21.
    - It says: the calcaneofibular ligament resists turning the sole inwards, and most ankle injuries hurt the outer ligaments after the foot turns in.
    - Neither this article nor "Anatomy, Bony Pelvis and Lower Limb: Ankle Joint" (NBK545158) says in words what the two talofibular ligaments limit.
    - Recommended (question 1): the row keeps only the calcaneofibular ligament.
      - It is renamed "calcaneofibular ligament", with `does` "the band from the outer ankle bone down to the heel bone".
      - Says: "A text of today says that the calcaneofibular ligament resists turning the sole inwards ...". Gray's half stays.
      - The `notMarked` line on the two bands to the talus says that they do not change their length in this drawing and are not marked.
    - Otherwise the three stay, and the says names the calcaneofibular ligament alone.

### Lose the mark: StatPearls agrees with Gray (2 rows)

14. Neck left rotation, right semispinalis capitis; and 15, neck right rotation, left semispinalis capitis.
    - "Anatomy, Head and Neck, Neck Movements", NBK557555, updated 2023-11-09, has one semispinalis capitis turn the head and spine to the other side. Gray has the same.
    - The rows lose `today` and show the muscle at work, as Gray has it. The movement guide adds `today` only where the two disagree.
    - The spine test that expects "differs" for the right one expects "works".
    - The back's article ("Anatomy, Back, Muscles") gives the semispinalis no action.

### Lose the place: Gray does not name it, and no article read does (2 rows)

17. Shoulder lateral rotation, deltoid, hinder fibres.
    - "Deltoid Muscle" (NBK537056) names no turn for any part of the deltoid. "Glenohumeral Joint" and "Teres Minor Muscle" (NBK513324) name the infraspinatus and teres minor for turning the arm outwards, and the deltoid's front part for turning it inwards.
    - The row goes. The shoulder's lateral rotation is then Gray's two muscles.
19. Sole eversion, deltoid ligament.
    - The Ankle Joint article says only that a stress test turns the heel outwards to look for an injury of the deltoid ligament. "Recurrent Ankle Sprain" gives a test, no limit. Two other ankle articles answered with a server error.
    - No article says in words that the ligament limits the movement. The row goes.
    - The eversion's `notMarked` gains one line: Gray names no ligament for this movement, and the text of today read for it does not say in words which one limits it.
    - If the owner counts the test as saying the same, the row can stay with that test in its says (question 2).

## What else changes

- `tests/movement.test.ts`:
  - The TD-006 test becomes "names OpenStax in no row" and expects none.
  - The list of differing rows loses rows 14, 15, 17 and 19 and holds 32.
  - With question 1's recommendation, row 18 is listed as "sole inversion: calcaneofibular ligament".
  - The count of rows that Gray does not name goes from 11 to 9.
  - The source rule accepts `StatPearls, ` only.
- `tests/spine.test.ts`: the right semispinalis capitis works in turning the head to the left, and the comment says Gray and StatPearls agree. A new expectation: the left one gives way, and the mirror holds in turning to the right.
- `tests/docs.test.ts` reads the README's count by the words "; <number> were found to differ". The new README sentence keeps that form, "; thirty-two were found to differ".
- README, "Moving the body":
  - "thirty-six" becomes "thirty-two", in the same form.
  - The sentence on the comparison says the rows were compared with a textbook of today, and that the rows marked as differing name StatPearls, read through Europe PMC. OpenStax is no longer named there.
  - Anything else in the README that names a count of these rows changes with it.
- `docs/dev/add-a-movement.md`: the sentence on older OpenStax rows goes, and the form of `today.source` above is written in.
- `docs/dev/handbook.md`, Texts: OpenStax stays forbidden, and its line says that no row names it since 0.16.0.
- `docs/dev/gray-passages.md`: under each passage of the 24 rows, one dated line says what StatPearls said and where. The earlier dated notes that name OpenStax stay as the record of what was read then.
- `docs/techdebt.md`: TD-006 is resolved at the close. Its resolution says that dated notes in `gray-passages.md` still name OpenStax for agreements and for rows not marked, as the record of goals 4 and 5. `docs/roadmap.md`: item 15. `docs/field-notes.md`: one note. Version 0.16.0.

## Checks and evidence

- `npm run check` and `npm run smoke` pass.
- A search of `src/` for "OpenStax" finds nothing.
- In the app at 1280 by 800 and at 380 by 719, Move shows the changed rows:
  - neck rotation both ways;
  - the shoulder turned outwards;
  - the sole turned in and out;
  - once the semispinalis rows work, the panel shows their change of length; if the model lengthens a working one, the panel says it runs against its role, and the evidence names it;
  - hip extension;
  - the thumb bent.
  - Pictures go in the evidence.
- The handover names what was not compared: row 19's two ankle articles that answered with a server error. It also says that for row 10 the sartorius article and the Hip Joint article disagree, and the row follows the joint's article.
- One reader who has not seen this plan checks the changed rows against this plan and the counts against the code. The reader does not read the articles: the owner's terms have the builder read them.
- The release follows the release playbook, from main, at the owner's word.

## Assumptions

- Europe PMC's book text is StatPearls' own, as the owner's decision says. Each record gives StatPearls Publishing as the publisher and an NBK number.
- An article updated after this reading may say otherwise. The date in each source says which text was read.

## Questions for the owner session

1. Row 18: keep only the calcaneofibular ligament (recommended), or keep all three with a says that names one?
2. Row 19: let it go (recommended), or keep it on the stress test?
3. Should the twelve older StatPearls rows take the new form, with NBK number, date and "via Europe PMC"? Recommended: not in this goal, since the scope excludes them. A later goal would read the twelve articles again first.

## Slices after approval

1. The 24 rows, the two tests, `notMarked`: one commit, checks run.
2. README, movement guide, handbook, gray-passages: one commit.
3. Look at the app, take the pictures, have the reader check, fix what it finds. Then the briefing and the owner's acceptance.
4. The close: version 0.16.0, TD-006, roadmap, field note, archive; ready and merge on the owner's word; then the release.
