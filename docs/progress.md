# Briefing: goal 16, polishing the interface: built, for your review

Date: 2026-12-19. Status: Ready for user validation. Revision review-1, for the owner session.

Plan-1 is built as you approved it, in four slices on `dev/feat-ui-polish`, draft pull request 29. Your decision: look at the result and accept goal 16, or ask for changes. The version, at most 0.16.0, is set at the close.

## What changed

- The left panel is 300 to 340 pixels wide, and its sections stand apart with a space and a line.
- Move opens with one line, with "How Move works" folded under it.
- The chooser stands in two even columns under real group headings.
- Each slider is a card: its title and value on top, "Show" beside its track, a mark where the joint is at rest.
- The method's paragraphs and "About walking" and the like are folded, and every fold stays open while the panel is drawn anew.
- A movement's name, Play and speed stand on one line, and its buttons on one line below. "Go to the chest" is its button alone, as you answered.
- No text is under 12 pixels. The controls' edges are 3.48 to 1, and every text is at AA.
- On a phone the top bar is tighter, the view keeps its 250 pixels, the first slider shows whole, and the chooser and "Show" are 32 pixels tall.

Measured as built: "Walking" stands 120 pixels below Move's heading, where 0.14.0 had 199. The neck's titles take 1, 2 and 1 lines, where 0.14.0 had 1, 2 and 2.

## What was checked

- `npm run check` (543 tests) and `npm run smoke` passed after every slice and after the mends.
- A walk with the keyboard alone, with real key presses, passed at 1280 and 380 through Move, a movement, a process and a joint's slider.
- Chrome's accessibility tree names the groups, each fold's state, each slider's ends, and Play's state.
- A test holds the colours to WCAG, and every visible text measured 12 pixels or more in ten states.
- The runbook's interface lines hold at 380.
- A fresh reader, a model, found nothing that blocks in the changed panels.
- One code reviewer, a model, made twelve findings. Ten are mended, among them small print at about 10.8 pixels and a fold whose click could be lost while a movement played. Two are left with reasons.

Three older faults were mended on the way:
- the focus is no longer lost after "Rest position";
- a screen reader now hears the ends of the "lateral flexion" sliders;
- Move no longer opens scrolled down on a phone.

Not covered:
- No screen reader was run.
- Safari was not tried.
- Question 5, the human's browser and zoom, is still open; the 1024 pictures stand in for it.

## The pictures

[The evidence](workstreams/active/feat-ui-polish/evidence.md#pictures-as-built) links each state three ways: before, the approved trial, and as built. They are taken at 1280 by 800, 1024 by 640, 1780 by 1900 and 380 by 719.

## Your decision

Accept goal 16, or ask for changes. The fresh reader's other eleven findings lie outside this goal, in the view, the texts and the phone layout. They are listed in the evidence for you to weigh as later goals.

## Goal 15

Goal 15 stays parked as Blocked on `dev/fix-statpearls-rows` at `834a0a1`.

Source: `docs/progress-agent.md`, revision review-1; [evidence](workstreams/active/feat-ui-polish/evidence.md); [plan-1](workstreams/active/feat-ui-polish/plan.md).
