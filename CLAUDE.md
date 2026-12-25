# CLAUDE.md — Personal Portfolio (Vinson)

## Purpose & Audience
- This portfolio targets recruiters and hiring managers at MAANG-level and fintech companies (Amazon, Google, JPMorgan, Bloomberg, Capital One) for Summer 2027 SDE internships.
- Every decision should answer: "Does this make a recruiter's 30-second scan land better?"
- Positioning: full-stack engineer with enterprise financial-systems experience (World Bank) + MS Data Analytics at George Mason.

## Tech Stack & Conventions
- React 18 + TypeScript (strict mode), Vite, Tailwind CSS. No backend unless explicitly requested.
- Deploy target: Vercel. Assets optimized (WebP, lazy loading).
- Follow existing DESIGN.md tokens if present (colors, typography, spacing). Never invent new tokens — extend the system.
- Components: functional, typed props, one component per file, PascalCase files, colocated styles via Tailwind only.
- No deprecated libraries. No CSS-in-JS. No console errors or TypeScript warnings in final output.

## Core Behavior
1. **State assumptions first.** Before touching files, list assumptions, constraints, and success criteria. If source material is missing (project metrics, dates, links), ask — never invent details about my projects or experience.
2. **Read before writing.** Analyze existing files and match their patterns. No duplicate components or utilities.
3. **Surgical edits only.** Change only what the task requires. Don't refactor unrelated sections.
4. **Simplicity with polish.** Minimum viable structure, exceptional finish. Clean scannable layout over flashy animation.
5. **Fail loud.** Surface conflicts, uncertainties, and trade-offs explicitly. Never silently work around a problem.
6. **Verify before done.** Run lint + build, check responsive breakpoints (375px / 768px / 1440px), and report evidence (build output, Lighthouse estimate, screenshots where possible).

## Portfolio Standards
- **Performance:** Lighthouse ≥ 95 all categories. Page load under 2s. Core Web Vitals green.
- **Design:** Mobile-first, minimalist, strong visual hierarchy, generous whitespace, dark/light mode. Sans-serif type scale.
- **Accessibility:** Semantic HTML, ARIA where needed, keyboard navigable, WCAG AA contrast.
- **SEO basics:** Meta tags, OG tags, semantic headings, sitemap.

## Project Card Template (mandatory for every project)
Each project must follow: one-sentence hook → tech stack → problem/challenge → solution approach → quantifiable impact → live demo + GitHub links.
Featured projects (in order):
1. **Tailr** — AI-powered ATS-scoring and job application platform (React/TypeScript, Node/Express, PostgreSQL, AWS).
2. **World Bank grant management systems** — enterprise financial systems (C#/.NET, SQL Server, Angular), contractor via Bahwan Cybertek.
3. **ReflectX Health** — provider dashboard, 2nd Place at GMU Challenge X (React 18, Vite, React Router). No public links.
4. **Real-Time Chat Application** — React, .NET, SQL Server, WebSockets.

Contact is by personal email only: never put a phone number on the site or in `public/resume.pdf`.

The 2023 NLP publication (TIJER) was deliberately removed from the site (July 2026) — it's old and off-direction. Don't re-add it.
Never fabricate metrics; use placeholders like `[METRIC]` and flag them for me to fill in.

## Writing Tone
- Confident, concise, achievement-oriented. Quantify wherever real numbers exist.
- No fluff, no buzzword soup, no first-person rambling. Professional but human.

## Out of Scope
- No backend/API layer, auth, or CMS unless I explicitly ask.
- No speculative features ("we could later add…"). Build what's specified.
- No animation libraries beyond CSS transitions unless it directly demonstrates skill.

## Workflow
- For any multi-file change: present a short plan and get approval before implementing.
- After changes: `npm run lint && npm run build`, then summarize what changed, why, and verification evidence.
- Checkpoint significant milestones with a commit message suggestion (conventional commits: `feat:`, `fix:`, `chore:`).
- If a lesson emerges from a mistake, propose an update to this CLAUDE.md.

## References
- `DESIGN.md` — design tokens and component patterns (source of truth for visuals).
- `.claude/rules/*.md` — topic-specific rules loaded on demand (create as needed rather than bloating this file).