# The body's processes: what was read for the plan and in slice 0

Read on 2026-12-10 by three sub-agents and one fetching agent, and measured on 2026-12-15 by two more that attacked the plan; not by the builder. The web pages were read through a fetching tool that hands a page to a small model and returns its answer: these are a reader's reports of pages, and no figure of any page was read. The builder checked against the files, by its own script: the parts named under "The model" with their groups and sides, the five lobes, the 24 ribs, that no part of the conduction system exists, and three lines of code named under "The code". The builder's own search for fat looked for two words in the parts' names and missed the omenta; the line on fat below is a sub-agent's. The builder read one thing on the web itself, on 2026-12-15: OpenStax's notice, below. Every source is read by the builder itself before a number of it goes into a file.

## The model

Model revision `77ae86f74999`. Sizes are boxes in millimetres, across by up by front to back.

Breathing:

- Ribs: 12 a side, each a part, bone, from BodyParts3D. Costal cartilages: 10 a side, the first seven from BodyParts3D, the eighth to tenth from Z-Anatomy; none for ribs 11 and 12. Sternum: manubrium, body, xiphoid process. Twelve thoracic vertebrae with their discs.
- Diaphragm: one part, `FMA13295`, a muscle with no side, 243 by 207 by 179, 27,140 triangles. "Central tendon" is a name inside it, with no border of its own.
- Intercostal muscles: three parts for the whole chest, external, internal and innermost, each one mesh for both sides and all spaces; 28,000 to 37,000 triangles each.
- Scalenes, three a side; sternocleidomastoid; the abdominal muscles, a part a side each.
- Lungs: five lobes from Z-Anatomy, 7,400 to 9,300 triangles each; no whole lung; no alveoli or bronchioles. The data build reports 0.007 of the lungs' points inside bone and 0.03 inside the heart's wall, at rest.
- Trachea, main and lobar bronchi, 20 segmental bronchial trees. The pleura is one part of 112,000 triangles, hidden at first.

The heart:

- Walls: one part for both ventricles, `FMA13884`; one for each atrium. The septum between the ventricles is a name inside the wall.
- The blood spaces are parts: the four cavities, 1,000 to 2,200 triangles each.
- Valves: eleven leaflets and cusps as parts; no valve as one part. Six papillary muscles. No auricles, no chordae, no part of the conduction system.
- Vessels: aorta in parts, pulmonary trunk, pulmonary arteries and veins, both venae cavae, coronary arteries and veins. Arteries and veins are two groups with two colours; the lung's vessels are told from the body's only by sets. The set "heart" does not hold the ventricles' wall.

Metabolism:

- Present: gullet, stomach, duodenum, jejunum and ileum in three parts each, the large intestine in parts, liver as eight segments with no whole liver, gallbladder and bile ducts, pancreas, spleen, kidneys, adrenal glands, thyroid, pituitary, the portal vein with its roots, hepatic veins and artery, the brain in parts, 493 muscles.
- Fat: none under the skin and none around the organs as a part; the two fat pads of the knee and the greater and the lesser omentum exist.
- Missing: caecum, sigmoid colon and anal canal, which are names inside larger parts; the islets of the pancreas; anything at the size of a cell.

What the viewer does to a part today:

- A part is moved only by writing its points anew: a turn about a joint's axis by a share for each point, and the spine's placing. There is no scale, no shift of one part and no change of shape by a field. `BodyModel.poseBuffers` hands out a part's points at rest and as drawn; a second writer can use it, and the Mover does not rewrite the chest while trunk and neck are at rest.
- Marks are eight fixed materials; a movement uses only "works". While any mark is set, every unmarked soft part is drawn at an opacity of 0.1. There is no opacity for one part.
- The Move mode's file of joints has none for a rib, the sternum or the diaphragm.
- No file of the model holds a skin, an animation or a second shape of a part.

## The code

- A movement's file: `id`, `name`, `about`, `sources`, `strideSeconds`, `ground` (optional), `phases`, `tracks`, `muscles`, `notShown`. Tests in `tests/stride.test.ts` hold it to its rules.
- What assumes two legs: the two sides half a stride apart (`src/model/stride.ts`); rows found by side, so that a part without a side is not found (`src/app.ts`, `partsOfRow`); at least one track; each part of a row once left and once right and a muscle; a stride shorter than 5 seconds; the panel's line for each leg, its fixed sentence and its word "Stride"; the floor.
- What is general already: the per cent of a round, the curve through keys, the clock and its speeds, the slider, the link, play and pause, the rows' list, "Not shown", the sources.
- Choosing a movement switches the Move mode on, which shows skeleton and muscles; no code switches organs or vessels on for a movement.
- One movement at a time: one state, one clock, one per cent in the link.

## The texts

OpenStax, "Anatomy and Physiology": its own pages say that the book may not be used to train large language models nor be taken into such models or generative AI offerings without its written permission. The builder read this itself on 2026-12-15 in its own browser pane, on the page of section 22.3 of the second edition: the words stand in a folded block, "Citation/Attribution", and not in the page's visible text, which is why the builder's reading of 2026-12-03 did not find them. For the edition of 2013 it is the fetching agent's report. That edition names CC BY 4.0, the second edition CC BY-NC-SA 4.0. Read today through the fetcher, to learn what an introductory text holds: of the second edition 22.3, 19.1, 19.2, 19.3, 23.4, 23.5, 24.1, 24.5, 24.6, 24.7; of the first 22.3 and 24.5. The owner session, 2026-12-15: no source and no further reading of it, to compare or otherwise, until the human says otherwise. Nothing was read in it after that word, and the searches of slice 0 shut its site out.

Breathing:

- Motamedi-Fakhr, Iles, Barney, de Boer, Conlon, Khalid and Wilson, "Evaluation of the agreement of tidal breathing parameters measured simultaneously using pneumotachography and structured light plethysmography", Physiological Reports 5(3):e13124, 2017, doi 10.14814/phy2.13124, PubMed Central PMC5309576. Read by the builder itself on 2026-12-15. The page states the Creative Commons Attribution licence. Its table 5, the 21 healthy adults of the "repeatability cohort" (12 men, 9 women, 25 to 72 years), sitting upright, first measure at rest, by the flow meter, medians with least and most: 14.13 breaths a minute (10.02 to 20.27); breathing in 1.70 s (1.22 to 2.61); out 2.49 s (1.63 to 3.47); a breath 4.27 s (2.97 to 6.01); breathing in 0.43 of the breath (0.34 to 0.54). It gives no size of a breath.
- Boussuges, Finance, Chaumet and Brégeon, "Diaphragmatic motion recorded by M-mode ultrasonography: limits of normality", ERJ Open Research 7(1):00714-2020, 2021, doi 10.1183/23120541.00714-2020, PubMed Central PMC7983192. Read by the builder itself on 2026-12-15. The page states CC BY-NC 4.0, which is not credit-only: by the context's rule a thing taken from it needs the human's word, and nothing is taken. 410 healthy people (270 men, 140 women), seated; the way of the hinder part of each half of the diaphragm, mean with the limits of normal. Quiet breathing: right 1.9 cm in men (0.9 to 2.8), 1.7 in women (0.9 to 2.5); left 2.0 and 1.7. Deep breathing, from the resting level to full lungs: right 6.6 cm in men (4.1 to 9), 5.4 in women (3.3 to 7.5).
- Gray, "Anatomy of the Human Body", 1918, public domain, the Internet Archive's item `anatomyofhumanbo1918gray`, its text file searched in the builder's browser pane on 2026-12-15, and page 539 read as a picture because the scan's text garbles fractions:
  - pp. 304 to 306, "Mechanism of the Thorax". Each rib is a lever; raising its body thrusts the front end forward and carries the middle outward. In quiet breathing the first pair of ribs with the manubrium hardly moves (the scan's text has a garbled word where "nil" is expected; not read as a picture); the second rib moves little. Raising ribs three to six thrusts the body of the sternum forward and up, then turns the ribs' lower borders out and opens the angle of rib and cartilage. Ribs seven to ten move outward and back, which widens the upper belly. The last two are held down as a hold for the diaphragm. No angle and no length is given for a rib.
  - pp. 406 to 407, the diaphragm's actions. "The diaphragm is the principal muscle of inspiration"; its dome moves down "nearly parallel to its original position", its curve scarcely changed; the central tendon then becomes a fixed point from which the lower ribs are raised. After Halls Dally (Journal of Anatomy and Physiology, 1908, vol. xliii), by X-ray: in quiet breathing the dome moves 12.5 mm on the right and 12 mm on the left; between the deepest breath in and out 30 mm on the right and 28 mm on the left. The dome stands lowest and moves least when sitting, highest and most when lying on the back.
  - p. 407, the intercostal muscles. Gray: they "have probably no action in moving the ribs"; they contract together and keep the spaces from being pushed out or drawn in. Textbooks of today are expected to say otherwise; none was read in slice 0.
  - pp. 407 to 408, "Mechanism of Respiration". Quiet: the first two pairs of ribs are fixed, the last pair by the quadratus lumborum, the others are raised; the lungs "are expanded in all directions except backward and upward"; breathing out is the recoil of the walls and the abdominal muscles. Deep: the scalenes "in strong action", the sternocleidomastoid helps, the first rib is raised with the sternum. After Halls Dally, for the deepest breath: the manubrium moves 30 mm up and 14 mm forward; the angle under the ribs widens by 26 mm.
- Wilson, Legrand, Gevenois and De Troyer, "Respiratory effects of the external and internal intercostal muscles in humans", The Journal of Physiology 530(2):319-330, 2001, doi 10.1111/j.1469-7793.2001.0319l.x, PubMed Central PMC2278403. Read by the builder itself on 2026-12-15. Copyright of The Physiological Society, free to read, no open licence: cited for facts, no copy kept. Five healthy people lying on their backs in a CT scanner, the chest filled passively from the resting level to full lungs (3.5 litres on average, 2.1 to 4.9). Table 1 gives for ribs two to nine the slope of the rib's plane at both levels. The change forward ("pump-handle"): 14.3, 11.4, 10.7, 9.6, 9.4, 7.9, 7.9 and 6.0 degrees for ribs two to nine; the change sideways ("bucket-handle"): 13.7, 13.3, 10.1, 8.9, 6.9, 6.6, 6.2 and 6.3 degrees. The text names 14.3 and 6.0, 13.7 and 6.3; the six between are the builder's subtraction of the table's two columns. It measures the deepest breath and not a quiet one, ribs two to nine and not the first or the last three, and not where a rib's axis stands.
- Not found in a text that could be read: a rib's turn in a quiet breath; the size of a quiet breath. A paper that measured the ribs in quiet breathing (Journal of Applied Physiology, 2021, doi 10.1152/japplphysiol.01046.2020) is not open, and its abstract gives no number. One open paper on quiet breathing (PMC5984965) shows the breath's size in a figure only.

The heart's beat:

- Gray 1918, pp. 538 to 539, "The Cardiac Cycle and the Actions of the Valves", read as above. About seventy beats a minute. Three phases: a short contraction of both atria; after a slight pause a longer contraction of both ventricles; a rest of the whole heart. In the ventricles' contraction the tricuspid and bicuspid valves are closed and the papillary muscles shorten; when the pressure passes that of the pulmonary artery and the aorta, their valves open; when the contraction ends, they close. In the rest blood flows from the veins into the atria and slightly into the ventricles. A cycle is about 8 tenths of a second: atrial systole 1 tenth, atrial diastole 7; ventricular systole 3, ventricular diastole 5; total systole 4, complete diastole 4. Seventy beats a minute would be 0.86 of a second; the two numbers are Gray's own.
- Zhan and others, "Derivation of consolidated normal reference values for right and left ventricular quantification by cardiac magnetic resonance using a novel meta-analytic approach", Journal of Cardiovascular Magnetic Resonance 18(Suppl 1):O75, 2016, doi 10.1186/1532-429X-18-S1-O75, PubMed Central PMC5032457. Read by the builder itself on 2026-12-15. A meeting's abstract; the page states CC BY 4.0. Healthy adults, from studies of 2003 to 2015, mean with the limits of normal: the left ventricle throws out 64 per cent of its filling (53 to 74; 220 studies, 8,416 people), the right 58 per cent (47 to 69). Left ventricle, per square metre of body surface: 76 mL filled, 28 mL emptied.
- Read in OpenStax by a sub-agent on 2026-12-10: three times of a beat's parts, which stood in this line until 2026-12-15 and were taken out; Gray's stand in their place.
- Wikipedia, "Cardiac cycle": 70 to 75 beats a minute, a round of about 0.8 second, and no time of a part.

Metabolism:

- Read only in OpenStax: the fed and the fasting state with their organs and hormones; the hours of a meal in stomach and intestines.
- Wikipedia, "Basal metabolic rate": the organs' shares at rest, liver 27, brain 19, muscles 18, kidneys 10, heart 7, others 19 per cent, cited there to a report of 1981 that was not read.

Hosts that refused the reader, left alone: the NCBI Bookshelf (a browser check with a CAPTCHA); bartleby.com (retired, leads to a notice); journals.physiology.org (a browser check, 2026-12-15). Refused before, by the notes of goal 6: JOSPT, Hasselt's repository, PubMed, Physiopedia, Figshare, PeerJ, CORE.

## Measured on the model's files by the plan's two sceptics, 2026-12-15

By scripts of their own on `public/data` at model revision `77ae86f74999`, outside the app; not checked by the builder. Slice 0 measures these again in the page.

- The five lobes are not closed surfaces: 14, 16, 20, 34 and 60 edges that belong to one triangle only, by both sceptics' counts. The signed volume over their triangles adds up to 3.12 litres.
- The data build's measure, reproduced: 0.007 of the lobes' points lie inside a bone at rest. With the ribs still, an even swell of each lobe about its middle that adds 0.3 litres puts 0.040 of the points inside bone, and one that adds 0.5 litres 0.095.
- The four blood spaces of the heart are closed surfaces, of 98, 117, 52 and 85 millilitres: left ventricle, right ventricle, left atrium, right atrium.
- How the blood spaces lie in the walls at rest, by two measures that do not agree. By the build's inside-or-not measure, 0.29 to 0.47 of a blood space's points lie in the material of a wall, at a median depth of 0.03 to 0.06 mm and at most 2.05 mm: the surfaces coincide. By rays from each point against the three walls, 86 of the left atrium's 534 points see no wall in half or more of the directions, and the farthest lies 9.3 mm from any wall.
- Bones, teeth and cartilages are never drawn see-through, whatever is marked (`src/viewer/body-model.ts`, `HARD_GROUPS`). With nothing marked the viewer draws every soft part solid again, which is why a movement's test asks for a row at work at every step of the slider.
- The player counts at most half a second for one frame, so a time by the clock is taken with the pane shown.
- Walking's file is the same at the tag `live-2026-12-08` and on this branch, and running's the same at `13d81ad` and on this branch.

## Quiet breathing: the parts the text names, listed on 2026-12-15 before the file's rows were written

Criterion P2 asks for this list. The text is Gray, 1918, read again by the builder itself on 2026-12-15 in the Internet Archive's text file of the item `anatomyofhumanbo1918gray`. Three passages count: the diaphragm's "Actions" (pp. 406 to 407) with the sentence on the intercostal muscles (p. 407); "Mechanism of Respiration", "Quiet Respiration" (pp. 407 to 408); and "Mechanism of the Thorax" (pp. 304 to 306), to which the second passage points for the ribs. What these passages name as doing something, or as having something done to it, in a quiet breath, and what the model has of it:

- The diaphragm, "the principal muscle of inspiration" (p. 406). Model: `diaphragm`. Its central tendon and its crura are named and are no parts of their own in the model.
- The pericardium, drawn "downward and forward" with the central tendon to which it is attached (p. 406). Model: `pericardium`, a covering, hidden at first. The heart lies in it and is not named by the passage; the 24 parts of the heart go with it in the drawing.
- The organs of the belly, which the dome pushes before it; of them the passage names the liver under the right half and the stomach under the left (p. 407). Model: the liver's nine parts, `stomach`. The spleen is not named; the builder counts it among "the abdominal viscera".
- The ribs: the first two pairs held by the neck's structures, the last pair and through it the eleventh held by the quadratus lumborum, the others raised (p. 407); the body of the sternum pushed forward (p. 407); the manubrium and the cartilages in the passage on the thorax (pp. 304 to 306). Model: 24 ribs, 20 costal cartilages, `manubrium`, `body of sternum`.
- The quadratus lumborum (p. 407). Model: left and right.
- The lungs, "expanded in all directions except backward and upward" (p. 407). Model: five lobes.
- The intercostal muscles, inner and outer: "have probably no action in moving the ribs"; they contract together and keep the spaces from being pushed out or drawn in (p. 407). Model: `external intercostal muscle`, `internal intercostal muscle`. The model's `innermost intercostal muscle` is not named by the sentence and is left out.
- The muscles of the belly's wall: breathing out "is effected by the elastic recoil of its walls and by the action of the abdominal muscles, which push back the viscera displaced downward by the diaphragm" (p. 408). Model: rectus abdominis, external oblique, internal abdominal oblique and transversus abdominis, left and right. The pyramidalis is not counted: Gray's sentence names the group and not its members, and the builder takes the four that form the wall.

Named by Gray for breathing in general and not in the passage on the quiet breath, and so left out: the serratus posterior superior and inferior, the levatores costarum, the transversus thoracis. Named only for the deep breath: the scalenes, the sternocleidomastoid and the muscles of the shoulder and the back.

Where the diaphragm is held, for the drawing's edge: its fibres arise from the back of the xiphoid process, from the cartilages and the neighbouring parts of the lower six ribs, and by the crura from the upper three lumbar vertebrae on the right and the upper two on the left (pp. 404 to 405). This is the muscle's build and no part of the list above.

A text of today on the intercostal muscles was looked for once more on 2026-12-15 through Europe PMC's public interface, among reviews under the attribution licence. One could be read (Hudson, Jolley, Gandevia and Butler, Experimental Physiology 110(8):1038-1048, 2025, doi 10.1113/EP091526): it treats how the muscles' activity is measured and says nothing plain on which of them work in a quiet breath. Two more candidates could not be read: the interface answered with a server error. So the row falls back on the owner session's word: what Gray says and what the paper of 2001 found, each named. Of the paper of 2001 the builder read the abstract on 2026-12-15: by reckoning from the ribs' places in five people, the external intercostal in the back half of the second space has a large effect toward breathing in, which falls off quickly downward and toward the front, where it turns into an effect toward breathing out. That is a reckoned effect at full lungs and no measure of the muscle at work in a quiet breath.

Gray on breathing out names the belly's muscles beside the walls' recoil. The plan said "in quiet breathing out, nothing: it is passive", from the reading of a text that is no source now. No text of today was read for it when the file was first written; it followed Gray and named the muscles in words, not marked.

### Breathing out, and the text of today: read on 2026-12-15 after the owner session's word

The owner session, 2026-12-15: the file does not state as a fact that the belly's muscles help a quiet breath out; one short search for a text of today that may be a source. The search was one web search, with OpenStax shut out, and one reading.

- The text: StatPearls, this repository's text of today since goal 3. Its pages at the National Library of Medicine's bookshelf answered a reader of the builder's with a check against automated reading; that reading was stopped there. The same articles were then read through Europe PMC's public interface, which offers them for reading by programs and is the way this repository has read StatPearls since 2026-12-03. No copy was kept.
- "Physiology, Tidal Volume" (bookshelf id NBK482502, updated 1 May 2023), under "Mechanism": the diaphragm is the first muscle of breathing in and gives most of a breath's volume; breathing out is "generally a passive process", from the lungs' elastic properties once the diaphragm slackens. It names no muscle for breathing out at rest. Under "Clinical Significance" it names the external intercostals among the other muscles of breathing in on which a person with a weak diaphragm relies.
- "Anatomy, Thorax, Muscles" (NBK538321, updated 24 July 2023), under "Structure and Function": in breathing in the external intercostal muscles tighten and raise the ribs at the sides; the internal ones lower the ribs in forced breathing out, helped by the innermost ones; in breathing out the diaphragm slackens and rises. It does not say whether the intercostal muscles work in a quiet breath.
- Its conditions: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0. Nothing of it is copied but the three words quoted above; the file says in its own words what the articles say and names them.
- What the file does with it: the row of the belly's muscles gives Gray's sentence under his name and year, then what StatPearls says, and marks nothing; the entry under "Takes part" says that the two differ. The intercostal row's note names what StatPearls says of them beside Gray and the paper of 2001. The row still marks nothing: the owner session agreed to that on the same day, before this text was read, and whether the outer muscles are now marked in breathing in is put to it.

### Gray read again after the two readers, 2026-12-15

A reader of the builder's found four sentences of the file that cite a page of Gray for what these notes did not record. The builder read pp. 406 to 407 again at the source and found:

- p. 406: in breathing in "the lowest ribs are fixed", and from these and the crura the fibres tighten and draw the central tendon "downward and forward" with the pericardium attached to it. So the diaphragm's row may say that it tightens from the lowest ribs and from its two pillars at the spine. The file said "downward" only; it now says "downward and forward" in the row and in the heart's entry, and "Not shown" says that the drawing goes straight down.
- p. 407: the organs' going down "is permitted by the elasticity of the abdominal wall", up to a limit that is soon reached. The file had "the front wall of the belly gives way", cited to pp. 407 to 408; Gray says the wall and not its front, on p. 407. Worded and cited anew.
- p. 407, the quiet breath: the last pair of ribs is fixed, "and through it the eleventh, by the Quadratus lumborum". The file added "against the diaphragm's pull", which this page does not say. Taken out.
- Table 5 of the paper of 2017 gives 10.02 to 20.27 breaths a minute; the file had rounded to "between 10 and 20". It now gives the two numbers.

## The heart's beat: what was read on 2026-12-15 for slice 4, and the parts the text names, listed before the file's rows were written

### Gray, read again

Gray 1918, pp. 538 to 539, "The Cardiac Cycle and the Actions of the Valves", in the Internet Archive's text of the item `anatomyofhumanbo1918gray`, read by the builder in its browser pane. The scan's text garbles the fractions of the cycle; they stand as read from the page's picture in slice 0 (above): a cycle of about 8 tenths of a second, the atria's contraction 1 tenth, the ventricles' 3, the rest of the whole heart 4. The page's picture did not load in the pane this time, so the fractions were not read a second time.

What the passage says, in this app's words, and what it names:

- About seventy contractions a minute; each period of activity is followed by a period of rest, and the two make one cycle.
- Three phases: a short contraction of both atria together; after a slight pause a longer contraction of both ventricles together; a rest in which the whole heart is slack. The sum of the tenths leaves no time for the pause.
- The atria's contraction begins around the openings of the veins, sweeps over the atria and forces their contents through the openings into the ventricles; the veins' own muscle keeps the blood from going back into them.
- When the ventricles contract, the tricuspid and bicuspid valves are closed; the papillary muscles shorten at the same time and, pulling on the tendinous cords, keep the valves from turning inside out into the atria.
- When the pressure in the ventricles passes that in the pulmonary artery and the aorta, the valves of these vessels open, and the blood is driven from the right ventricle into the pulmonary artery and from the left into the aorta.
- When the ventricles' contraction ends, the blood's pressure in the two arteries closes the pulmonary and aortic semilunar valves; they stay shut until the next contraction of the ventricles.
- In the rest the tricuspid and bicuspid valves are slack; blood flows from the veins into the atria, "and slightly also" from the atria into the ventricles.

The parts the passage names, and the model's parts for them. Criterion P2 holds the file to this list:

- Both atria: `wall of left atrium`, `wall of right atrium`; their contents: `cavity of left atrium`, `cavity of right atrium`.
- Both ventricles: `wall of ventricle`, one part for both; their contents: `cavity of left ventricle`, `cavity of right ventricle`.
- The tricuspid valve: `anterior leaflet of tricuspid valve`, `posterior leaflet of tricuspid valve`, `septal leaflet of tricuspid valve`. The bicuspid valve: `anterior leaflet of mitral valve`, `posterior leaflet of mitral valve`.
- The papillary muscles: `anterior papillary muscle of right ventricle`, `posterior papillary muscle of right ventricle`, `septal papillary muscle of right ventricle`, `anterolateral head of lateral papillary muscle of left ventricle`, `lateral papillary muscle of left ventricle`, `inferior papillary muscle of left ventricle`. The tendinous cords: not in the model.
- The pulmonary artery: `pulmonary trunk`. The aorta: `ascending aorta`, the part that leaves the heart; the arch and the descending parts are not taken.
- The pulmonary semilunar valve: `left anterior cusp of pulmonary valve`, `right anterior cusp of pulmonary valve`, `posterior cusp of pulmonary valve`. The aortic: `anterior cusp of aortic valve`, `left posterior cusp of aortic valve`, `right posterior cusp of aortic valve`.
- "The veins", which the passage does not name one by one. Counted by this app, and said so at their entry: `superior vena cava`, `inferior vena cava`, `left superior pulmonary vein`, `left inferior pulmonary vein`, `right superior pulmonary vein`, `right inferior pulmonary vein`.

That is 24 parts of the heart and 8 vessels, 32 parts. The vessels lie in the layer "vessels".

### How far the chambers empty

- The ventricles: Zhan and others, 2016, read in slice 0 (above): the left ventricle throws out 64 per cent of its filling (53 to 74), the right 58 per cent (47 to 69).
- The atria: Maceira, Cosin-Sales, Prasad and Pennell, "Characterization of left and right atrial function in healthy volunteers by cardiovascular magnetic resonance", Journal of Cardiovascular Magnetic Resonance 18:64, 2016, doi 10.1186/s12968-016-0284-8, PubMed Central PMC5056480; the page states the Creative Commons Attribution 4.0 licence. Read by the builder on 2026-12-15 through Europe PMC's interface, tables 1 and 6 and the methods. 120 healthy people, 60 men and 60 women, 20 to 80 years, measured between 2002 and 2003; three volumes of each atrium: the largest, the one before the atrium contracts, the smallest. The whole group, mean with the 95 per cent interval: the left atrium gives up 35 per cent of its largest volume before it contracts (24 to 47) and 59 per cent in all (47 to 70); the right atrium 36 per cent (22 to 51) and 56 per cent in all (42 to 70). The atria's appendages were counted in, the veins not. The model has no appendages.
- Read beside it, for when the volumes are largest and smallest, and not a source of a number: Kawel-Boehm and others, "Reference ranges ("normal values") for cardiovascular magnetic resonance (CMR) in adults and children: 2020 update", Journal of Cardiovascular Magnetic Resonance 22:87, 2020, doi 10.1186/s12968-020-00683-3, PMC7734766, CC BY 4.0. An atrium is largest during the ventricles' contraction, at the last picture before the valve to its ventricle opens, and smallest at the first picture after that valve has closed. Its table 2 gives the left ventricle 64 per cent in men (49 to 79; 875 people) and 66 in women, which agrees with Zhan.

### The text of today on the cycle

StatPearls, "Physiology, Cardiac Cycle" (last update 3 October 2022), read through Europe PMC as before; CC BY-NC-ND 4.0, named for what it says and no source of a row. Under "Cellular Level", "Function" and "Mechanism": the atria contract together and, after a short pause at the node between atria and ventricles, the ventricles together; diastole runs from the closing of the aortic valve to the closing of the mitral valve and is the ventricles' slackening and filling; the mitral valve opens and the ventricle begins to fill, the blood forced in by the pressure of the vessels; a healthy ventricle throws out more than 60 per cent of its volume. It gives no time in seconds and no share of the filling for the atria's contraction.

Where the two stand apart: Gray has blood pass "slightly" into the ventricles during the rest and has the atria's contraction force their contents in. The text of today has the ventricles fill from the moment the valves open, and Maceira's measure has each atrium give up a good third of its blood before it contracts. No row of which wall works when is touched by this; the file says it where it says how the filling is drawn.

### Not found, and what the file does about it

- How full the ventricles are before the atria contract: no number in a text read. The curve of each ventricle has two keys, the fullest and the emptiest, and the way between them is the app's curve.
- The pause between the atria's contraction and the ventricles': Gray names it and gives it no time.
- At what moment of a beat the model's heart was made. Its blood spaces hold 98, 117, 52 and 85 millilitres. The file takes each chamber, as the model has it, as that chamber at its fullest; that is the builder's.
- How the wall moves: no text read gives a way in millimetres for any point of the heart's wall.
