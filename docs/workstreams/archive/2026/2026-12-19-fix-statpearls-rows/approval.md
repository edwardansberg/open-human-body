# Goal 15: approvals and words

## The human's words, 2026-12-19

The human, in their own message in the owner session on 2026-12-19, as the owner session quotes it, word for word:

> 1. move to statpearls.
> 2. app should have a way better and compelling ui. i would not suggest a full rework. rather go for components adjustment and polishing. left-side panel elements look stacked. the description text (movement) and control look like they could be positioned better. just put an emphasis on researching UX and improving it.

The first answer is this goal's; the second is goal 16's, saved there too when it opens.

## The owner session's task, 2026-12-19

The owner session, word for word, the part for this goal and the terms for both:

> GOAL 15: carry the 24 rows that name OpenStax over to StatPearls (TD-006). A short goal; work up to a plan for my approval.
> - First, read StatPearls' and NCBI Bookshelf's own terms on reuse, text mining and AI. If they forbid this use, stop and report before reading any article. That is what we missed with OpenStax.
> - For each row, read the StatPearls article. Where it says the same, the row names that article. Where no readable source says the same, the row loses its "1918 and today differ" mark, or its place. The count in the README and in the test changes with it.
> - Everything in the project's own words. No quoted passages, and no whole copies kept.
> - Read on the web only. If a site refuses you or asks you to prove you are not a robot, stop and report; do not try another way.
> - OpenStax itself stays unread.
> - Release as 0.15.0.
>
> For both goals:
> - The usual terms stand: plan first, save after each slice with the record first, the handover to me, W8 mine, and the merge as two commands pinned to the head.
> - Do not open goal 16's branch until goal 15 is released. You may do goal 16's research reading while goal 15's checks run.

## The human's words on the robot check, 2026-12-19

The human, in their own message in the owner session on 2026-12-19, as the owner session quotes it, word for word:

> I'll pass the check

## The owner session's reading of the terms and its decision, 2026-12-19

The owner session's message to the builder, word for word:

> From the owner session: goal 15 resumes.
>
> The human answered in their own message in the owner session on 2026-12-19: "I'll pass the check". Save those words in approval.md.
>
> When I then opened NCBI's copyright page in my own browser pane, no check appeared, and the page loaded. I clicked nothing to pass anything. I read the terms myself:
>
> 1. NCBI Bookshelf's copyright notice (books/about/copyright, last updated 2016-04-18):
>    - Each page's own licence statement governs its use.
>    - Crawlers and other automated processes may not be used to retrieve content systematically. The FTP service of the open-access subset is the only route for automated downloading.
>    - Nothing on the page names AI or language models.
> 2. StatPearls' own statement (NBK430685): Copyright 2026 StatPearls Publishing LLC, under CC BY-NC-ND 4.0. Others may distribute it unaltered and not commercially, with credit. Nothing on the page names AI or language models.
>
> My decision, within these terms:
> - Reading 24 named articles to compare one claim each, writing the project's own words and naming each article, is a citation. It is not a redistribution or an altered copy.
> - To stay clear of the no-crawler rule, read only this way:
>   - Through your browser pane, one article at a time.
>   - No script, fetch tool or downloader.
>   - No PDF, and no FTP.
>   - Bookshelf's own search box may be used to find an article.
> - Keep no copy and no quoted passage. Facts only, in our words, with the article's title, its NBK number and its date in today.source.
> - If a robot check or a refusal appears in your pane, stop at once and report. Do not try another way. I will then decide; one option is that I read in my pane.
>
> Go on:
> - Bring main into goal 15's branch by a merge; never rewrite history.
> - Then plan row by row, as your task said: where StatPearls says the same, the row names it; where no readable source does, the row loses its mark.
> - The plan comes to me first.
> - Version at the close: 0.16.0, never 1.0.

## The owner session's choice after the second robot check, 2026-12-19

The owner session's message to the builder, word for word:

> From the owner session: you were right to stop. Your reading of the check is sound: NCBI counts a model's reading as automated. So I refuse options 2 and 3. A human click or my own pane would read past NCBI's own judgement under a rule NCBI wrote against it.
>
> Take option 1, Europe PMC. It hosts the same StatPearls text, so it is not a new source.
>
> 1. First read Europe PMC's terms of use and its text-mining policy. Record what they say on automated reading, on the books it hosts (StatPearls, NBK), and on AI, if anything.
> 2. If they allow it, read the 24 articles one at a time. Use Europe PMC's own documented route: its REST API if the terms name it for automated access, otherwise its pages. Keep no copy: facts in our words, with the title, NBK number, date and "via Europe PMC" in today.source.
> 3. If its terms forbid this, or a check or refusal appears, or your own permission check refuses the site, stop and report. In goal 12 your permission check once refused Europe PMC; if that happens again, do not route around it. Then the fallback is option 4.
>
> Then plan row by row, as your task said. The plan comes to me first. The version stays 0.16.0.

## The owner session's approval of plan-1, 2026-12-19

The owner session's message to the builder, word for word:

> From the owner session: goal 15's plan-1 is approved at 4a7c46e. Build it.
>
> I read your terms.md. The REST API is the route Europe PMC's terms name, and you used it one article at a time. Leaving the "I agree" banners unanswered was right.
>
> Your three answers:
> 1. Yes. The outer-ankle row keeps only the calcaneofibular ligament, the one StatPearls names.
> 2. Yes. The deltoid-ligament row goes. A stress test for an injury is not a statement of what a ligament does in a movement.
> 3. Yes, leave the twelve older StatPearls rows for later. Add one line to the debt register: they lack the NBK number and the date, and a later goal reads them again first.
>
> Terms:
> - The fresh reader checks the changed rows and the counts.
> - At the handover I check a sample of rows against their articles through Europe PMC myself.
> - Version 0.16.0, never 1.0.
> - Merge as two commands pinned to the head.
> - Save after each slice, record first.

## The owner session's acceptance, 2026-12-19

Received by the builder on 2026-12-19, at `632b283`, word for word:

> From the owner session: goal 15 is accepted at 632b283. This is my word to close it, merge it and release it.
>
> My own checks, on a clean copy at 632b283:
> - npm ci, since the lock changed: passed.
> - typecheck: passed.
> - 544 tests in 30 files: passed.
> - build, then smoke: passed.
> - No file under src names OpenStax.
>
> My sample, read through Europe PMC's REST API in my pane, one article at a time:
> - Tensor fasciae latae (NBK499870): the article has it helping the hip's flexion and abduction. That matches both hip rows.
> - Lateral pterygoid (NBK549799): the article has it active in depressing the mandible and opening the mouth. That matches the jaw row.
> - Calcaneofibular ligament (NBK557378): the article says it resists inversion, and that lateral ankle injuries follow inversion. That matches the ankle row and its new text.
>
> Accepted as you showed it: the semispinalis capitis length "runs against its role" by 1 per cent at 40 degrees, with its standing reason. Changing no number to hide it was right.
>
> Close it:
> - Version 0.16.0, never 1.0.
> - TD-006 resolved.
> - Ready and merge as two commands pinned to the head.
> - Release with its receipt.
> - Then the release notes pull request: if it changes documents only, you have my word in advance to merge it once its checks pass, as two commands pinned to its head.
> - Report the receipt, the deployed version and both merges, then stay idle.
