# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- Hiring side (recruiters, engineering managers): judging seniority, judgement and fit from experience, talks and projects.
- Tech community: people who saw Moisés speak or read his writing (ink.moisesrj.dev) and want to know who he is, what else he has said, and where to find it.

## Product Purpose
Personal site of Moisés Rodríguez, Senior Software Engineer based in Alcalá de Henares (currently Genially, remote; previously Codurance, Swipoo, ISDI Coders). It is a calling card that should express who he is as a person and as a professional, not just list a CV. Success: a visitor leaves knowing what he values in software, that he teaches and speaks, and that he is approachable, and can reach his talks, projects, writing and contact links.

## Positioning
A software crafter who is also a communicator: pragmatic about craft (TDD, testing, good practices) and known for explaining hard topics through playful metaphors ("Kitchen Nightmares / Pesadilla en la cocina" on message brokers and event-driven communication). The talk history, teaching record and that tone are what another engineer's portfolio cannot copy.

The site must also tell a trajectory: from classic software craftsmanship (Codurance, TDD workshops, Crafters community) to product-centred development amplified by AI (Genially: cross-functional work with PD/PM/C-level, early AI-assisted-development adopter, squad building a new AI-powered product, Copilot talk 2024). Framed as evolution, not rupture: the craft is the base the AI amplifies. "AI-amplified" is a crowded 2026 claim, so it is shown through these specifics, never asserted as an adjective.

## Operating Context
- Static Astro site at https://moisesrj.dev/, content in `src/data/*.ts`, three routes: home (hero, experience, education), `/projects`, `/talks`.
- Companion Spanish writing site: https://ink.moisesrj.dev/.
- Visitors arrive from LinkedIn, GitHub, talk slides and event pages.

## Capabilities and Constraints
- Must be bilingual ES/EN, delivered in the same body of work as the redesign (user decision, against the recommendation to split it).
- Astro view transitions between pages must be kept.
- Content stays data-driven in `src/data/` with types in `src/types/`.
- Stack: Astro 5, Tailwind 3, Biome, pnpm.

## Brand Commitments
- Personality to express: crafter/pragmatic, teacher/communicator, humour and closeness (not corporate), personal hobbies.
- Hobbies (animals, sports, videogames) are mentioned discreetly and with wit; no specific personal details.
- The 👽 alien is a secondary personal signature (wink), not the main identity.
- A real photo of Moisés will be the primary portrait; he will provide it later.

## Evidence on Hand
- Experience, education, 13 talks (with slides/video links where present) and 4 projects in `src/data/`.
- Project thumbnails in `public/assets/images/`.
- `public/assets/images/profile.png` is the 👽 emoji, not a photo. No real portrait in the repo yet: leave a prepared slot, never a fake placeholder.
- No testimonials, metrics or press beyond what the data files state; do not invent any.

## Product Principles
1. Show, don't claim: talks, teaching and shipped work carry the message, not adjectives like "fast learner".
2. Approachable over impressive: humour and warmth are part of the content, not decoration.
3. Talks are supporting evidence, not the headline: the person and the craft-to-product-and-AI trajectory lead.
4. Both audiences in one pass: a recruiter scanning and a community member browsing should each find their path within one screen.
4. Content stays cheap to update: adding a talk or job is a data-file edit, in both languages.
