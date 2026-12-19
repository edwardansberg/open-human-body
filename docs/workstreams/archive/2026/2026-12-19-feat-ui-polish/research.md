# Goal 16: the research before the plan

Read on 2026-12-19 by five readers, sub-agents of the builder, on public pages only, and joined by a sixth. The words are theirs, in their own words, checked by the builder against the app's pictures; a page that was not read is named as such. No site showed a robot check. BioDigital's help site refused with HTTP 403, and that reader stopped reading it. Material's cookie banner offered only an accept button and was left unanswered. Two readers read the pages of Material and Apple in the app's browser pane, because those pages are drawn by script.

## The synthesis

Synthesis: polishing the side panel and the Move panel

All five readers agree on the main point. The panel looks stacked because the space between items is about the same everywhere, and because text and controls take turns in one long run. The fixes below change spacing, order and folding. None of them is a redesign.

1. Overall spacing, grouping and alignment

Principles
- Proximity. Items inside a group sit closer together than the groups sit to each other, and a heading sits nearer its own content than the block above it. https://www.nngroup.com/articles/gestalt-proximity/ and https://www.nngroup.com/articles/form-design-white-space/
- Use a small spacing scale. Put padding and gaps on the parent container (flex or grid gap), not margins on each child. Keep a steady rhythm. https://m3.material.io/styles/spacing/overview and https://m3.material.io/foundations/layout/grids-spacing/spacing
- A shared background groups items. Use one level of container at most, and try whitespace first. https://www.nngroup.com/articles/common-region/
- Line items up on one leading edge. An indented item reads as part of the item above it. https://developer.apple.com/design/human-interface-guidelines/layout
- Side-sheet measures: 24px side padding (16px when space is tight), 12px from a heading to its first control, about 400px maximum width, and no sideways scroll. https://m3.material.io/components/side-sheets/specs

What other viewers do
- The three.js editor uses 10px panel padding with a top border on each panel, and property rows 24px tall with a 10px gap. https://github.com/mrdoob/three.js/blob/dev/editor/css/main.css
- BodyParts3D stacks many open groups one after another. It is the example of what to avoid. https://lifesciencedb.jp/bp3d/

Changes
- Use three spacing steps, for example 4–8px inside a slider row, 16px between slider rows and 24px between sections. Apply them as container gaps. This follows from proximity and the spacing scale.
- Use one side padding for the whole panel and keep 12px from each section heading to its content. This follows from the side-sheet measures.
- Give each slider row, or the slider group as a whole, a panel-2 (#252a33) background, with no nested borders. This follows from common region.

Disagreements
- Apple suggests a card or a separator for each section. NN/g says try whitespace first. Material prefers a section label with a divider or a gap, and warns against stacking boxes. My reading: use spacing first, a divider between sections, and panel-2 only behind slider rows.

2. The movement and process chooser

Principles
- Show two separate groups, each with its label above. Leave more space between the groups than between buttons. https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/
- Segments in a segmented control have equal widths and similar content. Use about five segments at most on a phone. https://developer.apple.com/design/human-interface-guidelines/segmented-controls
- Material says a connected button group never wraps, and it has replaced segmented buttons. Filter chips may wrap, with even 8px gaps between chips and between lines. https://m3.material.io/components/button-groups/guidelines and https://m3.material.io/components/chips/guidelines
- The chooser picks one item at a time, so it is a labelled radio group. Arrow keys move the choice. Do not use a toolbar here. https://www.w3.org/WAI/ARIA/apg/patterns/radio/

What other viewers do
- Sketchfab lists its animations and marks the active one. https://help.sketchfab.com/en/articles/16152294
- The three.js editor uses tabs that scroll sideways. https://github.com/mrdoob/three.js/blob/dev/editor/css/main.css

Changes
- Put "Movements" and "Processes" each on its own line as a small heading, with that group's buttons below it. This follows from grouping.
- Lay the buttons on an equal-width grid: Walking and Running as two cells, and the four processes as two by two. This follows from Apple's equal-width rule and NN/g's two columns at 380px.
- Use radiogroup and radio roles with aria-checked, and make the selected state reach 3:1 contrast. This follows from the radio pattern and from https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

Disagreements
- Material accepts uneven chip wrapping (2+2 or 3+1) as long as the gaps are even. Apple and NN/g prefer equal cells. A list (Sketchfab, and https://m3.material.io/components/lists/guidelines) is a third option and is larger.
- The Material chip height was in images and was not read.

3. Slider rows: title, value, Show, end labels

Principles
- Put the label above the control for long text, at full width. https://www.nngroup.com/articles/form-design-white-space/
- Put labels and the value above or beside the track, never below it, because a finger on the thumb hides what is underneath. https://www.nngroup.com/articles/gui-slider-controls/
- The marks for each end sit outside the track at its two ends. Rest in the middle is the centered-slider case. Changes apply at once. https://m3.material.io/components/sliders/guidelines and https://developer.apple.com/design/human-interface-guidelines/sliders
- Show a neutral default with a tick on the track, and offer a reset. https://www.nngroup.com/articles/sliders-knobs/
- Name the slider from its visible title with aria-labelledby. Home and End go to the limits. https://www.w3.org/WAI/ARIA/apg/patterns/slider/ and https://m3.material.io/components/sliders/accessibility

What other viewers do
- In Complete Anatomy's Muscle Motion, the angle and range readouts sit with the slider in its own control bar, away from the information card. https://3d4medical.com/support/complete-anatomy/muscle-motion
- The three.js editor gives row labels a fixed 120px column. lil-gui sets the name column as a share of the row. https://github.com/mrdoob/three.js/blob/dev/editor/css/main.css and https://lil-gui.georgealways.com/

Changes
- Line 1: the title on the left at full width, with the value and Show on the right. Give the value a fixed minimum width with tabular numerals. Line 2: the track. This stops the two-line title and the squeezed "at rest". It follows from top labels and from keeping the value visible.
- Shorten the end labels and keep each on one line at its end of the track. Hide the ◀ ▶ arrows from screen readers, and give aria-valuetext the words the output shows. This follows from the slider anatomy, https://m3.material.io/foundations/designing/elements, and the APG slider page.
- Add a small rest tick at the middle of the track. Optionally, clicking the value returns the slider to rest. This follows from the default mark and reset.

Disagreements
- NN/g wants the end labels above the track ends. Material and Apple place them at the ends. Both rule out wrapping.
- Visible Body turns key words in the text into view buttons, which could replace the Show buttons (https://help.cengage.com/visible-body/student/visible-body/ap-interact-3d-2017.html). That goes beyond polish.
- "Click anywhere on the track to jump there" comes from a search excerpt and was not read.

4. Where explanations sit

Principles
- Progressive disclosure: show the gist first and put the detail one level down, never two. https://www.nngroup.com/articles/progressive-disclosure/
- Fold only what most users don't need, and never fold what the task needs. Make the whole heading clickable. Several sections may be open at once. https://www.nngroup.com/articles/accordions-on-desktop/
- Put a caret on the right of the label. Name the fold after what it holds, not "More". https://www.nngroup.com/articles/accordion-icons/ and https://www.nngroup.com/articles/learn-more-links/
- Use disclosure triangles with descriptive labels. https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
- A disclosure is a button with aria-expanded; native details/summary is an inference. https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
- Put help next to the control it explains. Never in tooltips, which do not work on touch. https://www.nngroup.com/articles/help-and-documentation/ and https://www.nngroup.com/articles/tooltip-guidelines/

What other viewers do
- Complete Anatomy folds alternative names under the title. https://3d4medical.com/support/complete-anatomy/infobox-overview
- Visible Body opens definitions on demand behind an icon. https://help.cengage.com/visible-body/student/visible-body/ap-interact-3d-2017.html
- Sketchfab puts one short line under each heading and links to the longer text. https://help.sketchfab.com/en/articles/16152360-scene

Changes
- Order the joint section as: the joint name as heading, a one- or two-sentence gist, the sliders, then the folds. This follows from progressive disclosure.
- Put the technical paragraph behind a fold named for its topic, for example "Where the joint turns". Put the rest of the long explanation behind "About this joint". This follows from accordion use and named labels.
- Put any note that belongs to one axis right under that axis's title. This follows from help in context.

Disagreements
- Visible Body's row of icons, which shows one text at a time, is an alternative to folds. It is a bigger change.

5. The legend

Principles
- Never show meaning by colour alone. Add a shape or a pattern. https://developer.apple.com/design/human-interface-guidelines/accessibility
- Measure the legend's text against whatever lies behind it. An opaque panel-coloured backing keeps 6.35:1 (an inference). https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Marks need 3:1 contrast and text names. https://m3.material.io/foundations/designing/color-contrast
- An overlay must not fully cover a focused control. https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- Use the same words everywhere. https://www.nngroup.com/articles/ten-usability-heuristics/

What other viewers do
- Sketchfab fades its viewer interface while the camera moves (https://sketchfab.com/blogs/community/discover-new-viewer). Apple asks that dark panels stay small and not hide the content (https://developer.apple.com/design/human-interface-guidelines/panels).

Changes
- Give the legend an opaque #1d2128 backing. This follows from the contrast finding.
- Give each mark a distinct shape as well as a colour, with its name in text. This follows from "not colour alone".
- Check that the legend's names match the words in the panel exactly. This follows from consistency.

6. Type sizes

Principles
- Use about three sizes at most. Show hierarchy with weight and position, not by fading text. https://www.nngroup.com/articles/principles-visual-design/
- In Material's scale, 14/20 is Body Medium and 12/16 is Body Small or Label Medium. Body text wants a line height near 1.5. Use tabular numerals for changing values. https://m3.material.io/styles/typography/type-scale-tokens and https://m3.material.io/styles/typography/applying-type
- Use looser line spacing for long passages. Don't go below 12px. Prefer weight to adding sizes. https://developer.apple.com/design/human-interface-guidelines/typography

What other viewers do
- The three.js editor uses 14px base text with 12px controls. https://github.com/mrdoob/three.js/blob/dev/editor/css/main.css

Changes
- Keep 14px body and 12px small text, plus one heading size. Set slider titles semibold at 14px. This follows from few sizes.
- Set line height to about 20px for 14px text and 16px for 12px text, and 1.45–1.5 in the explanation. This follows from Material and Apple.
- Let rows grow when text wraps: no fixed heights, no clipped text. This follows from https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

Disagreements
- Apple suggests phone body text of about 15–17px. That rests on an iOS table the reader did not see. Material treats 14px as normal.
- Material has an 11px label size. Apple says use at least 12px. Keep 12px.

7. Contrast

Principles
- Three readers worked out the same figures by hand, and none of them ran a tool: muted #9aa3b2 is 6.35:1 on #1d2128 and 5.66:1 on #252a33, and text #e6e8ec is 13.16:1 on #1d2128. All three pass 4.5:1 for 12px text. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- The control's edges, its states and the focus ring need 3:1. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- Do not take removed focus outlines without a replacement. https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html

Changes
- Keep muted text at #9aa3b2 and do not fade it further. This follows from https://www.nngroup.com/articles/principles-visual-design/
- Give unselected chooser buttons and the inactive end of the slider track a 3:1 outline or stop mark. This follows from non-text contrast and https://m3.material.io/components/sliders/guidelines
- Add a :focus-visible ring that reaches 3:1 on both panel colours. This follows from focus visible.

Unread
- The WCAG pages were read through WebFetch summaries, so their exact wording was not checked. Material's dark-theme tone values were not opened.

8. Phones (380 by 719)

Principles
- Groupings can break when the layout stacks, so check them at this size. https://www.nngroup.com/articles/gestalt-proximity/
- Put the main point first and fold the rest. Never defer what the task needs. https://www.nngroup.com/articles/defer-secondary-content-for-mobile/ and https://www.nngroup.com/articles/breakpoints-in-responsive-design/
- Don't jump-scroll when a fold opens. https://www.nngroup.com/articles/mobile-accordions/
- Narrow windows get one column. https://m3.material.io/foundations/layout/breakpoints/overview
- No sideways scroll at 320px. https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- Target sizes, which the readers set differently:
  - NN/g: about 1cm. https://www.nngroup.com/articles/touch-target-size/
  - Material: 48px. https://m3.material.io/foundations/designing/structure
  - Apple: 44pt, and reading 1pt as 1px is the reader's inference. https://developer.apple.com/design/human-interface-guidelines/accessibility
  - WCAG: 24px minimum. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html. The 44px criterion (2.5.5) was not read.

What other viewers do
- The three.js editor turns its sidebar into a fixed band at the bottom with its own scroll. https://github.com/mrdoob/three.js/blob/dev/editor/css/main.css
- lil-gui draws larger controls for touch pointers. https://lil-gui.georgealways.com/
- Complete Anatomy docks its slider at the bottom of the screen. https://3d4medical.com/support/complete-anatomy/muscle-motion. That is a larger change.

Changes
- Use 16px side padding, with the chooser and slider rows at full width. This follows from one column and reflow.
- Make chooser buttons, Show buttons, fold lines and slider thumbs about 44px tall, with at least 8px between them. Use @media (pointer: coarse) for this. This follows from target size.
- Order the Move panel as chooser, gist, sliders, folds, so the sliders show without long scrolling. This follows from "defer secondary content".

Unread or refused, overall
- BioDigital's help pages refused the reader (HTTP 403), so BioDigital's layout is unknown.
- The live viewers of Zygote Body, Visible Body, Complete Anatomy and Sketchfab were not opened. What they do comes from their help pages only.
- lil-gui's Kitchen Sink page and Material's segmented-button and list specs were not read.

## Nielsen Norman Group: pages

Read:

- 10 Usability Heuristics for User Interface Design: https://www.nngroup.com/articles/ten-usability-heuristics/
- Progressive Disclosure: https://www.nngroup.com/articles/progressive-disclosure/
- Slider Design: Rules of Thumb: https://www.nngroup.com/articles/gui-slider-controls/
- Sliders, Knobs, and Matrices: Balancing Exploration and Precision: https://www.nngroup.com/articles/sliders-knobs/
- Proximity Principle in Visual Design: https://www.nngroup.com/articles/gestalt-proximity/
- The Principle of Common Region: Containers Create Groupings: https://www.nngroup.com/articles/common-region/
- Group Form Elements Effectively Using White Space: https://www.nngroup.com/articles/form-design-white-space/
- Website Forms Usability: Top 10 Recommendations: https://www.nngroup.com/articles/web-form-design/
- 5 Principles of Visual Design in UX: https://www.nngroup.com/articles/principles-visual-design/
- Accordions on Desktop: When and How to Use: https://www.nngroup.com/articles/accordions-on-desktop/
- Accordions on Mobile: https://www.nngroup.com/articles/mobile-accordions/
- Accordion Icons: Which Signifiers Work Best?: https://www.nngroup.com/articles/accordion-icons/
- Help and Documentation (Usability Heuristic #10): https://www.nngroup.com/articles/help-and-documentation/
- Tooltip Guidelines: https://www.nngroup.com/articles/tooltip-guidelines/
- Touch Targets on Touchscreens: https://www.nngroup.com/articles/touch-target-size/
- Checkboxes vs. Radio Buttons: https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/
- Defer Secondary Content When Writing for Mobile Users: https://www.nngroup.com/articles/defer-secondary-content-for-mobile/
- "Learn More" Links: You Can Do Better: https://www.nngroup.com/articles/learn-more-links/
- Breakpoints in Responsive Design: https://www.nngroup.com/articles/breakpoints-in-responsive-design/

Not read, or refused:

- https://www.nngroup.com/articles/form-design-placeholders/: Not opened. Only a search-result excerpt was seen: label and hint text should sit outside the field. Treat this as not read.
- https://www.nngroup.com/articles/toggle-switch-guidelines/: Not opened. Only a search excerpt was seen: a toggle should take effect at once. Not read.
- https://www.nngroup.com/articles/ui-elements-glossary/: Not opened. NN/g has no segmented-control article that I found; the glossary entry was seen in a search excerpt only. Not read.
- https://www.nngroup.com/articles/steering-law/: Not opened. Search excerpt only.
- https://www.nngroup.com/articles/accordions-complex-content/: Not opened, for lack of time; the desktop and mobile accordion articles were read in its place.
- https://www.nngroup.com/articles/mobile-first-not-mobile-only/: Not opened. Search excerpt only.
- https://www.nngroup.com/videos/progressive-disclosure/: Video page, not read.
- https://media.nngroup.com/media/reports/free/Strategic_Design_for_Frequently_Asked_Questions.pdf: Not opened, because it is a PDF download (the rules forbid downloads). Search excerpt only.
- https://media.nngroup.com/media/articles/attachments/Visual_Design_Glossary_-_Printable_PDF_-_B&W.pdf: Not opened, because it is a PDF download.
- (no single URL): No site refused me and I saw no CAPTCHA. I found no NN/g article on wrapping button groups or segmented controls. The advice on button groups below comes from the radio-button, proximity and touch-target articles.

## Material Design 3: pages

Read:

- Sliders - Guidelines: https://m3.material.io/components/sliders/guidelines
- Sliders - Accessibility: https://m3.material.io/components/sliders/accessibility
- Sliders - Specs: https://m3.material.io/components/sliders/specs
- Segmented button - Guidelines: https://m3.material.io/components/segmented-buttons/guidelines
- Button groups - Guidelines: https://m3.material.io/components/button-groups/guidelines
- Chips - Guidelines: https://m3.material.io/components/chips/guidelines
- Chips - Specs (text only; measurement figures are images and were not readable): https://m3.material.io/components/chips/specs
- Lists - Guidelines: https://m3.material.io/components/lists/guidelines
- Side sheets - Guidelines: https://m3.material.io/components/side-sheets/guidelines
- Side sheets - Specs: https://m3.material.io/components/side-sheets/specs
- Navigation drawer - Guidelines (first ~9,000 characters): https://m3.material.io/components/navigation-drawer/guidelines
- Grids & spacing - Spacing: https://m3.material.io/foundations/layout/grids-spacing/spacing
- Grids & spacing - Grids: https://m3.material.io/foundations/layout/grids-spacing/grids
- Grids & spacing - Density: https://m3.material.io/foundations/layout/grids-spacing/density
- Spacing - Overview: https://m3.material.io/styles/spacing/overview
- Spacing - Tokens: https://m3.material.io/styles/spacing/tokens
- Breakpoints - Overview (first ~7,000 characters): https://m3.material.io/foundations/layout/breakpoints/overview
- Typography - Type scale & tokens (emphasized token table expanded): https://m3.material.io/styles/typography/type-scale-tokens
- Typography - Applying type: https://m3.material.io/styles/typography/applying-type
- Accessibility designing - Color contrast: https://m3.material.io/foundations/designing/color-contrast
- Accessibility designing - Structure: https://m3.material.io/foundations/designing/structure
- Accessibility designing - Elements: https://m3.material.io/foundations/designing/elements
- Color roles (first ~14,000 characters): https://m3.material.io/styles/color/roles

Not read, or refused:

- https://m3.material.io/components/sliders/guidelines: WebFetch got only the page title because the site is rendered by JavaScript. This was not a refusal. I read the page in the built-in browser pane instead, and did the same for every other page.
- https://m3.material.io/components/segmented-buttons/guidelines: Same as above: WebFetch got only the title. I read it in the browser pane.
- https://m3.material.io/m3/pages/spacing/overview: Returned HTTP 404, then redirected to /styles/spacing/overview, which I read.
- https://m3.material.io/foundations/layout/applying-layout/window-size-classes: Returned HTTP 404, then redirected to /foundations/layout/breakpoints/overview, which I read.
- https://m3.material.io/components/chips/specs: Partly unread. Chip height and padding appear only in images, so I have no chip height figure. A 32dp chip height would be from memory: not read.
- https://m3.material.io/styles/typography/type-scale-tokens: Partly unread. I expanded only the emphasized token table, so the baseline weights were not read. The sizes and line heights are the same scale.
- https://m3.material.io/components/segmented-buttons/specs, /components/lists/specs, /components/navigation-drawer/specs, /styles/color/system (dark theme tones): Not opened. I have no list-item heights, drawer widths or dark-theme tone values from this session.
- cookie banner on m3.material.io: The only option was an accept button. I did not click it and left the banner open. No CAPTCHA, bot check or sign-in prompt appeared.

## Apple Human Interface Guidelines: pages

Read:

- Sliders: https://developer.apple.com/design/human-interface-guidelines/sliders
- Segmented controls: https://developer.apple.com/design/human-interface-guidelines/segmented-controls
- Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars
- Layout: https://developer.apple.com/design/human-interface-guidelines/layout
- Typography (read up to the tracking tables; the rest of the tracking tables was cut off): https://developer.apple.com/design/human-interface-guidelines/typography
- Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Disclosure controls: https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
- Panels (the HIG's page that covers inspectors): https://developer.apple.com/design/human-interface-guidelines/panels
- Split views (it mentions inspector panes): https://developer.apple.com/design/human-interface-guidelines/split-views
- Labels: https://developer.apple.com/design/human-interface-guidelines/labels

Not read, or refused:

- https://developer.apple.com/design/human-interface-guidelines/sliders (and segmented-controls, sidebars, layout) via WebFetch: No site refused me. WebFetch got only the page titles, because the pages are built by JavaScript, and its model then answered from memory. I threw those answers away and read all four pages in the built-in browser instead. No finding below comes from them.
- https://developer.apple.com/design/human-interface-guidelines/inspectors: Not tried. As far as I know the HIG has no page called inspectors. Its guidance on inspectors sits in Panels and Split views, and I read both.
- https://developer.apple.com/design/human-interface-guidelines/color, /buttons, /steppers, /toggles: Not read this session. Nothing below relies on them.

## Other anatomy and 3D viewers: pages

Read:

- BioDigital - The BioDigital Human (product page): https://www.biodigital.com/product/the-biodigital-human
- Zygote Body 3D Anatomy Online Visualizer (home page with quick guide): https://www.zygotebody.com/
- Complete Anatomy support - Body Systems: https://3d4medical.com/support/complete-anatomy/body-systems
- Complete Anatomy support - Tutorials index: https://3d4medical.com/category/support/complete-anatomy/tutorials
- Complete Anatomy support - Infobox Overview: https://3d4medical.com/support/complete-anatomy/infobox-overview
- Complete Anatomy support - Muscle Motion: https://3d4medical.com/support/complete-anatomy/muscle-motion
- Complete Anatomy support - Search: https://3d4medical.com/support/complete-anatomy/search
- Complete Anatomy support - Tabs: https://3d4medical.com/support/complete-anatomy/tabs
- WSU Elson S. Floyd College of Medicine - Complete Anatomy Basics (third-party guide): https://tech.medicine.wsu.edu/technology/complete-anatomy/complete-anatomy-basics/
- Visible Body home page: https://www.visiblebody.com/
- Visible Body Learn site: https://www.visiblebody.com/learn
- Visible Body blog - 6 Tips to Help You Become a Human Anatomy Atlas Super User: https://www.visiblebody.com/blog/6-tips-to-help-you-become-a-human-anatomy-atlas-super-user
- Cengage help for Visible Body - Atlas getting started (iPad/iPhone/Android): https://help.cengage.com/visible-body/student/visible-body/atlas-getting-started-ipad.html
- Cengage help for Visible Body - Interact with 3D models (touch): https://help.cengage.com/visible-body/student/visible-body/ap-interact-3d-touch.html
- Cengage help for Visible Body - Interact with 3D models (2017 edition): https://help.cengage.com/visible-body/student/visible-body/ap-interact-3d-2017.html
- Cengage help for Visible Body - Watch animations (2017 edition): https://help.cengage.com/visible-body/student/visible-body/ap-animations-2017.html
- BodyParts3D / Anatomography (lifesciencedb.jp): https://lifesciencedb.jp/bp3d/
- Sketchfab Help - Scene (3D Settings): https://help.sketchfab.com/en/articles/16152360-scene
- Sketchfab Help - Navigating 3D models in the viewer: https://help.sketchfab.com/en/articles/16152696
- Sketchfab Help - Animation settings: https://help.sketchfab.com/en/articles/16152294
- Sketchfab Help - Lighting: https://help.sketchfab.com/en/articles/16152023
- Sketchfab Help - Model Inspector: https://help.sketchfab.com/en/articles/16152718
- Sketchfab Help - Annotations: https://help.sketchfab.com/en/articles/16152328
- Sketchfab blog - Discover our new viewer: https://sketchfab.com/blogs/community/discover-new-viewer
- lil-gui documentation home: https://lil-gui.georgealways.com/
- three.js repository - editor folder listing: https://github.com/mrdoob/three.js/tree/dev/editor
- three.js editor - css/main.css (public source view): https://github.com/mrdoob/three.js/blob/dev/editor/css/main.css
- three.js editor - docs folder listing: https://github.com/mrdoob/three.js/tree/dev/editor/docs
- three.js docs index: https://threejs.org/docs/

Not read, or refused:

- https://support.biodigital.com/hc/en-us/articles/360059954133-November-2020-Streamlined-navigation-in-the-Human-Viewer: HTTP 403 Forbidden: the site refused the fetch. Treated as a refusal, so I read nothing more on support.biodigital.com and tried no other route to it. BioDigital help pages are unread. A search-engine snippet said the Viewer tool menu holds Search, Layers, Explore, Draw, Fullscreen and Help. That snippet is not a page read and is not used as a finding.
- https://support.biodigital.com/hc/en-us/articles/33051580362519-July-2025-Introducing-the-New-Human-Studio: HTTP 403 Forbidden, the same refusal (fetched in the same batch before the first refusal came back). A search snippet said the 2025 Human Studio tool panel moved to the right side. Not read, so not used as a finding.
- https://human.biodigital.com (live viewer): Not opened. It is a sign-in or trial entry point and its help site had refused me.
- https://threejs.org/editor/ (live editor): Not opened: it is a JavaScript app with no readable text. I read its public stylesheet on GitHub instead.
- https://threejs.org/manual/en/editor.html: HTTP 404, no such page.
- https://www.visiblebody.com/help: HTTP 404, no such page.
- https://lil-gui.georgealexander.com/: Wrong host I guessed (connection timed out). The real docs at lil-gui.georgealways.com were read.
- https://github.com/georgealexander/lil-gui: HTTP 404 (wrong repository name I guessed). The lil-gui README and Kitchen Sink page, which list all CSS variables and their defaults, were not read.
- Sketchfab live model viewer and Model Inspector on sketchfab.com/3d-models/...: Not opened. Only the help articles and the blog post were read, so the exact on-screen placement of the viewer's bottom bar and animation timeline is not confirmed.
- Zygote Body live viewer, Visible Body apps, Complete Anatomy app: Not opened. They need an account or install, or I did not try them. Descriptions come from the public guide and help pages only.

## W3C: WCAG 2.2 and the ARIA practices: pages

Read:

- Understanding SC 1.4.3 Contrast (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Understanding SC 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- Understanding SC 1.4.12 Text Spacing: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- Understanding SC 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Understanding SC 1.4.10 Reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- Understanding SC 2.4.7 Focus Visible: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
- Understanding SC 2.4.11 Focus Not Obscured (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- APG Slider Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/slider/
- APG Disclosure (Show/Hide) Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
- APG Radio Group Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/radio/
- APG Toolbar Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/

Not read, or refused:

- https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html: Not read. 2.5.5 Target Size (Enhanced), the 44 by 44 px criterion, appears here only because the 2.5.8 page mentions it. Its level is not confirmed this session.
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html: Not read. 2.4.13 Focus Appearance (AAA) appears only because the 2.4.7 page mentions it.
- (method note): No site refused me or showed a CAPTCHA. Every page was read through WebFetch, which hands back a model's summary of the page rather than its raw text, so fine wording was not checked against the source. Nothing was run. The contrast ratios were worked out by hand from the formula on the 1.4.3 page.
