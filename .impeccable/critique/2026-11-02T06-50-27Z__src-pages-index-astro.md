---
target: portfolio home, /projects, /talks, 404
total_score: 24
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 4
target_identity: "file:/home/moises/code/portfolio/src/pages/index.astro"
target_fingerprint: "sha256:27c5f3e1b502d9b07214e1aeb4c4bb51c6b624841c6fec69ed7ca110ca1ab037"
target_path: /home/moises/code/portfolio/src/pages/index.astro
timestamp: 2026-11-02T06-50-27Z
slug: src-pages-index-astro
---
Method: dual-agent (A: ab1d9b178f59e6ad1 · B: afea8a3f5ffae5b44) + technical audit (a9750b286cfcd45fb)

## Heuristics (24/32, Good; 7 and 10 n/a)
1 Status 3 · 2 Real world 3 · 3 Control 3 · 4 Consistency 3 · 5 Error prevention 3 (Writing goes to Spanish site unannounced; copy.writingNote unused) · 6 Recognition 3 · 7 n/a · 8 Minimalism 3 (Approach layer titles outrank section headings) · 9 Recovery 3 · 10 n/a

## Audit (14/20, Good)
A11y 3 · Performance 3 · Theming 3 · Responsive 2 · Integrity 3

## Specificity
Visual system authored; copy interchangeable. Hero asserts "amplified by AI"; Approach = three slogans; talks/teaching voice and physio→dev story absent above the fold.

## Priority issues
- [P1] Hero renders "software ," (Hero.astro:20-22 whitespace node). polish
- [P1] Home horizontal overflow 320-379px (stage index min-width 6.5rem x3 + gap; Hero.astro:46,168). WCAG 1.4.10. adapt
- [P1] Approach asserts instead of proving; contract says stages backed by real roles. Add proof line per stage from src/data, shrink layer titles. clarify + layout
- [P1] First viewport: no contact/LinkedIn, no speaker identity; contact only in footer. layout
- [P2] Home <title> "Moisés Rodríguez · Moisés Rodríguez"; OG image is the 👽 emoji (summary card). polish
- [P2] Hero animation replays only on first client nav home (Astro inline-script dedupe), possible dim flash. harden
- [P2] Talks bare log: 4/13 without links incl. Copilot talk; Kitchen Nightmares duplicated; no hook. clarify
- [P2] Experience details: Swipoo 15 bullets, mixed tense, typos ("teach team integrants", "Lead"); Genially location Córdoba vs Alcalá; 4 identical "Details" summaries. clarify
- [P2] 768px hero identity squeezed to ~150px. layout
- [P2] Font not preloaded; fallback can't do 88% width → LCP reflow. optimize

## Detector
src: 0 primary, 6 advisory design-system-font-size (Navbar 0.95/0.98rem and Path layer-title real; brand-alien, monogram, stage-name false positives). URL/CDP: home oversized-h1 (intentional, documented), /projects skipped-heading h1→h3 (real), /talks straggler "fire." (real, minor). Dark mode: no extra findings. Overlay skipped (no human-visible browser).

## Minor
talks.ts casing (Isdi/ISDI, Github); copy.nav.home unused; projects meta column all "Archived"; brand-hello may cover nav at 641-900px; 404 lacks /talks link; manifest empty name + #ffffff; no skip link; nav/footer touch targets ~20px tall.
