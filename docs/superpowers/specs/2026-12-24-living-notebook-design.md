# The notebook comes alive

**Why:** recruiters skim. The first screen showed no proof of work, and the strongest facts (GPA, graduation date, agent results) were missing or far down.

## Approaches

- **A. Living notebook (chosen by Thao).** Keep the visual system; the first screen replays a customer's call. The wow comes from the work itself. Costs the most animation work.
- **B. Research lab.** Lead with interactive thesis charts. Slower for recruiters, and the thesis is not ready to show.
- **C. New bold look.** Instant impact, but Thao has rejected "too flashy" before.

## Design

Order: Intro with live replay, Projects, Building now, Journey, Skills, Contact.

- **Intro:** name, one-line pitch, facts (GPA, graduation, focus, IELTS), actions, then the replay with its result beside it.
- **Replay:** one call from the synthetic dataset, stepping through the agent graph. Each step lights a node; memory steps reveal recalled facts; the reply then appears. It has pause, replay and a memory on/off switch. It is labelled as an illustration.
- **Vectoriis card:** the results table and "How it works" stay. The separate memory demo moves up into the intro, so it is not shown twice.
- **Building now:** thesis and incident agent, one line each. No results, no links: Thao is not ready to showcase them.
- **Nature Explorer:** small card, crediting Thao's documented part.
- **Skills:** grouped by use, each pointing to the project that shows it.
- **Removed:** Highlights (merged into intro and Journey), the contribution calendar (now one line), starter files, old avatar.
- **Added:** link preview image, real README.

## Constraints

- No invented facts. An internship start date is not recorded, so it is not shown.
- Complete and readable without JavaScript and with reduced motion: the finished replay is the default state.
- 4.5:1 text contrast in both themes; one accent; no glows or gradients (DESIGN.md).
- No new dependencies.
