# Release to the Public Site

Purpose: put the main version where people use it: https://edwardansberg.github.io/open-human-body/ (GitHub Pages). This is the project's only live environment; there is no test environment.

## Authority

A release needs the owner's word or the standing agreement ([context](../context.md#standing-working-agreement)). Calling a release version 1.0 always needs the owner's own word. Follow the [release playbook](../framework/release.md); this page holds the project's steps.

## How it works

The workflow `.github/workflows/release.yml` builds the main version, runs `npm run check` and publishes `dist/` to GitHub Pages. It starts only when someone starts it. A merge does not release, and no tag starts a workflow in this repository.

One-time setup, a repository setting: GitHub Pages with the source "GitHub Actions".

```
gh api -X POST repos/edwardansberg/open-human-body/pages -f build_type=workflow
```

## Before

1. The work is accepted and merged. Identify the commit: `git fetch origin && git rev-parse origin/main`.
2. The Checks workflow passed on that commit: `gh run list --branch main --workflow check.yml --limit 1`.
3. Name the rollback target: `git tag --list "live-*" --sort=-creatordate | head -n 1`. If there is none, say so.
4. The product version in `package.json` is the one you mean to release.

## Release

```
gh workflow run release.yml --ref main
gh run watch "$(gh run list --workflow release.yml --limit 1 --json databaseId --jq '.[0].databaseId')"
```

## Checks after the release

Run all of them against the public address; a failure means a failed release.

1. The page answers: `curl -sI https://edwardansberg.github.io/open-human-body/` shows status 200.
2. The model is the released one: the `revision` in `https://edwardansberg.github.io/open-human-body/data/index.json` equals the one in `public/data/index.json` of the released commit.
3. In a browser, with the [scripting API](../dev/scripting-api.md):
   - `await (await ohbReady).whenLoaded()` resolves and `ohb.state().layers` shows the default layers as `ready`;
   - a search for "femur" lists "Femur", "Left femur", "Right femur", and choosing one selects it;
   - the places "Inside the nose" and "Inside the ear" open;
   - the About dialog shows the version and the data credit;
   - the Move mode: after `await app.setMoveMode(true)` and `app.setJointAngle('left-elbow', 'flexion', 90)`, with `app` being `await ohbReady`, `app.state().move` shows the joint at 90 degrees, the forearm is bent in the picture and the list names the biceps brachii as working; `app.restJoints()` straightens the arm again;
   - since version 0.5.0: `data/joints.json` is served with as many joints as the released commit has (89 in version 0.5.0); after `app.setJointAngle('left-fingers', 'flexion', 60)` the four fingers of the left hand are bent in the picture; in a window 380 pixels wide the sliders stand under the view, moving a slider leaves `app.getView()` as it was, and a click on "Show" beside a slider of the collarbone brings the collarbones near;
   - since version 0.6.0: after `await app.setMoveMode(true)` and `await app.chooseAnimation('walking', 25)`, `app.state().stride` shows `walking` at 25 with muscles under `working` and one foot at 0 under `clearance`, and the picture shows the body in a step on a floor; in a window 380 pixels wide a click on "Play" moves `at` on and leaves `app.getView()` as it was, "Pause" stops it, and "Leave" brings the body to rest (`stride` is gone from the state);
   - since version 0.7.0: after `await app.setMoveMode(true)` and `await app.chooseAnimation('running', 43)`, `app.state().stride` shows `running` at 43 with muscles under `working`, nothing under `onGround`, both feet above 0 under `clearance` and the hip and the ankle under `beyond` (since version 0.13.0 only the ankle: see its line); the line under the slider says "No foot on the ground" (in a small window the gap under the lower foot is about a pixel there, so the picture does not prove it); in a window 380 pixels wide a click on "From the side" turns the view, "Play" moves `at` on and leaves `app.getView()` as it was, and "Leave" brings the body to rest; the About dialog names the running data set with a link to its version 5 and a link to its licence;
   - since version 0.8.0: after `await app.chooseAnimation('deep-breath', 50)`, `app.state().stride` shows `deep-breath` at 50 with nothing under `waiting` and, under `moved`, the two first ribs about 36 millimetres from their place at rest (about 28 since version 0.10.0, where the ribs turn by the angles of the paper of 2001); after `app.setStride(25)` its `phase` is `in` and `marked` holds `diaphragm`; the picture shows the chest with its ribs raised and every muscle but the diaphragm faint; in a window 380 pixels wide the chooser shows four names under "Processes", a click on "Play" moves `at` on and leaves `app.getView()` as it was, "Go to the chest" moves the view, and "Leave" brings the body to rest (`stride` is gone from the state); after `await app.chooseAnimation('heartbeat', 50)` the legend names "Blood from the body" and "Blood from the lungs"; after `await app.chooseAnimation('after-a-meal', 40)` the legend names three marks and the liver is drawn in the colour of "Takes up or stores".
   - since version 0.9.0: the help dialog ("Help") has an entry for "Walking", "Running", "Quiet breathing", "A deep breath", "The heart's beat" and "After a meal", in that order, and in a window 380 pixels wide it opens and closes and runs over no side.
   - since version 0.10.0: after `await app.chooseAnimation('walking', 60)`, `app.state().stride.pose` holds the right shoulder's flexion at about 14, both shoulders' abduction at -4.6 and the right elbow's flexion at about 27, and `working` holds "Right arm: front of the deltoid", "Left arm: back of the deltoid" and "Trunk: rectus abdominis and external oblique"; the picture shows the arms hanging near the body, the right one forward. After `await app.chooseAnimation('running', 10)`, `pose` holds trunk flexion 3.1 (2.1 since version 0.12.0, where the trunk bends against a pelvis that leans) and both elbows' flexion 92 (since version 0.11.0: see the next line), and `working` holds "Trunk: rectus abdominis and external oblique" and "Trunk, right side: erector spinae, lower back"; the picture shows both elbows bent and the trunk leaning a little. In a window 380 pixels wide, "From the side" and "From the front" leave no part of an arm under the legend.
   - since version 0.11.0: after `await app.chooseAnimation('running', 25)`, `app.state().stride.pose` holds the right shoulder's flexion at about -16 and the left's at about -34, and the right elbow's flexion at about 107; the picture from the side shows the right hand forward and the left elbow behind the back. The About dialog names the arms' study with a link to its SimTK page and a link to its licence.
   - since version 0.12.0: after `await app.chooseAnimation('running', 26)`, `app.state().stride.pelvis.tilt` is about 6.8, and `pose` holds trunk flexion 1.0, lateral flexion -2.7 and rotation 9.2, and the neck's flexion -7.6, lateral flexion 3.4 and rotation -9.1 (since version 0.13.0: see its line): the trunk leans and turns against the pelvis, and the neck turns the head back to look ahead. After `await app.chooseAnimation('walking', 42)`, `pose` holds trunk flexion 1.3 and rotation 3, and the neck's rotation -3. In a window 380 pixels wide, running at 26 from the front, "Play" moves `at` on and leaves `app.getView()` as it was, "Pause" stops it, and "Leave" brings the body to rest.
   - since version 0.13.0: after `await app.chooseAnimation('running', 26)`, `app.state().stride.pelvis` holds tilt 6.8, list -1 and rotation -0.3, `pose` holds the hips' flexion 0.7 (right) and 43.2 (left), the right hip's abduction -6.8 and the knees' flexion 25.4 and 87.6, `onGround` holds the right foot, and the neck's flexion, lateral flexion and rotation are -7.7, 2.3 and -8.8, where 0.12.0 held -7.6, 3.4 and -9.1: the neck answers a pelvis that now drops and turns. After `await app.chooseAnimation('running', 43)`, `beyond` holds only "ankle dorsiflexion forth 11.2": the hip no longer goes past its limit. The About dialog's running entry names the legs of one runner and the hip's count of 7.01 degrees.
   - since version 0.14.0: a search for "chorda tympani" answers "Chorda tympani: not in this model" with its reason, and `data/index.json` holds 41 entries under `notDrawn`; in a window 380 pixels wide "From the side", "From the front" and "Leave" stand above the lines of the phases, the deep breath shows its button "Go to the chest", which moves the view (since goal 16 the button beside "Leave" alone; 0.14.0 had a line "Go to the chest to see it." above it as well), and Help opens at its top and closes from the Close at its top.
   - since version 0.15.0: at 1280 by 800, in Move with a joint chosen, the left panel is 307 pixels wide; "How Move works" is folded under one line and stands 12 pixels above the heading "Movements"; "Movements" and "Processes" are groups named by their headings; each slider is a card with "Show" beside its track; no visible text is under 12 pixels. In a window 380 pixels wide, "How Move works" is hidden while Move is on, and the page does not scroll sideways.

## Receipt

An annotated tag on the released commit, pushed to the origin. Add `.2`, `.3` for further releases on the same day.

```
git tag -a live-YYYY-MM-DD <commit> -m "Environment: GitHub Pages, https://edwardansberg.github.io/open-human-body/
Version: <package.json version>
Deployed by: <who>, workflow run <id>
Verified by: <who>
Rollback target: <previous receipt, or none>
Checks: <each check and its result>
Workstream: <key or archive path>"
git push origin live-YYYY-MM-DD
```

## Failure and rollback

A failed release gets no receipt. Report it at once.

The workflow releases only the main version. To go back, revert the faulty change on the main version through a pull request and release again; then the site equals the reverted main version. Do not release from another branch or a local folder.

If the workflow fails before the deploy job, nothing changed on the site.

Last verified: 2026-12-19, fifteen times in all, with every step as written, except one step of the tenth: on the main version the cancelled macOS job was not run again before the release, which the observation of 2026-12-17 below explains.

- Release of `1b93d13026b82b46d787bab38159cdbf8c93c091`, version 0.1.0, receipt `live-2026-12-01`.
- Release of `57fd4defb8ede7934db187acd8b0f084beed47c3`, version 0.2.0, receipt `live-2026-12-01.2`, rollback target `live-2026-12-01`.
- Release of `ebe5f59c50ff93e7bfaf3de2f6f05e50a545e255`, version 0.3.0, on 2026-12-02, receipt `live-2026-12-02`, rollback target `live-2026-12-01.2`.
- Release of `b918e6d0769b7ff0cfd822856fc4fb4755c22da6`, version 0.4.0, on 2026-12-03, receipt `live-2026-12-03`, rollback target `live-2026-12-02`.
- Release of `8484eaa1aee8f4689916b1c7c6524d1764fd81c4`, version 0.5.0, on 2026-12-04, receipt `live-2026-12-04`, rollback target `live-2026-12-03`.
- Release of `f4e129d766a247e9a5594a0a5fa8d5bec6c89f9b`, version 0.6.0, on 2026-12-08, receipt `live-2026-12-08`, rollback target `live-2026-12-04`.
- Release of `6535eea`, version 0.7.0, on 2026-12-16, receipt `live-2026-12-16`, rollback target `live-2026-12-08`.
- Release of `17d6cb9`, version 0.8.0, on 2026-12-16, receipt `live-2026-12-16.2`, rollback target `live-2026-12-16`.
- Release of `0df256b`, version 0.9.0, on 2026-12-16, receipt `live-2026-12-16.3`, rollback target `live-2026-12-16.2`.
- Release of `973c7a4`, version 0.10.0, on 2026-12-17, receipt `live-2026-12-17`, rollback target `live-2026-12-16.3`.
- Release of `49c7b5f`, version 0.11.0, on 2026-12-17, receipt `live-2026-12-17.2`, rollback target `live-2026-12-17`.
- Release of `47cb174`, version 0.12.0, on 2026-12-18, receipt `live-2026-12-18`, rollback target `live-2026-12-17.2`.
- Release of `0dea5d4`, version 0.13.0, on 2026-12-18, receipt `live-2026-12-18.2`, rollback target `live-2026-12-18`.
- Release of `4dcbebb`, version 0.14.0, on 2026-12-19, receipt `live-2026-12-19`, rollback target `live-2026-12-18.2`.
- Release of `78f5558`, version 0.15.0, on 2026-12-19, receipt `live-2026-12-19.2`, rollback target `live-2026-12-19`.

Observed on 2026-12-01 and 2026-12-02: GitHub cancelled the macOS job of the Checks workflow five times while it waited in the queue, with no fault of the code. A cancelled run is not a passed one: run it again with `gh run rerun <id> --failed` and release only when all three jobs have passed. Since version 0.3.0 the checks after a release also search for "caecum" (a structure drawn inside another part) and open the place "Face".

Observed: the Checks workflow also runs on the merge to the main version and takes about a minute, longer when GitHub's macOS machines are queued; wait for it before starting the release. The release workflow takes about two minutes. Pushing a receipt tag starts no workflow. Since version 0.2.0 the checks after a release also fetch the licence files, `data/<source>/LICENSE.md`, and look at the places that show parts of each source.

Observed on 2026-12-02: during an outage of GitHub Actions the host started no run at all for two pushed commits of a pull request; the pull request showed no check, not a failed one. When the outage ended, the run for the newest commit started by itself, about seven hours after the push. No run is not a passed run: look at the host's status page, wait, and merge only when the three jobs have passed on the commit to be merged. Since version 0.4.0 the checks after a release also fetch `data/joints.json` and make the step for the Move mode; the receipt names what the version is known to draw poorly.

Observed on 2026-12-04, with version 0.5.0: the goal lay on two branches, one on top of the other, each with its pull request. The closeout was written on the upper branch; the upper pull request was merged into the lower branch, then the lower one into the main version. The Checks workflow ran by itself on each of the three commits: the closeout, the lower branch after the first merge, the main version after the second. Each merge waited for the three jobs on what it merged. The macOS job of the run on the main version was cancelled in the host's queue after about a quarter of an hour, with no fault of the code; `gh run rerun <id> --failed` started it again, and it passed within some minutes. A draft pull request has to be marked ready before it can be merged: `gh pr ready <number>`. Since version 0.5.0 the checks after a release also bend the fingers and, in a window 380 pixels wide, drag a slider and click "Show".

Observed on 2026-12-08, with version 0.6.0: the agent's own tool refused the merge on 2026-12-04, when the word to merge reached it through the owner session, and took the same command four days later on the human's own message in the agent's session. A refused step is stopped and not tried another way; the refusal's text goes to the owner session, and the human lifts it or does the step themselves ([context](../context.md#standing-working-agreement), the message of 2026-12-08). The macOS job of the run on the main version was cancelled twice in the host's queue, after about a quarter of an hour each time, and passed on the third start; the release waited for it. Since version 0.6.0 the checks after a release also choose walking at 25 per cent and, in a window 380 pixels wide, click "Walking", "Play", "Pause" and "Leave". In the agent's browser pane a script that waits for the app (`await`) can hang while the pane is not on a screen: start the wait without waiting for it, take a picture, then read the result.

Observed on 2026-12-16, with versions 0.7.0 and 0.8.0: two goals lay on two branches, one on top of the other; the lower pull request was merged into the main version and released, then the upper one was pointed at the main version (`gh pr edit <number> --base main`; the host had not done it), merged and released. The three jobs had passed on each pull request's head before; the Checks workflow ran again on each merge, and each release waited for it. The agent's browser pane showed the page of the release before after the second release, with the old version in the About dialog, until the page was opened with a query (`?v=…`) and reloaded; the bundle that the site served already held the new version. In a pane that is not on a screen a script that waits for the app went on only while pictures were being taken: each picture draws a frame.

Observed on 2026-12-17, with version 0.10.0: the macOS job of the pull request's run was cancelled in the host's queue after a quarter of an hour, with no runner and no step run; `gh run rerun <id> --failed` started it again and it passed in about two minutes. The first `gh pr merge` answered with an error of the host's (GraphQL, "Something went wrong"); the pull request stayed open and the main version did not move, and the same command a minute later merged it. On the merge to the main version the macOS job was cancelled again in the queue with no step run. The merge commit's tree was the same as that of the pull request's head, on which all three jobs had passed (`git rev-parse <commit>^{tree}`), and the owner session's word for a cancel of that kind was to release on Ubuntu and Windows; the release went ahead without a re-run, and the receipt says so. This differs from the rule above, which re-runs a cancelled job before a release. As a check after the fact, on the owner session's word, `gh run rerun <id> --failed` started the macOS job of that run again after the release: it passed on `973c7a4`, all nine steps, from 16:31:54 to 16:33:39 UTC. The receipt, a tag that is not rewritten, does not hold this result; this observation does. Since version 0.10.0 the checks after a release also hold walking's and running's arms and trunk; in a pane that is not on a screen, a script that waits for a movement more than once may pass the tool's time limit: split it into one call each.

Observed on 2026-12-17, with version 0.11.0: the three jobs passed at their first try, on the pull request's head and on the merge, each run in under ten minutes, macOS included. In a pane that is not on a screen the app's panel is drawn anew only with the next frame, so a script that clicks a button and looks for the next one in the same call finds the old panel: take a picture between a click and the next step, and before reading how far a play has come. At the close Windows refused to move the workstream's folder to the archive ("Permission denied") while this project's dev server ran, and moved it after the server had been stopped; the server's watch on the folder is the likely cause, not a proven one. Stop the dev server before the move.

Observed on 2026-12-18, with version 0.12.0: the three jobs passed at their first try on the pull request's head and on the merge; earlier in the goal the macOS job of three pull request runs (`dcbdf7b`, `27571dc`, `389aee2`) was cancelled in the host's queue with no step run while Ubuntu and Windows passed, and the runs of later pushes passed all three. The dev server was stopped before the close moved the workstream's folder, and the move went through. The release workflow ran in under three minutes. In a pane that is not on a screen, a script that chooses several movements in turn went on while pictures were being taken, as before; a legend drawn over the view, such as the heart's, is outside `#move-section` and is found by its text. Since version 0.12.0 the check of running at 10 per cent holds trunk flexion 2.1, a key of the released data, where it held 3.1 before: the trunk moved in goal 12. Since version 0.12.0 the checks after a release also hold the pelvis's tilt, the trunk's turn and the neck's turn in running at 26 and walking at 42.

Observed on 2026-12-18, with version 0.13.0: the three jobs passed at their first try on the pull request's head `c73e573` and on the merge `0dea5d4`; on the merge the macOS job ran from 20:35:52 to 20:39:07 UTC, after Ubuntu and Windows. A run for an earlier head of the pull request still waited in the queue after the next push; the agent cancelled that run, its own and replaced, so that the newest one would get the macOS runner. The agent's tool refused `gh pr ready` and `gh pr merge` on the owner session's word, and refused `gh pr ready` again after the human's answer "allow the builder do it" reached the agent through the owner session; nothing of either command ran. The human then merged the pull request themself, and the release went on from the merge commit (the words are saved in the workstream's archive). The release workflow ran from 20:40:12 to 20:42:22 UTC. In a pane that is not on a screen, scripts started without being awaited and read after a few pictures went through every check, the clicks in a window 380 pixels wide included. Since version 0.13.0 the checks after a release also hold the pelvis's list and turn, the hips, the knees and the right foot on the ground in running at 26.

Observed on 2026-12-19, with version 0.14.0: the three jobs passed at their first try on the pull request's head `c4d7803` and on the merge `4dcbebb`, whose trees are the same. The agent's tool took `gh pr ready 27` and then `gh pr merge 27 --merge --match-head-commit <head>`, two commands, on the owner session's word. The release workflow ran in under a minute, deployed at 23:37:44 UTC on 2026-12-18, which was 2026-12-19 by the project's local time; the receipt is named by the local date. The run on the earlier main commit `55965dd`, the merge of the documents of 0.13.0's release, shows "failure" because its macOS job was cancelled in the host's queue, with Ubuntu and Windows passed; it was not run again, and nothing was released from it. In the state, `stride.pose` is a list of `{ joint, axis, degrees }` and `move.joints` is keyed by `"<joint> <axis>"`; the catalog's names are in lower case. The sliders and their "Show" stand in the panel only while a part of the joint is chosen: choose the left clavicle first. Since version 0.14.0 the checks after a release also search for a structure not in the model and look at Help's Close at its top and the stride's buttons above the lines of the phases.

Observed on 2026-12-19, with version 0.15.0: the three jobs passed at their first try on the pull request's head `b0f1d24` and on the merge `78f5558`, whose trees are the same. The agent's tool took `gh pr ready 29` and then `gh pr merge 29 --merge --match-head-commit <head>`, two commands, on the owner session's word. The release workflow deployed at 19:55:59 UTC. The checks after the release ran in a headless Chrome on a throwaway profile, driven over its debugging protocol by goal 16's picture tool (`docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/trial/shoot.mjs`), not in the agent's browser pane; it drew frames while the pane would not have. Its first run read the chooser at 380 a moment after "Leave" while the panel was drawn again, and found no button; a run that waits for the button passed. Wait for a button after a click that redraws the panel. Since version 0.15.0 the checks after a release also hold goal 16's panel: its width, the step under "How Move works", the named groups, the slider cards and the smallest text.
