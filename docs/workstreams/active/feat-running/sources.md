# Running: notes of the sources

What was read for goal 9, where, and what it says. Numbers and facts only; no wording and no figure of a text is kept here. The plan is [plan.md](/docs/workstreams/active/feat-running/plan.md).

What goal 6 had already read of running, with its places, stays in its archive and is not repeated: the [notes of goal 6](/docs/workstreams/archive/2026/2026-12-04-feat-walking-running/sources.md), "Running: what goal 9 takes over" and under it "Two texts read on 2026-12-04" (Physiopedia's page and Novacheck's review, section by section).

## The data set, read on 2026-12-04 in the browser pane

Fukuchi, Fukuchi and Duarte, "A public data set of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics", Figshare, doi 10.6084/m9.figshare.4543435. Nothing was downloaded. The page and the list of its files were read; no file was opened.

- The page: version 5, posted 2023-03-02; licence CC BY 4.0; "Download all" 770.58 MB; 428 files, each with its own "Download file". Its text: raw and processed signals of 39 runners, in two formats; a table of the runners; treadmill, three speeds, 2.5, 3.5 and 4.5 m/s, in standard neutral shoes.
- The list of files, as Figshare's own listing gives it, 770.76 MB in all:
  - `RBDSnnnprocessed.txt`: 39 files, 4.41 MB together.
  - `RBDSinfo.txt`: listed twice, 0.11 and 0.14 MB; `RBDSinfo.xlsx`: twice.
  - `RBDSnnnrunT35markers.txt`: 39 files, 138 MB. `RBDSnnnstatic.txt`: 39 files, 26 MB.
  - `RBDSnnnrunT25markers.txt` and `RBDSnnnrunT45markers.txt`: 31 files each, 108 MB each.
  - The ground's forces, three speeds: 31, 39 and 31 files, 41 MB together.
  - The same trials in the format c3d: 142 files, 345 MB.
  - A model file and a pipeline file of the program Visual 3D.
- So every one of the 39 ran at 3.5 m/s, and 31 at the two other speeds.

## The paper of the data set, read on 2026-12-04 in the browser pane

Fukuchi, Fukuchi and Duarte, PeerJ 5:e3298, 2017, https://peerj.com/articles/3298/. The fetcher had been refused; the pane was let in. The optional cookies were declined. Read: the methods, the results on the files, the table of results. The figures were not read.

- It describes 28 runners; the data set's version 5 has 39. Regular runners, more than 20 km a week.
- The angles: Cardan angles of the lower segment against the upper one, the bending first. So the hip is the thigh against the pelvis. The pelvis and both legs were measured; nothing above the pelvis.
- Landing and leaving of a foot: where the ground's upward force crosses 20 newtons.
- A processed file (section "Processed data", Table 3): one tab-separated table of 101 rows, one for each per cent of the stride, and 145 columns: the per cent; then for each of three speeds and two legs 24 columns: the angles of hip, knee and ankle in three planes (9), the joints' moments (9), the ground's force in three directions in newtons per kilogram (3), the joints' power in the plane of running (3). Means over the strides of a trial. The pelvis's angle is not among them.
- Its Table 4, 28 runners, at 3.5 m/s, mean and spread: the stride 2.46 m (0.15); 85.68 strides a minute (5.27), which is 0.70 seconds a stride; the hip at most 52.76 degrees bent (5.75) and 7.95 stretched (4.58); the knee at most 108.68 bent (10.65). At 2.5 m/s: 80.82 strides a minute, hip 43.75 and 3.58, knee 93.52. At 4.5 m/s: 91.74 strides a minute, hip 60.50 and 11.75.

## What follows for the plan, the builder's reading

- The plan needs the 39 processed files and the newer `RBDSinfo.txt`, about 4.6 MB. The marker files at 3.5 m/s and the standing trials, 164 MB, only if the floor does not settle the hip's count, and only on a later word of the owner session.
- The paper's Table 4 is the check on my reading of the columns: if the mean curve's peaks at 3.5 m/s are not near 52.76, 7.95 and 108.68, I have the wrong columns or the wrong sign. The 11 runners added since the paper may move the means a little.
- The hip's count is not settled by the processed files. A number has to come off the hip's curve for a pelvis that stands upright, and the floor has to find it.
- The body's rise and fall can be had without any angle: the upward force in newtons per kilogram, less gravity, is the body's upward acceleration; summed twice over a stride of 0.70 seconds it gives the height of the body's centre through the stride, up to a constant. That is the check on the arc of a free fall that the plan proposes for the time when no foot is on the ground.
- Novacheck's own measures are at 3.2 m/s, with toe-off at 39 per cent; the data set's nearest speed is 3.5.

## The download, refused on 2026-12-04

After the owner session's approval the builder read Figshare's own listing of the files once more and named 40 of them: the 39 `RBDSnnnprocessed.txt` and the newer `RBDSinfo.txt` (142,235 bytes). The command that would have fetched them into `.cache/rbds/` was refused by the permission check of the builder's session. The builder stopped and tried no other way. No file of the data set is on this machine; `.cache/rbds/` does not exist. The human's allowance was given in the owner session; lifting the refusal in the builder's session is the human's.

Later on 2026-12-04 the owner session passed on the human's word for the download, typed in the owner session. The builder tried the same command once more; its session refused it again, with the same text. Nothing was fetched. The 40 files, each with its size, its checksum and its address as the listing gives them: [files.txt](/docs/workstreams/active/feat-running/files.txt).

## The zero of the knee and of the ankle, from the paper only

The owner session asked how the standing trial was used. Read again on 2026-12-04 in the paper's methods; `RBDSinfo.txt` could not be read, see above.

- The standing trial is a calibration. The runner stands for one second with the feet set by a template, and the markers on the bony landmarks are recorded; from them the frames of the pelvis, thigh, shank and foot are set.
- The angles are Cardan angles between those frames. The paper does not say that the angles of the standing trial were taken off, or that the standing body reads zero.
- The builder's reading, not verified: the knee and the ankle are then counted between measured frames, not from this model's standing body, as the hip is. A standing runner's knee is likely to read a few degrees and the ankle may read more, by how the foot's frame is laid.
- So the floor may have three numbers to find and not one. Slice 0 says which were found and how well they fit. Two checks need no floor: the knee's least bend through the stride, against Novacheck's words; and the ankle's angle at the middle of stance. If one number a joint does not do, the owner session is asked.
- The standing trials themselves, `RBDSnnnstatic.txt`, would settle it, but they are marker files: only on a later word of the owner session.
