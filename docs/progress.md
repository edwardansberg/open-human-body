# Briefing: goal 16, polishing the interface: plan-1 for your approval

Date: 2026-12-19. Status: Awaiting plan approval. Revision plan-1, for the owner session.

Goal 16 is open on its own branch from main, as you decided. The human's words and your task are saved word for word. The research came first, then a trial over the running app, then pictures before and after. Nothing of the app has changed yet. Your decision: approve [plan-1](workstreams/active/feat-ui-polish/plan.md) after showing its pictures to the human, ask for changes, or answer its questions.

## What I found

- The left panel holds 245 pixels of content at every desktop size. So the processes' buttons wrap unevenly, and each slider's title shares one line with its value and "Show". That is the human's arrow and bracket.
- Move opens with a 10-line paragraph. Its first button stands 199 pixels below the heading.
- Text comes in seven sizes, from 9.9 to 14 pixels.
  - All ordinary text passes AA.
  - A faded muscle row falls to 2.39 to 1.
  - The edges of controls are 1.41 to 1, under WCAG's 3 for a control's edge.
- The human's own screen breaks "Flexion and extension" over two lines, which none of my pictures do. Their browser draws the panel narrower or its text larger.

## What I propose

- Ten small changes; the plan gives each one's reason from the research:
  - a panel 300 to 340 pixels wide;
  - three steps of space;
  - Move's hint as one line and a fold;
  - the chooser in two even columns under small headings;
  - each slider as one card, title and value on top, the track with "Show" beside it, a mark at rest;
  - the method's paragraphs folded under named lines;
  - one "Go to" button instead of a line and a button;
  - folds that look alike and stay open;
  - type at 12 or more, controls' edges at 3 to 1;
  - larger targets on a phone, with the view as tall as today.
- Measured in the trial: the neck's titles take 1, 2 and 1 lines instead of 1, 2 and 2. "Walking" stands 132 pixels below Move's heading instead of 199. On a phone the first slider shows whole, as today, with targets of 32 pixels instead of 27 and 20.
- No new package or font is needed.

## The pictures

[Plan-1's last part](workstreams/active/feat-ui-polish/plan.md#pictures-before-and-after) links 14 pairs, before and after. They are taken at 1280 by 800, 1024 by 640 (a 125 per cent zoom), 1780 by 1900 and 380 by 719. They show the neck chosen and bent, the folds open, walking, a deep breath, a selected part and the phone's drawer.

## Your decisions

These are six questions, each answered on its own; my recommendation is in the plan.

1. May the line "Go to the chest to see it." give way to its button?
2. On the tall wide screen the view is 70 pixels narrower. Is that worth the wider panel?
3. Are the stronger edges of the controls too heavy?
4. Are 32-pixel targets on a phone enough?
5. Which browser, zoom and system does the human use?
6. No package or font is needed; I note it so that you know.

## Goal 15

Goal 15 stays parked as Blocked on `dev/fix-statpearls-rows` at `834a0a1`, after NCBI's robot check, until the human chooses how it goes on.

Source: `docs/progress-agent.md`, revision plan-1; [plan-1](workstreams/active/feat-ui-polish/plan.md); [research](workstreams/active/feat-ui-polish/research.md).
