---
name: Le Ngoc Phuong Thao portfolio
description: An elegant notebook on blue-black, a light serif beside code, one kumquat accent and one 3D scene.
colors:
  night: "#0a0d12"
  panel: "#11161d"
  raised: "#19202a"
  rule: "#263040"
  edge: "#66748a"
  ink: "#e6ebf2"
  muted: "#98a5b8"
  kumquat: "#ffa742"
  kumquat-ink: "#1d1206"
  code-call: "#7cc4ff"
  code-name: "#c9a8ff"
  code-value: "#8fdca5"
  light-page: "#ffffff"
  light-panel: "#f5f7f9"
  light-ink: "#0d1117"
  light-muted: "#4b5563"
  light-kumquat: "#b24300"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "min(9.45vw, 16.2svh, 8.55rem), min(14.4vw, 15.3svh) below 1024px"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.375rem to 2.125rem"
    fontWeight: 400
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  small:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  caption:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  focus: "4px"
  tag: "5px"
  control: "8px"
  panel: "10px"
components:
  button:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.kumquat}"
    textColor: "{colors.kumquat-ink}"
    rounded: "{rounded.control}"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
---

# Design System: Le Ngoc Phuong Thao portfolio

## Overview

Elegant and coded in equal parts: a light serif for names and titles, a code line and its output for everything below them. The notebook is the idea that ties it together. Each part of the main page is one cell, with `In [2]:` and `Out[2]:` in the left margin as in Jupyter.

The bold moment is the opening. The first cell runs, a turning cloud of points settles into Thao's name the way a diffusion model works from noise to a picture, and the Vietnamese accents land last. After that the page is quiet: the intro is only about Thao, and Projects, Skills, Journey and Contact each stand alone with a ruled line and real space around them.

The owner rejected looks that were too playful, too flashy or too plain, large illustrations, pages styled as an object, and a patterned background. They later asked for some motion in the background and around the mouse, which the two pieces under Components cover. They also rejected a version that felt cluttered, with the intro tied to the projects and a file explorer at the side.

## Colors

Tokens live in `src/app/globals.css`. Dark is the default theme; light is available from the switch. The light page is plain white with near-black ink, and the light cut of Newsreader (300) becomes regular (400) there, because thin strokes and kumquat washed out on the earlier grey.

- **Kumquat:** links, the primary action and current state. The light theme uses a darker burnt shade so text passes contrast.
- **Edge:** form field borders, at 3:1 or better.
- **Code colours:** blue for calls, violet for argument names, green for values. Inside code only.
- **Leaf:** green for the idle kernel light.

## Typography

Newsreader, with the Vietnamese subset, carries titles and opening lines, and the name in the intro is traced from it. It stays light at large sizes and is never used for controls or long text. Hanken Grotesk carries reading text and controls. JetBrains Mono is for notebook parts and data: file names, cell inputs, run counts, dates, measured values, stack tags and agent node names. Never for sentences or headings.

## Layout

A 15rem side column from 1024px (3.5rem when hidden), then the page. The page keeps a 6.5rem left margin for the In and Out counts; below 1024px the count moves inside the code line and Out is dropped. The main page (`<Page wide>`) grows to 76rem; other pages stop at 56.5rem.

Main page parts use `<Section major>`: 56px, a full-width ruled line with a tint that fades out within 44rem below it, 96px, the title, one lead line, then the cell. The intro fills the first screen. Every project uses the same row: what it is on the left, the evidence on the right, never alternating.

## Elevation & Depth

Flat, apart from two uses of perspective: the skill space, and project screenshots that lie back and stand up as they scroll into view. Panels separate by tone and a 1px rule.

## Shapes

10px panels, 8px controls, 5px tags. Dashed borders mean missing or optional: facts not yet recalled, skipped steps, side paths in the agent diagram and work in progress.

## Components

- **Opening:** plays on the main page only, once per visit, for about three seconds. A script in `layout.tsx` sets `data-intro` before the first paint; elements marked `.waits` stay hidden until it ends. The points land on the pixels of the name on the page, so the two line up. A key, a click, a scroll or the Skip button ends it. It never plays with reduced motion, without JavaScript or when a link points to a section, and a timer uncovers the page if anything fails. Running the first cell plays it again.
- **Name:** stays in pixels, as the opening leaves it, with the accent marks in kumquat. It is one vector drawing in `src/content/name-pixels.ts`, traced from Newsreader Light, so it needs no JavaScript and is the same in both themes. If the name changes, trace it again. A passing mouse brushes its pixels a little apart and they slide back within a second, a small echo of the opening. Only movement pushes, so the name is whole under a resting pointer. Nothing moves on touch or with reduced motion.
- **Skill map:** Thao's tools as tool tags in 3D, one cluster per skill area, drawn on a plain canvas without a 3D library. Picking an area turns it to the front and draws lines to its tools. The picked tags have ink text and a kumquat picture; all others are muted. On a small screen the others shrink to their picture. Positions are set by hand and the lead line says so. It has a pause button, stops off screen, and with reduced motion it stands still but can still be turned. The canvas is hidden from screen readers; the list beside it is the full content.
- **Journey thread:** dates on the left, one line that draws itself as you scroll. Oldest first. A kumquat ring is done, a filled dot is now, a grey ring is still to come.
- **Streamed replies and result bars:** agent replies appear word by word; result bars fill as they scroll into view.
- **Cell:** a one-line code input with a run button, then the output. Running shows `[*]`, takes the next count and replays the output; it never resets what a visitor typed or opened.
- **Notebook bar:** the open file's name and, for `.ipynb` pages, the kernel light: green when idle, kumquat while a cell runs. `.md` pages read as plain text and have no kernel.
- **Side navigation:** from the top: the logo with the button that hides the menu, four pages in plain text, and one ruled-off row with GitHub, LinkedIn and email on the left and the theme switch on the right. Hiding it leaves a narrow strip with only that button; the choice is remembered and applied before the first paint. The open page shows an outline, and a kumquat marker slides to where the visitor is. Project pages sit under Portfolio. Below 1024px it becomes a sticky bar and a drawer.
- **Buttons:** 44px high. One primary style, one quiet style. Outbound links carry the out icon.
- **Small demos:** each extra page gets at most one, tied to its content: questions turned into logic, a vector you can turn.
- **Icons:** drawn in `Icon.tsx` on a 20px grid with a 1.6 stroke.
- **Agent replay:** on the Vectoriis page, one call stepping through the agent graph, with a memory switch and a pause button. It plays once when first seen. Both calls share one grid cell and every line keeps its space, so the page never jumps. The finished call is the default, so it reads without JavaScript or motion.
- **Current entry:** wherever one entry of a list is current, it sits on a flat, faint kumquat tint (8%) that fades in. No box, border, side line, gradient or pixels; the owner tried and rejected those. In Projects the tint runs across the whole page behind whichever project crosses the middle of the screen, whose evidence also grows from 94% to full size. In Skills it fills the picked row.
- **Hover:** buttons change tone, never their border; the brackets already frame them. Links and icons turn kumquat.
- **Intro:** one pitch with one plain link down to Projects. Beside it the degree reads as a line of its own (major, full school name, years), with GPA, focus and languages under a rule. The portrait stands at the right of the name, exactly as tall as the name, from 1280px up; below that it sits beside the degree. It is the whole photo with square corners, held by the brackets of the logo. The brackets start closed and open around it while it sharpens from large pixels, after the opening and on every run. It does not react to the mouse; the owner removed that. With reduced motion the photo and brackets are simply there. The CV button lives in Contact.
- **Project heading:** the name on the left with the contest, programme or course on the right; under them "Team project" and the year.
- **Tool tags:** a raised 5px tag with an 11 by 11 pixel picture in kumquat and the name, used for projects and the skill map. The list beside the map stays plain text, so the tags don't compete. The pictures are drawn by hand in `src/content/tech-pixels.ts` and hint at what the tool is for.
- **Greetings:** on About, three ruled rows in the light serif with the language and level on the right. The Vietnamese tone mark is kumquat, as in the name.
- **Contribution year:** the main page's footer, and only that one, shows the last year on GitHub, one column per week, in kumquat. The weeks light up in order when first reached; with reduced motion they are already lit. Phones show the latest months. If GitHub can't be read, the chart is left out.
- **Background field:** about a hundred faint points at different depths, left over from the opening. They shift with scrolling and drift only while someone is active, then settle within five seconds. The mouse works like a search query: in empty space, its five nearest points connect to it and turn into ranked results, `[1]` to `[5]`, set like the cell counts. Numbers never land on content, and over content they go away. A click sends a wave through them. The field sits behind everything, and is not drawn with reduced motion.
- **Bracket cursor:** the brackets of a cell count such as `[1]`, with the mouse where the number would be. They keep the proportions of JetBrains Mono, square corners included, and open up to frame a link or button. The frame follows what is visible, never the larger click area: 8px on every side of the words, the icon or the box, and one 32px height for icons and for words up to body size. On the logo it lands on the logo's own brackets. The normal cursor stays. The brackets hide in form fields, after a second without movement, on touch screens and with reduced motion.
- **Logo:** `[ lngphthao ]`, the handle in Newsreader without accents, between kumquat brackets in JetBrains Mono. The full name is kept for the intro. The browser tab icon is the brackets alone, `[]`.

## Do's and Don'ts

### Do:
- **Do** keep every text pair at 4.5:1 or better in both themes.
- **Do** use a real screenshot for a project when one exists.
- **Do** keep content readable before JavaScript runs.
- **Do** give each part one job. The intro says who Thao is; the work belongs to Projects.

### Don't:
- **Don't** add a background pattern or make the background field denser, brighter or always moving.
- **Don't** add a second accent colour or glows. The only fade is the faint tint at the top of each main part.
- **Don't** box content that a line or some space can separate.
- **Don't** let illustrations compete with the work, or add a second 3D scene.
- **Don't** put a scroll-driven element inside `overflow-hidden`; it stops the effect. Use `overflow-clip`.
- **Don't** fade in every section, or hide the normal cursor.
