# The body's processes: what was read for the plan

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

OpenStax, "Anatomy and Physiology": its own pages say that the book may not be used to train large language models nor be taken into such models or generative AI offerings without its written permission. The builder read this itself on 2026-12-15 in its own browser pane, on the page of section 22.3 of the second edition: the words stand in a folded block, "Citation/Attribution", and not in the page's visible text, which is why the builder's reading of 2026-12-03 did not find them. For the edition of 2013 it is the fetching agent's report. That edition names CC BY 4.0, the second edition CC BY-NC-SA 4.0. Read today through the fetcher, to learn what an introductory text holds: of the second edition 22.3, 19.1, 19.2, 19.3, 23.4, 23.5, 24.1, 24.5, 24.6, 24.7; of the first 22.3 and 24.5. The repository holds it as a text to compare with and never as a source of rows; the plan keeps that, and no number of it is planned into a file.

Breathing:

- Motamedi-Fakhr, Iles, Barney, de Boer, Conlon, Khalid and Wilson, "Evaluation of the agreement of tidal breathing parameters measured simultaneously using pneumotachography and structured light plethysmography", Physiological Reports 5(3):e13124, 2017, doi 10.14814/phy2.13124, read at PubMed Central, PMC5309576. The page states a Creative Commons Attribution licence. Its table 5, 21 healthy adults seated at rest, medians with least and most: 14.13 breaths a minute (10.02 to 20.27); breathing in 1.70 s (1.22 to 2.61); out 2.49 s (1.63 to 3.47); a breath 4.27 s (2.97 to 6.01); breathing in 0.43 of the breath (0.34 to 0.54).
- Boussuges, Finance, Chaumet and Brégeon, "Diaphragmatic motion by M-mode ultrasonography: limits of normality", ERJ Open Research 7(1):00714-2020, 2021, doi 10.1183/23120541.00714-2020, read at PubMed Central, PMC7983192. The page states CC BY-NC 4.0. 410 healthy people, seated. Quiet breathing, the diaphragm's way: right 1.9 cm in men (0.9 to 2.8), 1.7 in women; left 2.0 and 1.7. Deep breathing: right 6.6 cm in men (4.1 to 9), 5.4 in women.
- Gray, "Anatomy of the Human Body", 1918, public domain: its part on the mechanism of the thorax was not read. The Internet Archive lists the book under four items, among them `anatomyofhumanbo1918gray`, which the earlier goals read.
- Not found in any text read: a rib's turn in degrees or millimetres; the chest's widening; where the ribs' axes stand as numbers.

The heart's beat:

- Read only in OpenStax: a beat's parts at 100, 270 and 430 thousandths of a second; the valves' order; the volumes. No text that may be a source was read.
- Wikipedia, "Cardiac cycle": 70 to 75 beats a minute, a round of about 0.8 second, and no time of a part.

Metabolism:

- Read only in OpenStax: the fed and the fasting state with their organs and hormones; the hours of a meal in stomach and intestines.
- Wikipedia, "Basal metabolic rate": the organs' shares at rest, liver 27, brain 19, muscles 18, kidneys 10, heart 7, others 19 per cent, cited there to a report of 1981 that was not read.

Hosts that refused the reader, left alone: the NCBI Bookshelf (a browser check with a CAPTCHA); bartleby.com (retired, leads to a notice). Refused before, by the notes of goal 6: JOSPT, Hasselt's repository, PubMed, Physiopedia, Figshare, PeerJ, CORE.

## Measured on the model's files by the plan's two sceptics, 2026-12-15

By scripts of their own on `public/data` at model revision `77ae86f74999`, outside the app; not checked by the builder. Slice 0 measures these again in the page.

- The five lobes are not closed surfaces: 14, 16, 20, 34 and 60 edges that belong to one triangle only, by both sceptics' counts. The signed volume over their triangles adds up to 3.12 litres.
- The data build's measure, reproduced: 0.007 of the lobes' points lie inside a bone at rest. With the ribs still, an even swell of each lobe about its middle that adds 0.3 litres puts 0.040 of the points inside bone, and one that adds 0.5 litres 0.095.
- The four blood spaces of the heart are closed surfaces, of 98, 117, 52 and 85 millilitres: left ventricle, right ventricle, left atrium, right atrium.
- How the blood spaces lie in the walls at rest, by two measures that do not agree. By the build's inside-or-not measure, 0.29 to 0.47 of a blood space's points lie in the material of a wall, at a median depth of 0.03 to 0.06 mm and at most 2.05 mm: the surfaces coincide. By rays from each point against the three walls, 86 of the left atrium's 534 points see no wall in half or more of the directions, and the farthest lies 9.3 mm from any wall.
- Bones, teeth and cartilages are never drawn see-through, whatever is marked (`src/viewer/body-model.ts`, `HARD_GROUPS`). With nothing marked the viewer draws every soft part solid again, which is why a movement's test asks for a row at work at every step of the slider.
- The player counts at most half a second for one frame, so a time by the clock is taken with the pane shown.
- Walking's file is the same at the tag `live-2026-12-08` and on this branch, and running's the same at `13d81ad` and on this branch.
