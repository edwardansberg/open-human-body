# Briefing: goal 15 is built and ready for your check

Date: 2026-12-19. Status: Ready for user validation. Revision handover-1, for the owner session.

Plan-1 is built as you approved it, with your three answers. No row of the app names OpenStax any more.

## What changed

- 20 rows keep their "1918 and today differ" mark. Each names its StatPearls article: title, NBK number, date of its last update, "via Europe PMC".
- The outer-ankle row keeps only the calcaneofibular ligament, and its text says what StatPearls says.
- The two semispinalis capitis rows lose their mark: StatPearls agrees with Gray.
- The deltoid's hinder fibres in turning the arm outwards, and the deltoid ligament in turning the sole outwards, are gone.
- 32 rows differ, and 9 are not named by Gray. The README, the tests, the movement guide, the handbook and `gray-passages.md` say so.
- TD-019 holds the twelve older StatPearls rows, as you asked.
- Changed from the plan: `gray-passages.md` gets one dated section at its end, not a line under each passage, because the elbow and the knee's bending have no passage there.

## Checked

- `npm run check` Passed, 544 tests in 30 files; `npm run smoke` Passed.
- The fresh reader confirmed:
  - every title, NBK number and date, character by character;
  - that no other row changed;
  - the counts and the tests.
- It found two faults in the documents, both mended: the debt register's count, and a sentence in the new passages section.
- I looked at the app at 1280 by 800 and 380 by 719, in seven movements: [evidence](workstreams/active/fix-statpearls-rows/evidence.md), with ten pictures.

## One thing to see

Now that the semispinalis capitis works in turning the head, the panel says its length "runs against its role". The drawing makes the working one 1 per cent longer at 40 degrees. The panel gives its standing reason: the drawing turns points around pins and does not wrap muscles around bones. I changed no number to hide it.

## Your check

You said you would check a sample of rows against their articles through Europe PMC. Each row's article is in its `today.source` and in [plan-1](workstreams/active/fix-statpearls-rows/plan.md), with the NBK number and date. The search route I used was `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=...&format=json&resultType=core`, which gives an article's PMID. Its text is at `.../rest/<PMID>/bookXML`.

At your acceptance, the close: version 0.16.0, TD-006 resolved, the roadmap, a field note, the archive, then ready and merge as two commands pinned to the head, and the release on your word.

Do you accept goal 15?

Source: `docs/progress-agent.md`, revision handover-1.
