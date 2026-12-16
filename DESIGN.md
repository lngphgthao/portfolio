---
name: Le Ngoc Phuong Thao portfolio
description: A quiet, precise one-column notebook on blue-black, with one kumquat accent.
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
  light-page: "#f4f6f8"
  light-panel: "#ffffff"
  light-ink: "#151a21"
  light-muted: "#535e6b"
  light-kumquat: "#a84300"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 7vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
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

Crisp, modern and easy to skim. The structure follows the reference the owner chose, andresilva.tech: one narrow column, small titles and quiet panels. The notebook is the idea that ties it together: each section is a cell with a line of code and its output. Personality stays small: a kumquat accent, cells that run, a working memory switch and a motorbike carrying a kumquat tree home in the footer.

The owner rejected looks that were too playful, too flashy or too plain, large illustrations, pages styled as an object, and a patterned background.

## Colors

Tokens live in `src/app/globals.css`. Dark is the default theme; light is available from the switch.

- **Kumquat:** links, the primary action and current state. The light theme uses a darker burnt shade so text passes contrast.
- **Edge:** form field borders, at 3:1 or better.
- **Code colours:** blue for calls, violet for argument names, green for values. Inside code only.
- **Heat 0 to 4:** greens for the contribution calendar, the idle kernel light and the footer tree.

## Typography

Hanken Grotesk, with the Vietnamese subset, carries all reading text. Hierarchy comes from weight and small size steps. Numbers in tables use tabular figures. JetBrains Mono is for notebook parts and data: the toolbar, cell inputs, run counts, DataFrame headers, dates, measured values, stack tags and agent node names. Never for sentences or headings.

## Layout

One column, 47rem at most, with 16px side padding on phones and 24px above 640px. Sections are 56px apart. Project cards pair up above 640px. Phones show six months of the calendar.

## Elevation & Depth

Flat. Panels separate by tone and a 1px rule. Only the command menu casts a shadow.

## Shapes

10px panels, 8px controls, 5px tags. Dashed borders mean missing or optional: forgotten facts and side paths in the agent diagram.

## Components

- **Cell:** a title, a one-line code input with a run button, then the output. The run count hangs in the left margin from 1024px and sits inside the input below that. Running shows `[*]`, takes the next count and replays the output; it never resets what a visitor typed or opened.
- **Toolbar:** file name, kernel light, section links, command menu and theme switch. Sticky from 640px. The light is green when idle and kumquat while a cell runs.
- **DataFrame:** Highlights only, with lower-case columns and an index from 0.
- **Buttons:** 44px high. One primary style, one quiet style. Outbound links carry the out icon.
- **Icons:** drawn in `Icon.tsx` on a 20px grid with a 1.6 stroke.
- **Memory demo:** two-state switch. Both replies share one grid cell, so the page never jumps.
- **Footer ride:** plays once when reached. With reduced motion, the bike is already parked.

## Do's and Don'ts

### Do:
- **Do** keep every text pair at 4.5:1 or better in both themes.
- **Do** use a real screenshot for a project when one exists.
- **Do** keep content readable before JavaScript runs.

### Don't:
- **Don't** add a background pattern; the page stays plain.
- **Don't** add a second accent colour, glows or gradients.
- **Don't** let illustrations compete with the work.
- **Don't** fade in every section or replace the cursor.
