# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** recruiters and talent staff filling AI/ML internships. They skim many candidates and need to decide quickly whether Le Ngoc Phuong Thao is worth contacting.

## Product Purpose

A personal portfolio that helps Thao, a final-year Computer Science student at UIT (VNU-HCM), get an AI/ML internship. Success is a recruiter getting in touch or downloading the CV.

## Positioning

Thao takes AI past the notebook and builds complete, working systems. The main proof is the Sudo Code 2026 telesales agent, which ran end to end as a competition demo. Thao worked on dataset generation, the agent graph, the app and deployment.

This is a claim about working systems, not about production use: the agent has had no confirmed live users or public deployment.

## Operating Context

- The main page is the portfolio for recruiters: an opening, an intro only about Thao, then Projects, Skills, Journey and Contact as separate parts.
- Extra pages add depth and a warmer, still professional voice: one page per project (Vectoriis with the agent replay, legal fine-tuning, Nature Explorer), Studies, About me and Notes.
- Visitors can hide the side menu, switch between light and dark themes, follow links to GitHub and use a contact form.
- Personal content lives in `src/content/`; interface copy lives in `src/lib/ui.ts`.

## Capabilities and Constraints

- Existing stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion.
- **English only.** The Vietnamese version was removed on purpose; `/vi` and `/en` redirect to `/`.
- The contact form sends email through Resend and needs `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
- GitHub data refreshes every six hours and needs no token. The contribution chart is read from the public profile page; if GitHub changes that page, the footer leaves the chart out.
- The GitHub username is `lngphgthao`; the site handle and LinkedIn username are `lngphthao`. The spellings differ, so do not "correct" one to match the other.

**Undecided**

- Whether to keep the "reply within 24 hours" promise in the contact section. It is on the site but was not confirmed as a commitment.
- Whether to seek roles beyond internships. The contact copy says "internships and roles"; the confirmed primary audience is internship recruiters.

## Brand Commitments

- Name: Le Ngoc Phuong Thao. Handle: `lngphthao`.

The December 2026 redesign keeps the notebook concept at the user's request: each section is a runnable cell. The illustrated avatar was removed. The visual system is in DESIGN.md. A real photo is planned but not supplied yet.

## Evidence on Hand

**On the site now**

- **Sudo Code 2026 telesales agent:** Vietnamese telesales AI with customer memory across sessions and channels, hybrid RAG, MCP tools and streaming speech recognition. Team project; working competition demo. Source: https://github.com/lngphgthao/sc2026-telesale-agent
- **Tet Planner:** Lunar New Year planning app; Best Capstone Project, NAB WeCamp Batch 9 (2025). Team project.
- **Vietnamese legal fine-tuning:** team course project comparing LoRA, LoRA+ and PiSSA; no meaningful difference between them. Its repository contains no DoRA results. Source: https://github.com/TuTTC/LoRA-vs-PiSSA-LegalSLM
- **Telesales agent results** (synthetic scenarios, one run per version, automatic scoring): tasks completed 26/32 without memory and 32/32 with it; context carried over 0/104 and 97/104; redundant questions 17/26 and 2/11; policy search Recall@5 54/59. Sources: `docs/reports/eval-report.md` and `rag-report.md` in the agent repository.
- **Nature Explorer:** Three.js course game, team of four. Thao built the graphics core, as its README records. Source: https://github.com/lngphgthao/cs105-computer-graphic
- **CV:** `public/cv.pdf`. It is the source for the GPA (8.82/10), certificates and UIT Data Science 2025.
- **Certificate dates:** from Thao's own files: Google AI Professional Certificate, 28 Jun 2026; Google Agile Essentials, 27 Sep 2025. For Google Data Analysis with Python only three course certificates were found (2 to 4 Jul 2026), so the site shows the year from the CV.
- **UIT Global Scholarship** (August 2025) for **IELTS 7.5**, and **Outstanding Class Leader** for 2024–2025 (December 2025). Dates from Thao, 25 Dec 2026.
- **Graduation:** March 2027, expected, from Thao on 25 Dec 2026. The CV still says January 2027.
- Live public GitHub data.

- **Course projects on Studies:** facts and figures come from the teams' own reports for CS221, CS229, CS231 and CS419 (in Thao's uni folder, not in this repository). Thao's own part is recorded only for CS229.
- **Uni life:** confirmed by Thao on 24 Dec 2026: class leader of KHMT2023.4 since 2023, Mùa Hè Xanh 2025, Xuân Tình Nguyện 2026, beginner Korean. On 25 Dec 2026 Thao described the volunteer work: posters, toys, performances and a play for a play day introducing children to technology. Also on 25 Dec 2026: what the class leader role involves, Outstanding Class Leader 2025, UIT Leader Club (communications, poster design), Tempo Run 2023 (UIT AI club, signboard detection), and *To All the Boys I've Loved Before* as a favourite series, books and films.
- **Marks:** Thao asked for the best specialised subjects to be picked from the transcript. Shown: the six at 9.0 or higher. Semester averages and subjects are shown at Thao's request (25 Dec 2026). Do not publish the transcript itself, other marks or the student ID.
- **Notes:** condensed from Thao's own maths notes.
- **Reading list:** placeholders Thao asked for, except the book marked as being read.

**In progress, shown by name only**

- The undergraduate thesis and the incident investigation agent. Thao is not ready to showcase them: no results, repository links or claims until Thao says so.

**Available from Thao, not in the repository yet**

- Screenshots or video of the telesales agent.
- Screenshots, a demo link or a repository for Tet Planner.

**Do not invent**

- Metrics, competition placement, users, deployments or testimonials.
- Thao's individual role in Tet Planner or the legal fine-tuning project, which has not been recorded.
- Sole credit for team projects, including telesales agent features outside Thao's confirmed work.
- Thao's result or role in Tempo Run, or dates for UIT Leader Club.
- Favourite music, or where the volunteer play day was held and how many children came.
- An internship start date, which Thao has not given.

## Product Principles

1. **Make the case quickly.** A recruiter who only skims should learn who Thao is, what Thao built and how to make contact.
2. **Lead with working systems.** Project evidence carries more weight than lists of skills.
3. **Say exactly what Thao did.** Separate individual contributions from the team's work.
4. **Claim only what can be shown.** Call a demo a demo, and leave a gap rather than fill it with an unsupported claim.
