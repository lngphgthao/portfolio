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

- Single-page site with these sections: intro, Projects, Highlights, Journey, GitHub activity, Tech stack and Contact.
- Visitors can use a command palette, switch between light and dark themes, follow links to GitHub and use a contact form.
- Personal content lives in `src/content/profile.ts`; interface copy lives in `src/lib/ui.ts`.

## Capabilities and Constraints

- Existing stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion.
- **English only.** The Vietnamese version was removed on purpose; `/vi` and `/en` redirect to `/`.
- The contact form sends email through Resend and needs `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
- GitHub data refreshes every six hours. The contribution calendar needs `GITHUB_TOKEN`; without it, the site shows basic public stats only.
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
- **CV:** `public/cv.pdf`.
- **UIT Global Scholarship** and **IELTS 7.5**.
- Live public GitHub data.

**Available from Thao, not in the repository yet**

- Screenshots or video of the telesales agent.
- Screenshots, a demo link or a repository for Tet Planner.

**Do not invent**

- Metrics, competition placement, users, deployments or testimonials.
- Thao's individual role in Tet Planner or the legal fine-tuning project, which has not been recorded.
- Sole credit for team projects, including telesales agent features outside Thao's confirmed work.
- Listening entries: "Your favorite album" by "Artist" in `src/content/profile.ts` is placeholder text, not a fact.

## Product Principles

1. **Make the case quickly.** A recruiter who only skims should learn who Thao is, what Thao built and how to make contact.
2. **Lead with working systems.** Project evidence carries more weight than lists of skills.
3. **Say exactly what Thao did.** Separate individual contributions from the team's work.
4. **Claim only what can be shown.** Call a demo a demo, and leave a gap rather than fill it with an unsupported claim.
